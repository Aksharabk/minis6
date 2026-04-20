const { GoogleGenAI } = require('@google/genai');

exports.generateQuestions = async (req, res) => {
  const { subject } = req.body;
  
  if (!subject) {
    return res.status(400).json({ error: 'Subject is required' });
  }

  const formattedSubject = subject.charAt(0).toUpperCase() + subject.slice(1);

  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_api_key_here') {
      console.warn("GEMINI_API_KEY not found. Using premium fallback AI mock questions to assure functionality.");
      const mockQuestions = [
        { id: 1, question: `What is the core principle of ${formattedSubject}?`, answer: `The foundational concept emphasizes systematic understanding and application within the field of ${formattedSubject}.` },
        { id: 2, question: `Name a significant historical figure in ${formattedSubject}.`, answer: `Many pioneers have shaped ${formattedSubject}, contributing critical research and lasting impact.` },
        { id: 3, question: `How does ${formattedSubject} impact modern technology?`, answer: `It drives innovation, forming the theoretical bedrock for practical modern technological advancements.` },
        { id: 4, question: `What is the biggest challenge currently facing ${formattedSubject}?`, answer: `Scaling efficiency and finding deterministic solutions remain the foremost challenges.` },
        { id: 5, question: `Define standard methodology in ${formattedSubject}.`, answer: `An iterative approach of hypothesis, rigorous testing, and peer-reviewed validation.` }
      ];
      return res.json({ subject: formattedSubject, questions: mockQuestions });
  }

  try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `You are a strict JSON API serving a premium flashcard application. Generate 5 highly educational, unique flashcards about exactly the subject: "${formattedSubject}".
Return strictly an array of JSON objects matching exactly this generic format:
[
  { "id": 1, "question": "...", "answer": "..." },
  { "id": 2, "question": "...", "answer": "..." },
  ...
]
Do not return any markdown syntax, code ticks \`\`\`, or conversational text outside of the raw JSON array string.`;

      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
              temperature: 0.7
          }
      });

      let rawOutput = response.text.trim();
      if (rawOutput.startsWith('```json')) {
          rawOutput = rawOutput.replace(/^```json/, '').replace(/```$/, '').trim();
      } else if (rawOutput.startsWith('```')) {
          rawOutput = rawOutput.replace(/^```/, '').replace(/```$/, '').trim();
      }

      const questions = JSON.parse(rawOutput);
      res.json({ subject: formattedSubject, questions });
  } catch (error) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: 'Failed to generate dynamic flashcards from AI' });
  }
};

exports.evaluateAnswers = (req, res) => {
  const { score, total } = req.body;
  
  if (score === undefined || !total) {
      return res.status(400).json({ error: 'Score and total are required' });
  }

  // Provide premium-sounding tailored feedback
  let suggestions = [];
  if (score === total) {
    suggestions.push("Flawless execution! You demonstrate a deep mastery of the subject.");
    suggestions.push("Try challenging yourself with highly advanced or niche subtopics next time.");
  } else if (score >= total / 2) {
    suggestions.push("Excellent effort! You have a solid grasp of the core concepts.");
    suggestions.push("Review the specific cards you missed to polish your understanding to perfection.");
  } else {
    suggestions.push("This appears to be a challenging or entirely new topic for you.");
    suggestions.push("Consider revisiting fundamental textbooks or foundational courses before your next attempt.");
    suggestions.push("Persistence is key—mastery takes time and repetition.");
  }

  // Simulate evaluation delay
  setTimeout(() => {
    res.json({
        score,
        total,
        suggestions,
        practiceQuestions: [
        "Can you concisely summarize the subject in three sentences?",
        "What are the top three keywords associated with this field, and what do they mean?"
        ]
    });
  }, 800);
};
