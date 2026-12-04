import groq from "./groq";

export async function analyzeResume(resumeText, domain) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    temperature: 0.2,

    response_format: {
      type: "json_object",
    },

    messages: [
      {
        role: "system",
        content: `
            You are an ATS Resume Analyzer.

            Return only JSON.

            {
            "atsScore":0,
            "skills":[...],
            "missingSkills":[...],
            "summary":""
            }
            `,
      },

      {
        role: "user",
        content: `
            Interested Domain:
            ${domain}

            Resume:
            ${resumeText}
            `,
      },
    ],
  });

  return JSON.parse(completion.choices[0].message.content);
}
