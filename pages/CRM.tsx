import React, { useState } from 'react';
import { generateSampleLeads } from '../services/geminiService';
import { Lead } from '../types';
import { Search, Plus, Filter, MoreHorizontal, Loader2, RefreshCw } from 'lucide-react';

interface CRMProps {
  onSelectLead: (lead: Lead) => void;
}

export const CRM: React.FC<CRMProps> = ({ onSelectLead }) => {
  const [niche, setNiche] = useState('Digital Marketing Services');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const data = await generateSampleLeads(niche);
      setLeads(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-100 text-blue-800';
      case 'Contacted': return 'bg-yellow-100 text-yellow-800';
      case 'Interested': return 'bg-purple-100 text-purple-800';
      case 'Closed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lead CRM</h1>
          <p className="text-gray-500">Manage and track your prospects.</p>
        </div>
        <div className="flex space-x-2 w-full md:w-auto">
           <div className="relative flex-1 md:flex-none">
             <input 
                type="text" 
                value={niche} 
                onChange={(e) => setNiche(e.target.value)}
                className="pl-3 pr-10 py-2 border rounded-lg w-full md:w-64 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Business Niche..."
             />
           </div>
           <button 
             onClick={handleGenerate}
             disabled={loading}
             className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 whitespace-nowrap"
           >
             {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <RefreshCw className="w-4 h-4 mr-2" />}
             Generate Demo Leads
           </button>
        </div>
      </div>

      {leads.length === 0 && !loading && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <Filter className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900">No Leads Found</h3>
          <p className="text-gray-500">Generate demo leads or connect your Google Sheet.</p>
        </div>
      )}

      {leads.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-900">Name</th>
                  <th className="px-6 py-4 font-semibold text-gray-900">Contact</th>
                  <th className="px-6 py-4 font-semibold text-gray-900">Interest</th>
                  <th className="px-6 py-4 font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 font-semibold text-gray-900">Urgency</th>
                  <th className="px-6 py-4 font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {leads.map((lead) => (
                  <tr 
                    key={lead.id} 
                    className="hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => onSelectLead(lead)}
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{lead.name}</div>
                      <div className="text-gray-500 text-xs">ID: {lead.id.slice(0, 6)}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{lead.email}</div>
                      <div className="text-gray-500 text-xs">{lead.phone}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{lead.productInterest}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`
                        font-medium
                        ${lead.urgency === 'High' ? 'text-red-600' : 
                          lead.urgency === 'Medium' ? 'text-orange-500' : 'text-green-600'}
                      `}>
                        {lead.urgency}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-blue-600 hover:text-blue-800 font-medium">
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
