import React, { useState } from 'react';
import { generateCourseOutline } from '../services/geminiService';
import { CourseOutline, DayPlan } from '../types';
import { Loader2, ChevronRight, FileText, RefreshCw } from 'lucide-react';

interface CurriculumProps {
  onSelectDay: (day: DayPlan) => void;
}

export const Curriculum: React.FC<CurriculumProps> = ({ onSelectDay }) => {
  const [topic, setTopic] = useState('Python AI Masterclass');
  const [loading, setLoading] = useState(false);
  const [course, setCourse] = useState<CourseOutline | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const outline = await generateCourseOutline(topic);
      setCourse(outline);
    } catch (err: any) {
        console.error(err);
      setError(err.message || "Failed to generate curriculum. Please check API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Curriculum Builder</h1>
          <p className="text-gray-500">Generate a complete 30-day AI learning path instantly.</p>
        </div>
        <div className="flex space-x-2 w-full md:w-auto">
           <input 
             type="text" 
             value={topic} 
             onChange={(e) => setTopic(e.target.value)}
             className="px-4 py-2 border rounded-lg w-full md:w-64 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
             placeholder="Course Topic"
           />
           <button 
             onClick={handleGenerate}
             disabled={loading}
             className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 whitespace-nowrap"
           >
             {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <RefreshCw className="w-4 h-4 mr-2" />}
             Generate
           </button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      {!course && !loading && !error && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900">No Curriculum Generated</h3>
          <p className="text-gray-500">Enter a topic above and click Generate to start.</p>
        </div>
      )}

      {course && (
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800">{course.title}</h2>
                <p className="text-gray-600 mt-2">{course.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {course.days.map((day) => (
                    <div 
                        key={day.day}
                        onClick={() => onSelectDay(day)}
                        className="bg-white p-5 rounded-lg border border-gray-200 hover:border-indigo-500 hover:shadow-md cursor-pointer transition-all group"
                    >
                        <div className="flex justify-between items-start">
                            <span className="px-2 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded uppercase tracking-wide">
                                Day {day.day}
                            </span>
                            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-indigo-500" />
                        </div>
                        <h4 className="font-semibold text-gray-900 mt-3 mb-1">{day.topic}</h4>
                        <p className="text-sm text-gray-500 line-clamp-2">{day.summary}</p>
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};