import { GoogleGenAI } from '@google/genai';

export const classifyLead = async (leadData) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('No GEMINI_API_KEY provided, returning PENDING status');
      return { score: 'PENDING', reason: 'Gemini API key not configured.' };
    }

    const ai = new GoogleGenAI({ apiKey: apiKey });

    const prompt = `
    You are an expert sales assistant. Analyze the following lead details and classify them into exactly one of three categories: HOT, WARM, or COLD.
    
    Lead Details:
    Name: ${leadData.name}
    Email: ${leadData.email}
    Budget: ${leadData.budget}
    Timeline: ${leadData.timeline}
    Project Details: ${leadData.projectDetails}
    
    Criteria:
    - HOT: Budget is clear and sufficient, timeline is urgent or specific, client is serious and provides good details.
    - WARM: Interested but vague details, budget is uncertain, timeline is flexible. Needs nurturing.
    - COLD: Just browsing, unrealistic expectations, very low budget, or spam-like.
    
    Provide your answer strictly in the following JSON format without any markdown formatting or extra text:
    {
      "score": "HOT" | "WARM" | "COLD",
      "reason": "Brief 1-2 sentence explanation for the score."
    }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text;
    
    // Clean up potential markdown formatting (e.g., ```json ... ```)
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    const result = JSON.parse(jsonStr);
    return result;
  } catch (error) {
    console.error('Error classifying lead with Gemini:', error);
    return { score: 'PENDING', reason: 'Failed to classify due to API error.' };
  }
};
