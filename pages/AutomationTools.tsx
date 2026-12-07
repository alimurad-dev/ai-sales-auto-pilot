import React, { useState } from 'react';
import { generateAppsScript, generateChatbotScript } from '../services/geminiService';
import { Code, MessageSquare, FileText, ExternalLink, Copy, Check, Download } from 'lucide-react';

export const AutomationTools: React.FC = () => {
  const [activeSection, setActiveSection] = useState('guide');
  const [generatedCode, setGeneratedCode] = useState('');
  const [codeLoading, setCodeLoading] = useState(false);

  const handleGenerateScript = async () => {
    setCodeLoading(true);
    try {
        const code = await generateAppsScript();
        setGeneratedCode(code);
    } catch(e) { console.error(e); }
    finally { setCodeLoading(false); }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
            <h1 className="text-2xl font-bold text-gray-900">Automation Toolkit</h1>
            <p className="text-gray-500">Deploy your sales system using these free tools and scripts.</p>
        </div>
        <div className="flex space-x-2 mt-4 md:mt-0">
            <button 
                onClick={() => setActiveSection('guide')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${activeSection === 'guide' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border'}`}
            >
                Deployment Guide
            </button>
            <button 
                onClick={() => setActiveSection('generators')}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${activeSection === 'generators' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border'}`}
            >
                Generators
            </button>
        </div>
      </div>

      {activeSection === 'guide' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GuideCard 
                  step="1"
                  title="Lead Capture (Google Forms)"
                  content="Create a Google Form with fields: Name, Email, Phone, Interest, Budget. Go to 'Responses' tab > Click 'Link to Sheets'. This creates your CRM Database."
                  link="https://forms.google.com"
              />
              <GuideCard 
                  step="2"
                  title="CRM Setup (Google Sheets)"
                  content="In your new Sheet, add columns: 'Status', 'Last Contacted', 'Notes'. Use Data Validation for 'Status' (New, Contacted, Closed)."
                  link="https://sheets.google.com"
              />
              <GuideCard 
                  step="3"
                  title="Email Automation (Apps Script)"
                  content="In Google Sheets, go to Extensions > Apps Script. Copy the code from the 'Generators' tab here. Set a trigger (Clock icon) to run 'daily'."
                  link="#"
              />
              <GuideCard 
                  step="4"
                  title="Chatbot (Tidio Free)"
                  content="Sign up for Tidio. Create a flow: Trigger 'Visitor opens site' -> Ask 'What are you looking for?'. Use the script generator in the next tab."
                  link="https://www.tidio.com"
              />
              <GuideCard 
                  step="5"
                  title="Analytics (Looker Studio)"
                  content="Connect your Google Sheet to Looker Studio. Create a bar chart for 'Status' and a scorecard for 'Total Rows' (Leads)."
                  link="https://lookerstudio.google.com"
              />
          </div>
      ) : (
          <div className="space-y-8 animate-in fade-in">
              {/* Apps Script Generator */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                      <div>
                          <h3 className="text-lg font-bold text-gray-900 flex items-center"><Code className="w-5 h-5 mr-2 text-green-600"/> Google Apps Script - Auto Follow-up</h3>
                          <p className="text-sm text-gray-500 mt-1">Paste this into Extensions &gt; Apps Script to automate emails.</p>
                      </div>
                      <button 
                        onClick={handleGenerateScript}
                        disabled={codeLoading}
                        className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm hover:bg-black disabled:opacity-50"
                      >
                          {codeLoading ? 'Generating...' : 'Generate Code'}
                      </button>
                  </div>
                  <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto custom-scrollbar h-64">
                      <pre className="text-green-400 font-mono text-xs">
                          {generatedCode || "// Click Generate to create your automation script..."}
                      </pre>
                  </div>
              </div>

              {/* Chatbot Script Generator */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                   <div className="flex justify-between items-start mb-4">
                      <div>
                          <h3 className="text-lg font-bold text-gray-900 flex items-center"><MessageSquare className="w-5 h-5 mr-2 text-blue-600"/> Chatbot Workflow</h3>
                          <p className="text-sm text-gray-500 mt-1">Logic flow for Tidio or ManyChat.</p>
                      </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm text-gray-700">
                      <p className="font-bold mb-2">Trigger: User lands on Pricing Page</p>
                      <ul className="list-disc list-inside space-y-1 ml-2">
                          <li><strong>Bot:</strong> "Hi there! Are you looking for enterprise or personal solutions?"</li>
                          <li><strong>User Option A:</strong> "Personal" -&gt; Tag as 'Low Budget' -&gt; Send 'Basic Plan' link.</li>
                          <li><strong>User Option B:</strong> "Enterprise" -&gt; Tag as 'High Value' -&gt; Ask for Email -&gt; Notify Admin.</li>
                      </ul>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

const GuideCard = ({ step, title, content, link }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-blue-50 text-blue-600 px-3 py-1 rounded-bl-xl text-xs font-bold">
            STEP {step}
        </div>
        <h3 className="font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-4">{content}</p>
        {link !== '#' && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm font-medium flex items-center hover:underline">
                Open Tool <ExternalLink className="w-3 h-3 ml-1" />
            </a>
        )}
    </div>
);
