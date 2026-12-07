import React, { useState } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { CRM } from './pages/CRM';
import { LeadDetails } from './pages/LeadDetails';
import { AutomationTools } from './pages/AutomationTools';
import { ChatAssistant } from './components/ChatAssistant';
import { Lead } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const renderContent = () => {
    if (selectedLead) {
      return <LeadDetails lead={selectedLead} onBack={() => setSelectedLead(null)} />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'crm':
        return <CRM onSelectLead={setSelectedLead} />;
      case 'automation':
        return <AutomationTools />;
      case 'guide':
        return <AutomationTools />; // Points to same page, can use query params/state if needed to default to guide tab
      default:
        return <Dashboard />;
    }
  };

  return (
    <Router>
      <Layout 
        activeTab={selectedLead ? 'crm' : activeTab} 
        onTabChange={(tab) => {
            setActiveTab(tab);
            setSelectedLead(null);
        }}
        toggleChat={() => setIsChatOpen(!isChatOpen)}
      >
        {renderContent()}
      </Layout>
      <ChatAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </Router>
  );
};

export default App;
