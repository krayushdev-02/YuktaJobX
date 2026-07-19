export interface ResumeAnalysisResult {
  score: number;
  atsCompatibility: 'High' | 'Medium' | 'Low';
  missingKeywords: string[];
  formattingScore: number;
  suggestions: string[];
}

export interface CareerAdvisorResult {
  roadmap: { step: number; title: string; skills: string[]; resources: string[] }[];
  salaryPrediction: { min: number; max: number; currency: string; explanation: string };
  missingSkills: string[];
  certifications: string[];
}

export const aiService = {
  // Simulates AI Matching Seeker Profile with Job requirements
  calculateMatchScore: (profileSkills: string[], jobSkills: string[]): { score: number; explanation: string } => {
    if (!jobSkills || jobSkills.length === 0) return { score: 100, explanation: "No specific skills required." };
    
    const matched = profileSkills.filter(s => 
      jobSkills.some(js => js.toLowerCase() === s.toLowerCase())
    );
    
    const percentage = Math.round((matched.length / jobSkills.length) * 100);
    const score = Math.max(25, Math.min(percentage + 30, 98)); // simulated baseline + matches, capped at 98%
    
    let explanation = `Your profile matches ${matched.length} out of ${jobSkills.length} key skills. `;
    if (matched.length > 0) {
      explanation += `You demonstrate strong competence in: ${matched.join(', ')}. `;
    }
    const missing = jobSkills.filter(js => !profileSkills.some(s => s.toLowerCase() === js.toLowerCase()));
    if (missing.length > 0) {
      explanation += `To improve match suitability, consider showcasing experience in: ${missing.join(', ')}.`;
    } else {
      explanation += `Excellent fit! You possess all primary technical qualifiers for this position.`;
    }

    return { score, explanation };
  },

  // Simulates Resume Score Analyzer
  analyzeResume: async (text: string, jobTitle?: string): Promise<ResumeAnalysisResult> => {
    await new Promise(resolve => setTimeout(resolve, 1500)); // simulates API latency
    
    const score = Math.round(55 + Math.random() * 35); // 55 to 90
    const keywords = ["Kubernetes", "GraphQL", "CI/CD pipelines", "AWS Lambda", "Redis", "Unit Testing"];
    const missingKeywords = keywords.slice(0, Math.floor(Math.random() * 3) + 1);
    
    const suggestions = [
      "Quantify achievements: replace generic tasks with metric-driven examples (e.g. 'Reduced load times by 20%').",
      "Include missing keyword tags matching target roles directly in the header or skills grid.",
      "Fix formatting: align columns and eliminate empty double spacing inside experience blocks.",
      "Incorporate more strong action verbs at the beginning of bullet points (e.g., Led, Orchestrated, Designed)."
    ];

    return {
      score,
      atsCompatibility: score > 80 ? 'High' : score > 65 ? 'Medium' : 'Low',
      missingKeywords,
      formattingScore: Math.round(60 + Math.random() * 30),
      suggestions
    };
  },

  // Simulates Cover Letter Builder
  generateCoverLetter: async (profileName: string, skills: string[], jobTitle: string, companyName: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    return `Dear Hiring Manager,

I am writing to express my enthusiastic interest in the ${jobTitle} position at ${companyName}. With a strong engineering background in ${skills.slice(0, 3).join(', ')}, coupled with my passion for building high-quality, user-centric software systems, I am confident I will be a valuable addition to your team.

Throughout my career, I have focused on solving complex development problems, optimizing web performances, and establishing secure database integrations. In my previous work, I spearheaded several core dashboard integrations and collaborated with cross-functional product teams to design features that improved load performance by over 30%. I believe that the technical and collaborative challenges at ${companyName} align perfectly with my aspirations.

I am highly excited by your team's contributions to the field of ${companyName === 'YuktaCorp AI' ? 'Autonomous AI Agents' : 'modern technology applications'}. Thank you for your time and consideration. I look forward to discussing how my experience in ${skills.slice(0, 4).join(', ')} matches your requirements.

Sincerely,
${profileName}`;
  },

  // Simulates AI Career Advisor Roadmaps
  generateCareerRoadmap: async (currentTitle: string, targetTitle: string, userSkills: string[]): Promise<CareerAdvisorResult> => {
    await new Promise(resolve => setTimeout(resolve, 1800));

    const allSkills = ["Docker", "Kubernetes", "AWS", "Terraform", "Go", "GraphQL", "Next.js", "Python", "Prisma"];
    const missingSkills = allSkills.filter(s => !userSkills.some(us => us.toLowerCase() === s.toLowerCase())).slice(0, 4);

    return {
      roadmap: [
        {
          step: 1,
          title: "Strengthen System Abstractions & Backend Performance",
          skills: ["REST design", "Relational indexing", ...missingSkills.slice(0, 1)],
          resources: ["Designing Data-Intensive Applications (Book)", "Prisma Performance Docs"]
        },
        {
          step: 2,
          title: "Master Containers & Kubernetes Orchestrations",
          skills: ["Docker", "Kubernetes", ...missingSkills.slice(1, 2)],
          resources: ["TechWorld with Nana Kubernetes course", "Docker Mastery on Udemy"]
        },
        {
          step: 3,
          title: "Infrastructure as Code (IaC) & Cloud Deployments",
          skills: ["AWS Solutions Architect", "Terraform", ...missingSkills.slice(2)],
          resources: ["Adrian Cantrill AWS Course", "HashiCorp Terraform Tutorial"]
        }
      ],
      salaryPrediction: {
        min: 130000,
        max: 175000,
        currency: "USD",
        explanation: "Based on current market indexing for senior technical roles matching this path in SF and Remote brackets."
      },
      missingSkills,
      certifications: [
        "Certified Kubernetes Administrator (CKA)",
        "AWS Solutions Architect Associate",
        "HashiCorp Certified: Terraform Associate"
      ]
    };
  },

  // Simulates Interview Coach chat feedback
  getInterviewFeedback: async (question: string, userAnswer: string): Promise<{ rating: number; review: string; sampleAnswer: string }> => {
    await new Promise(resolve => setTimeout(resolve, 1500));

    const score = Math.round(60 + Math.random() * 35);
    let review = "";
    let sampleAnswer = "";

    if (question.toLowerCase().includes("tell me about yourself")) {
      review = score > 80 
        ? "Excellent job structure! You followed the Past-Present-Future framework, highlighting your core tech skills clearly."
        : "Good starting points, but you spent too much time reciting your resume items sequentially. Try highlighting 1 or 2 specific impact accomplishments, then connect them to why you applied.";
      sampleAnswer = "I'm a Full Stack Engineer with 5+ years of experience specialized in building Next.js and Node.js solutions. Recently at TechSol, I led our migration to Next.js App Router which saved 40% in build hosting. Outside of development, I contribute to open-source database connectors. I'm looking to join YuktaCorp to apply my systems background to agent planning pipelines.";
    } else {
      review = score > 80
        ? "Great. You structured your answer using the STAR method (Situation, Task, Action, Result) and clearly quantified your accomplishments."
        : "Decent response. However, you did not clearly state the result or metrics of your actions. Make sure to specify the 'Result' phase using numbers: e.g., 'saved 10 hours', 'reduced bundle size by 30%'.";
      sampleAnswer = "In my last project, we noticed database query spikes. My task was to optimize queries. I identified unindexed queries, added compound indices in Postgres, and implemented Redis caching for user sessions. As a result, page loads dropped from 1.8s to 200ms and database load decreased by 50%.";
    }

    return {
      rating: Math.round(score / 10),
      review,
      sampleAnswer
    };
  }
};
