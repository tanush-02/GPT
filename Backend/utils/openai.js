import "dotenv/config";

const getGeminiAPIResponse = async (message) => {
  try {
    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
    const options = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          { parts: [{ text: message }] }
        ]
      })
    };
    const response = await fetch(url, options);
    const data = await response.json();
    // console.log("Gemini full response:", JSON.stringify(data, null, 2));  // For debugging

    const candidate = data?.candidates?.[0];
    const text = candidate?.content?.parts?.[0]?.text;
    if (text) return text;
    return `No text returned. Finish reason: ${candidate?.finishReason || "unknown"}`;
  } catch (err) {
    console.error("Gemini API error:", err);
    return "Error contacting Gemini API.";
  }
};

export default getGeminiAPIResponse;



// import "dotenv/config";
// import { model } from "mongoose";

// const getOpenAIAPIResponse = async (message) => {
//     const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.GEMINI_API_KEY}` // Change to your Gemini key
//         },
//         body: JSON.stringify({
//             contents: [
//                 {
//                     parts: [
//                         { text: message }
//                     ]
//                 }
//             ]
//         })
//     };

//     try {
//         const response = await fetch(
//             "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=" + process.env.GEMINI_API_KEY,
//             {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                     model: "gemini-1.5-pro-002",

//                     contents: [
//                         {
//                             parts: [{ text: message }]
//                         }
//                     ]
//                 })
//             }
//         );

//         const data = await response.json();
//         return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from Gemini.";
//     } catch (err) {
//         console.error(err);
//     }
// };

// export default getOpenAIAPIResponse;


// import "dotenv/config";

// const getOpenAIAPIResponse = async(message) => {
//     const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
//         },
//         body: JSON.stringify({
//             model: "gpt-4o-mini",
//             messages: [{
//                 role: "user",
//                 content: message
//             }]
//         })
//     };

//     try {
//         const response = await fetch("https://api.openai.com/v1/chat/completions", options);
//         const data = await response.json();
//         return data.choices[0].message.content; //reply
//     } catch(err) {
//         console.log(err);
//     }
// }

// export default getOpenAIAPIResponse;

// import {GoogleGenAI} from '@google/genai';
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// const ai = new GoogleGenAI({apiKey: GEMINI_API_KEY});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: 'gemini-2.0-flash-001',
//     contents: 'Why is the sky blue?',
//   });
//   console.log(response.text);
// }

// main();