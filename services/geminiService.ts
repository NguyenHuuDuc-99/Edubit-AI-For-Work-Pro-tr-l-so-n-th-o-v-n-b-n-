import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT, TONE_PROMPTS, DOC_TYPE_PROMPTS } from "../constants";
import { DraftingRequest, ToneType, DocType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDraft = async (request: DraftingRequest): Promise<string> => {
  try {
    const toneInstruction = request.tone !== ToneType.AUTO ? `\n- Yêu cầu Tone giọng: ${TONE_PROMPTS[request.tone]}` : '';
    const typeInstruction = request.type !== DocType.AUTO ? `\n- Yêu cầu Loại văn bản: ${DOC_TYPE_PROMPTS[request.type]}` : '';
    const langInstruction = request.language === 'en' ? '\n- Yêu cầu Ngôn ngữ đầu ra: Tiếng Anh (English)' : '';
    
    const finalPrompt = `${request.content}${toneInstruction}${typeInstruction}${langInstruction}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: finalPrompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7, 
        topP: 0.8,
        topK: 40,
      }
    });

    return response.text || "Không thể tạo nội dung. Vui lòng thử lại.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Đã xảy ra lỗi khi kết nối với AI. Vui lòng kiểm tra API Key hoặc thử lại sau.");
  }
};
