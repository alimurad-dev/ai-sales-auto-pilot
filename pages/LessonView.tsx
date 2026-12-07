import React, { useEffect, useState } from 'react';
import { DayPlan, LessonContent, AutomationAsset } from '../types';
import { generateLessonContent, generateAutomationAssets } from '../services/geminiService';
import { ArrowLeft, Code, BookOpen, CheckCircle, Video, Mic, Image as ImageIcon, Download, Loader2 } from 'lucide-react';

interface LessonViewProps {
  day: DayPlan;
  onBack: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({ day, onBack }) => {
  const [content, setContent] = useState<LessonContent | null>(null);
  const [assets, setAssets] = useState<AutomationAsset | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingAssets, setLoadingAssets] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'automation'>('content');

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      try {
        const data = await generateLessonContent(day.topic, day.day);
        setContent(data);
      } catch (error) {
        console.error("Failed to fetch lesson", error);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [day]);

  const handleGenerateAssets = async () => {
    setLoadingAssets(true);
    try {
      const data = await generateAutomationAssets(day.topic);
      setAssets(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingAssets(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">Generating advanced lesson content with Gemini Pro...</p>
        </div>
      </div>
    );
  }

  if (!content) return <div>Error loading content.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Day {day.day}: {day.topic}</h1>
          <p className="text-sm text-gray-500">Full Course Automation & Content</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b">
        <button 
            onClick={() => setActiveTab('content')}
            className={`pb-3 px-4 text-sm font-medium ${activeTab === 'content' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}
        >
            Lesson Content
        </button>
        <button 
            onClick={() => setActiveTab('automation')}
            className={`pb-3 px-4 text-sm font-medium ${activeTab === 'automation' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}
        >
            Automation Assets
        </button>
      </div>

      {activeTab === 'content' ? (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Explanation */}
            <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center space-x-2 mb-4 text-indigo-600">
                    <BookOpen className="w-5 h-5" />
                    <h2 className="font-semibold">Concept Explanation</h2>
                </div>
                <div className="prose text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {content.explanation}
                </div>
            </section>

            {/* Code */}
            <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                 <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2 text-indigo-600">
                        <Code className="w-5 h-5" />
                        <h2 className="font-semibold">Python Code</h2>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">Runnable in Colab</span>
                </div>
                <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto custom-scrollbar">
                    <pre className="text-green-400 font-mono text-sm">
                        {content.codeExample}
                    </pre>
                </div>
            </section>

            {/* Project */}
            <section className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border border-indigo-100">
                <h2 className="font-bold text-lg text-indigo-900 mb-2">Mini Project: {content.miniProject.title}</h2>
                <p className="text-indigo-800 mb-4">{content.miniProject.description}</p>
                <div className="flex items-center space-x-2 text-sm text-indigo-600 bg-white bg-opacity-60 p-2 rounded inline-block">
                    <span className="font-semibold">Dataset Source:</span>
                    <span className="underline cursor-pointer">{content.miniProject.datasetSource}</span>
                </div>
            </section>

            {/* Quiz */}
            <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                 <div className="flex items-center space-x-2 mb-6 text-indigo-600">
                    <CheckCircle className="w-5 h-5" />
                    <h2 className="font-semibold">Knowledge Check</h2>
                </div>
                <div className="space-y-6">
                    {content.quiz.map((q, idx) => (
                        <div key={idx} className="border-b last:border-0 pb-4 last:pb-0">
                            <p className="font-medium text-gray-800 mb-3">{idx + 1}. {q.question}</p>
                            <div className="space-y-2">
                                {q.options.map((opt, optIdx) => (
                                    <div key={optIdx} className={`p-2 rounded text-sm border ${optIdx === q.correctAnswer ? 'bg-green-50 border-green-200 text-green-800' : 'bg-gray-50 border-gray-100 text-gray-600'}`}>
                                        {opt}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in duration-500">
            {!assets ? (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                    <p className="text-gray-500 mb-4">Generate production assets for this lesson.</p>
                    <button 
                        onClick={handleGenerateAssets}
                        disabled={loadingAssets}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 flex items-center mx-auto disabled:opacity-50"
                    >
                        {loadingAssets ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Video className="w-5 h-5 mr-2" />}
                        Generate Scripts & Prompts
                    </button>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         {/* Video Script */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-2 text-pink-600">
                                    <Video className="w-5 h-5" />
                                    <h3 className="font-semibold">Avatar Video Script</h3>
                                </div>
                                <button className="text-gray-400 hover:text-gray-600"><Download className="w-4 h-4" /></button>
                            </div>
                            <div className="h-64 overflow-y-auto custom-scrollbar text-sm text-gray-600 whitespace-pre-wrap">
                                {assets.videoScript}
                            </div>
                        </div>

                         {/* Voiceover */}
                         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-2 text-purple-600">
                                    <Mic className="w-5 h-5" />
                                    <h3 className="font-semibold">TTS Voiceover</h3>
                                </div>
                                <button className="text-gray-400 hover:text-gray-600"><Download className="w-4 h-4" /></button>
                            </div>
                            <div className="h-64 overflow-y-auto custom-scrollbar text-sm text-gray-600 whitespace-pre-wrap">
                                {assets.voiceoverText}
                            </div>
                        </div>
                    </div>

                    {/* Thumbnail */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                         <div className="flex items-center space-x-2 text-orange-600 mb-4">
                            <ImageIcon className="w-5 h-5" />
                            <h3 className="font-semibold">Thumbnail Image Prompt</h3>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-gray-700 font-mono text-sm">
                            {assets.thumbnailPrompt}
                        </div>
                        <p className="text-xs text-gray-400 mt-2">Copy this prompt into any free AI image generator.</p>
                    </div>
                </>
            )}
        </div>
      )}
    </div>
  );
};