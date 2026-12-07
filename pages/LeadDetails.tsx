import React, { useEffect, useState } from 'react';
import { Lead } from '../types';
import { generateColdEmail } from '../services/geminiService';
import { ArrowLeft, Mail, Phone, Calendar, CheckCircle, Copy, Loader2, User } from 'lucide-react';

interface LeadDetailsProps {
  lead: Lead;
  onBack: () => void;
}

export const LeadDetails: React.FC<LeadDetailsProps> = ({ lead, onBack }) => {
  const [emailDraft, setEmailDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'email' | 'script'>('email');

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        const draft = await generateColdEmail(lead);
        setEmailDraft(draft);
      } catch (error) {
        console.error("Failed to generate email", error);
        setEmailDraft("Error generating draft.");
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [lead]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">{lead.name}</h1>
          <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
            <span className="flex items-center"><Mail className="w-3 h-3 mr-1"/> {lead.email}</span>
            <span className="flex items-center"><Phone className="w-3 h-3 mr-1"/> {lead.phone}</span>
            <span className={`px-2 py-0.5 rounded text-xs bg-blue-100 text-blue-800`}>{lead.status}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Sidebar: Lead Info */}
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                    <User className="w-4 h-4 mr-2 text-blue-500"/> Profile
                </h3>
                <div className="space-y-4 text-sm">
                    <div>
                        <label className="text-gray-500 block">Product Interest</label>
                        <div className="font-medium text-gray-900">{lead.productInterest}</div>
                    </div>
                    <div>
                        <label className="text-gray-500 block">Budget</label>
                        <div className="font-medium text-gray-900">{lead.budget}</div>
                    </div>
                    <div>
                        <label className="text-gray-500 block">Urgency</label>
                        <div className={`font-medium ${lead.urgency === 'High' ? 'text-red-600' : 'text-gray-900'}`}>{lead.urgency}</div>
                    </div>
                    <div>
                        <label className="text-gray-500 block">Notes</label>
                        <div className="text-gray-700 bg-gray-50 p-2 rounded mt-1">{lead.notes}</div>
                    </div>
                </div>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h3 className="font-semibold text-blue-900 mb-2">Action Plan</h3>
                <ul className="space-y-2 text-sm text-blue-800">
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5"/> Send cold email introduction.</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5"/> Follow up on LinkedIn.</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 mr-2 mt-0.5"/> Schedule demo call.</li>
                </ul>
            </div>
        </div>

        {/* Main Content: Automation Tools */}
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex border-b">
                    <button 
                        onClick={() => setActiveTab('email')}
                        className={`flex-1 py-3 text-sm font-medium text-center ${activeTab === 'email' ? 'bg-gray-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        AI Email Drafter
                    </button>
                    <button 
                        onClick={() => setActiveTab('script')}
                        className={`flex-1 py-3 text-sm font-medium text-center ${activeTab === 'script' ? 'bg-gray-50 text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
                    >
                        Call Script
                    </button>
                </div>

                <div className="p-6">
                    {activeTab === 'email' && (
                        <>
                            {loading ? (
                                <div className="py-12 text-center">
                                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
                                    <p className="text-gray-500">Crafting personalized email...</p>
                                </div>
                            ) : (
                                <div>
                                    <div className="flex justify-between items-center mb-4">
                                        <h4 className="font-semibold text-gray-800">Suggested Cold Outreach</h4>
                                        <button className="text-gray-400 hover:text-blue-600 flex items-center text-sm">
                                            <Copy className="w-4 h-4 mr-1"/> Copy
                                        </button>
                                    </div>
                                    <textarea 
                                        className="w-full h-64 p-4 border rounded-lg text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none font-sans text-sm leading-relaxed"
                                        value={emailDraft}
                                        readOnly
                                    ></textarea>
                                    <div className="mt-4 flex justify-end space-x-3">
                                        <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium">Regenerate</button>
                                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium flex items-center">
                                            <Mail className="w-4 h-4 mr-2"/> Open in Gmail
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {activeTab === 'script' && (
                        <div className="space-y-4">
                            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-sm text-yellow-800">
                                <strong>Objective:</strong> Qualify budget and schedule a demo.
                            </div>
                            <div className="prose text-sm text-gray-700">
                                <p><strong>You:</strong> "Hi {lead.name}, this is [Name] from [Company]. I noticed you were looking into {lead.productInterest}. Do you have a minute?"</p>
                                <p><em>(Wait for response)</em></p>
                                <p><strong>You:</strong> "Great. I see you're looking to solve [Problem related to {lead.productInterest}]. Based on your requirements, we usually help companies like yours save X hours a week. Is that a priority for you right now?"</p>
                                <p><em>(If Yes - Urgency Confirmation)</em></p>
                                <p><strong>You:</strong> "Perfect. Since you have a budget of {lead.budget}, I can actually show you a custom demo that fits exactly that range. Are you free Tuesday at 2 PM?"</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
