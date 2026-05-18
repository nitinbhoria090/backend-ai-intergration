
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateCaption = async (imageBase64) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            {
  text: `Generate only one best Instagram caption for this image.

Rules:
- Return only one caption.
- Do not give multiple options.
- Do not add headings like "Option 1".
- Do not add explanation.
- Do not add hashtags separately.
- Keep it short, natural, and engaging.
- Maximum 18 words.
- Caption should feel ready to post on Instagram.`
},
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: imageBase64,
              },
            },
          ],
        },
      ],
    });

    return response.text;
  } catch (error) {
    console.log('Gemini error:', error.message);
    return '✨ Capturing moments and turning them into memories.';
  }
};

module.exports = { generateCaption };