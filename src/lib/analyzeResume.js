import groq from "./groq";

export async function analyzeResume(resumeText, domain) {
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",

    temperature: 0.2,

    response_format: {
      type: "json_object",
    },

    messages: [
      {
        role: "system",

        content: `
          You are an expert ATS resume reviewer.

          Analyze resume for the given interested domain.

          Only suggest missing skills that are genuinely important
          for improving employability in that domain.

          Do not suggest unrelated technologies.

          For example:
          A MERN developer does not need Angular/Vue unless required.

          Return ONLY JSON.

          Format:

          {
          "atsScore":0,
          "skills":[],
          "missingSkills":[],
          "summary":""
          }

          Interested Domain:
          ${domain}

          Resume:
          ${resumeText}
        `,
      },
    ],
  });

  const result = completion.choices[0].message.content;

  return JSON.parse(result);
}
