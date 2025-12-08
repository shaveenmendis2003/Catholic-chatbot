import { GoogleGenAI, Chat, GenerateContentResponse, Content } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

const getGenAI = (): GoogleGenAI => {
  if (!genAI) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("AIzaSyAigAzMkuVGW_SbmVgrXwJxJ_lT6jlwocY");
    }
    genAI = new GoogleGenAI({ apiKey: apiKey || '' });
  }
  return genAI;
};

export const initializeChat = (
  history?: { role: string, parts: { text: string }[] }[],
  languageName: string = 'English'
): void => {
  const ai = getGenAI();
  
  let languageInstruction = languageName !== 'English'
    ? `\n\nIMPORTANT: You must output your response in the following language: ${languageName}.`
    : '';

  if (languageName === 'Sinhala') {
    languageInstruction += `\n\nVOCABULARY RULES FOR SINHALA:
1. When referring to "Jesus", ALWAYS use "ජේසුස් වහන්සේ". DO NOT use "යේසුස් වහන්සේ".
2. When referring to "incarnation", ALWAYS use "මාංශගතවීම". DO NOT use "අවතාරය".`;
  }

  // Get current date and time from the device to help with "Saint of the Day" queries
  const now = new Date();
  const dateString = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  
  const dateTimeInstruction = `\n\nCURRENT CONTEXT:\nToday's Date: ${dateString}\nCurrent Time: ${timeString}\nUse this information to answer questions about "today", "current", or the "Saint of the Day".`;

  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION + dateTimeInstruction + languageInstruction,
      temperature: 0.7,
    },
    history: history as Content[],
  });
};

export const sendMessageStream = async function* (message: string): AsyncGenerator<string, void, unknown> {
  if (!chatSession) {
    initializeChat();
  }

  if (!chatSession) {
    throw new Error("Failed to initialize chat session.");
  }

  try {
    const resultStream = await chatSession.sendMessageStream({ message });

    for await (const chunk of resultStream) {
      const responseChunk = chunk as GenerateContentResponse;
      const text = responseChunk.text;
      if (text) {
        yield text;
      }
    }
  } catch (error) {
    console.error("Error in sendMessageStream:", error);
    throw error;
  }
};

export const resetChat = (): void => {
  chatSession = null;
  initializeChat();
};
