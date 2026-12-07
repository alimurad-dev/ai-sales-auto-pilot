import React from 'react';
import { Youtube, Monitor, FileText, Award, Share2, Globe } from 'lucide-react';

const GuideCard = ({ icon: Icon, title, steps, color }: any) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className={`flex items-center space-x-3 mb-4 ${color}`}>
            <Icon className="w-6 h-6" />
            <h3 className="font-bold text-gray-800">{title}</h3>
        </div>
        <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
            {steps.map((step: string, i: number) => (
                <li key={i}>{step}</li>
            ))}
        </ol>
    </div>
);

export const AutomationHub: React.FC = () => {
  return (
    <div className="space-y-8">
        <div className="max-w-3xl">
            <h1 className="text-2xl font-bold text-gray-900">Automation Workflow</h1>
            <p className="text-gray-500 mt-1">
                A step-by-step guide to building and scaling your AI course using 100% free tools.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GuideCard 
                icon={Monitor}
                title="Video Production"
                color="text-purple-600"
                steps={[
                    "Copy 'Avatar Video Script' from the lesson view.",
                    "Use CapCut (Free) text-to-video or OBS Studio for recording.",
                    "Copy 'Voiceover Text' into TTSReader or NaturalReader (Free).",
                    "Sync audio with slides in Canva (Free Plan)."
                ]}
            />
             <GuideCard 
                icon={Youtube}
                title="Content Delivery"
                color="text-red-600"
                steps={[
                    "Create a YouTube Channel for video lessons.",
                    "Use 'Thumbnail Prompt' in Bing Image Creator (Free).",
                    "Upload video and paste the text explanation in description.",
                    "Use Google Forms for quizzes (Link in description)."
                ]}
            />
             <GuideCard 
                icon={Award}
                title="Certification System"
                color="text-yellow-600"
                steps={[
                    "Create a Certificate Template in Google Slides.",
                    "Set up a Google Form for the Final Exam.",
                    "Use 'Certify'em' or 'Autocrat' (Free Add-ons) for Google Sheets.",
                    "Automatically email PDF certs upon passing score."
                ]}
            />
             <GuideCard 
                icon={FileText}
                title="Content Storage"
                color="text-blue-600"
                steps={[
                    "Host code files on GitHub (Free).",
                    "Create Google Colab notebooks for interactive code.",
                    "Store PDF summaries on Google Drive (Public Link).",
                    "Embed all links in a Notion Page (Free) acting as the course hub."
                ]}
            />
             <GuideCard 
                icon={Share2}
                title="Student Interaction"
                color="text-green-600"
                steps={[
                    "Set up Tidio (Free Tier) on your landing page.",
                    "Create a Telegram Channel for announcements.",
                    "Use Google Forms for Q&A submission.",
                    "Use this app's Chat Tutor to generate answers for students."
                ]}
            />
            <GuideCard 
                icon={Globe}
                title="Global Scaling"
                color="text-indigo-600"
                steps={[
                    "Use DeepL (Free) to translate scripts.",
                    "Generate subtitles in YouTube Studio.",
                    "Create localized playlists (e.g., 'Python in Spanish').",
                    "Share on Dev.to and Medium with canonical links."
                ]}
            />
        </div>
    </div>
  );
};