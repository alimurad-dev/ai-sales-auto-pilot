import { GoogleGenAI, Type } from "@google/genai";
import { Lead, AIModel, AutomationTemplate, CourseOutline, LessonContent, AutomationAsset } from "../types";

const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API_KEY is missing");
  return new GoogleGenAI({ apiKey });
};

export const generateSampleLeads = async (niche: string): Promise<Lead[]> => {
  const ai = getAI();
  const prompt = `Generate 5 realistic sales leads for a business selling "${niche}". 
  Include diverse urgencies, budgets, and statuses.
  Return strictly JSON matching this schema:
  [
    {
      "id": "uuid",
      "name": "Full Name",
      "email": "email@example.com",
      "phone": "555-0123",
      "productInterest": "Specific Product",
      "budget": "$500 - $1000",
      "urgency": "High/Medium/Low",
      "status": "New/Contacted/Interested/Closed",
      "notes": "Brief initial notes"
    }
  ]`;

  const response = await ai.models.generateContent({
    model: AIModel.FLASH,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            productInterest: { type: Type.STRING },
            budget: { type: Type.STRING },
            urgency: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
            status: { type: Type.STRING, enum: ["New", "Contacted", "Interested", "Closed", "Lost"] },
            notes: { type: Type.STRING }
          }
        }
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as Lead[];
};

export const generateColdEmail = async (lead: Lead): Promise<string> => {
  const ai = getAI();
  const prompt = `Write a personalized, high-conversion cold email to ${lead.name}.
  They are interested in ${lead.productInterest}.
  Their urgency is ${lead.urgency}.
  Budget: ${lead.budget}.
  
  The tone should be professional but persuasive. Keep it under 150 words.
  Return only the email body text.`;

  const response = await ai.models.generateContent({
    model: AIModel.PRO,
    contents: prompt
  });

  return response.text || "Could not generate email.";
};

export const generateAppsScript = async (): Promise<string> => {
  const ai = getAI();
  const prompt = `Generate a Google Apps Script function that:
  1. Reads lead data from a Google Sheet (Active sheet).
  2. Checks if the 'Status' column is 'New'.
  3. Sends an email using GmailApp to the address in the 'Email' column.
  4. Updates the 'Status' column to 'Contacted'.
  5. Adds a timestamp to a 'Last Contacted' column.
  
  Provide clean, commented JavaScript code ready for the Google Apps Script editor.`;

  const response = await ai.models.generateContent({
    model: AIModel.PRO,
    contents: prompt
  });

  return response.text || "// Error generating script";
};

export const generateChatbotScript = async (niche: string): Promise<AutomationTemplate> => {
  const ai = getAI();
  const prompt = `Create a chatbot conversation flow for a ${niche} business.
  Include:
  1. Welcome message.
  2. Qualification question (Budget?).
  3. Urgency check (How soon do you need this?).
  4. Lead capture (Email).
  
  Return JSON with 'title', 'description', 'content' (formatted as a script with Step 1, Step 2, etc), and 'type'='chatbot'.`;

  const response = await ai.models.generateContent({
    model: AIModel.FLASH,
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                content: { type: Type.STRING },
                type: { type: Type.STRING }
            }
        }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as AutomationTemplate;
};

export const getChatResponse = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: AIModel.FLASH,
    history: history,
    config: {
      systemInstruction: "You are an expert Sales Engineer and Automation Architect. Help the user design their sales funnel, write scripts, and debug their CRM process.",
    }
  });
  
  const result = await chat.sendMessage({ message });
  return result.text;
};

export const generateCourseOutline = async (topic: string): Promise<CourseOutline> => {
  const ai = getAI();
  const prompt = `Create a 30-day course outline for: "${topic}".
  Return strictly JSON matching the schema with title, description, and days (day number, topic, summary).`;

  const response = await ai.models.generateContent({
    model: AIModel.FLASH,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.INTEGER },
                topic: { type: Type.STRING },
                summary: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as CourseOutline;
};

export const generateLessonContent = async (topic: string, day: number): Promise<LessonContent> => {
  const ai = getAI();
  const prompt = `Generate detailed lesson content for Day ${day} of a course on "${topic}".
  Include:
  1. Concept Explanation.
  2. Python Code Example.
  3. Mini Project Idea (title, description, dataset source).
  4. 3 Quiz Questions (question, options, correct answer index).
  Return strictly JSON.`;

  const response = await ai.models.generateContent({
    model: AIModel.PRO,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          explanation: { type: Type.STRING },
          codeExample: { type: Type.STRING },
          miniProject: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              datasetSource: { type: Type.STRING }
            }
          },
          quiz: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { 
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                correctAnswer: { type: Type.INTEGER }
              }
            }
          }
        }
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as LessonContent;
};

export const generateAutomationAssets = async (topic: string): Promise<AutomationAsset> => {
  const ai = getAI();
  const prompt = `Create production assets for a video lesson on: "${topic}".
  1. Video Script for an AI Avatar (Host).
  2. Voiceover Text.
  3. Thumbnail Image Prompt.
  Return strictly JSON.`;

  const response = await ai.models.generateContent({
    model: AIModel.FLASH,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          videoScript: { type: Type.STRING },
          voiceoverText: { type: Type.STRING },
          thumbnailPrompt: { type: Type.STRING }
        }
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text) as AutomationAsset;
};