const { GoogleGenAI, Type } = require("@google/genai")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY
})

// Schema defined using @google/genai native Type enum
// This is the ONLY format Gemini's responseSchema reliably accepts
const interviewReportSchema = {
    type: Type.OBJECT,
    properties: {
        matchScore: {
            type: Type.NUMBER,
            description: "A score between 0 and 100 representing the match score of the candidate",
        },
        technicalQuestions: {
            type: Type.ARRAY,
            description: "technical questions that can be asked in the interview along with their intention and answer",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING, description: "technical question that can be asked in the interview" },
                    intention: { type: Type.STRING, description: "intention of interviewer behind asking the question" },
                    answer: { type: Type.STRING, description: "How to answer the question, what points to cover, what Approach to take" },
                },
            },
        },
        behavioralQuestions: {
            type: Type.ARRAY,
            description: "behavioral questions that can be asked in the interview along with their intention and answer",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: { type: Type.STRING, description: "behavioral question that can be asked in the interview" },
                    intention: { type: Type.STRING, description: "intention of interviewer behind the question" },
                    answer: { type: Type.STRING, description: "How to answer the question, what points to cover, what Approach to take" },
                },
            },
        },
        skillGaps: {
            type: Type.ARRAY,
            description: "skill gaps of the candidate along with their severity",
            items: {
                type: Type.OBJECT,
                properties: {
                    skill: { type: Type.STRING, description: "the skill the candidate is lacking" },
                    severity: { type: Type.STRING, description: "severity of skill gap: high, medium, or low" },
                },
            },
        },
        preparationPlans: {
            type: Type.ARRAY,
            description: "a day-wise preparation plan for the candidate to prepare for the interview",
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.NUMBER, description: "the day number in the preparation plan starting from 1" },
                    topic: { type: Type.STRING, description: "topic to be covered in the preparation plan" },
                    tasks: { type: Type.STRING, description: "List of tasks to be done in the preparation plan" },
                },
            },
        },
    },
};

async function generateInterviewReport(resume, selfDescription, jobDescription) {

    const prompt = `Generate an interview report for the following details : 
    resume : ${JSON.stringify(resume)} 
    self description : ${selfDescription} 
    job description : ${JSON.stringify(jobDescription)}`

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: interviewReportSchema
        }
    })

    const structuredData = JSON.parse(response.text);
    console.dir(structuredData, { depth: null, colors: true });
    return structuredData;
}

module.exports = generateInterviewReport
