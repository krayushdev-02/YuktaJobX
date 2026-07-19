'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { aiService } from '@/services/ai';
import { 
  Sparkles, 
  ArrowLeft, 
  MessageSquare, 
  Play, 
  Send, 
  Award, 
  RefreshCw, 
  HelpCircle,
  ThumbsUp,
  Volume2
} from 'lucide-react';

export default function InterviewCoach() {
  const [track, setTrack] = useState<string>('SOFTWARE');
  const [started, setStarted] = useState<boolean>(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{ rating: number; review: string; sampleAnswer: string } | null>(null);

  const questions = {
    SOFTWARE: [
      "Tell me about yourself and your background in frontend or backend development.",
      "Describe a challenging technical problem you solved recently. What was your action and the final metrics result?"
    ],
    AI: [
      "Tell me about your background working with large language models, agents, or RAG architectures.",
      "How do you handle LLM output evaluation, token rate limits, and latency optimizations in a production application?"
    ]
  };

  const activeQuestions = track === 'SOFTWARE' ? questions.SOFTWARE : questions.AI;
  const currentQuestion = activeQuestions[currentQuestionIdx];

  const handleStart = () => {
    setStarted(true);
    setCurrentQuestionIdx(0);
    setFeedback(null);
    setUserAnswer('');
  };

  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    setLoading(true);
    try {
      const response = await aiService.getInterviewFeedback(currentQuestion, userAnswer);
      setFeedback(response);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < activeQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setFeedback(null);
      setUserAnswer('');
    } else {
      // End session
      setStarted(false);
      setFeedback(null);
      alert("Mock interview session completed! Excellent practice.");
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 text-left relative">
      <div className="bg-glow-blob top-10 left-1/3 w-80 h-80 bg-primary/20" />

      <div className="relative z-10 mb-8">
        <Link href="/dashboard" className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white mb-2">
          <ArrowLeft className="mr-1 h-3.5 w-3.5" /> Back to Dashboard
        </Link>
        <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">AI Mock Interview Coach</h1>
        <p className="text-xs text-slate-500">Practice core technical or behavioral interview loops and receive instant rating feedback.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Side: Simulation Track Select or Chat Console */}
        <div className="md:col-span-7 space-y-4">
          {!started ? (
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 space-y-4">
              <h3 className="text-sm font-bold text-slate-850 dark:text-white flex items-center space-x-1.5">
                <Play className="h-4.5 w-4.5 text-primary" />
                <span>Select Interview Track</span>
              </h3>
              
              <div className="grid grid-cols-2 gap-3.5">
                <button
                  onClick={() => setTrack('SOFTWARE')}
                  className={`p-5 rounded-2xl border text-left cursor-pointer transition-all ${
                    track === 'SOFTWARE' 
                      ? 'border-primary bg-primary/5 dark:bg-primary/20 text-slate-800 dark:text-white' 
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'
                  }`}
                >
                  <span className="font-bold text-xs block">Software Engineering</span>
                  <span className="text-[10px] text-slate-500 mt-1 block">Full stack, React development, APIs</span>
                </button>

                <button
                  onClick={() => setTrack('AI')}
                  className={`p-5 rounded-2xl border text-left cursor-pointer transition-all ${
                    track === 'AI' 
                      ? 'border-primary bg-primary/5 dark:bg-primary/20 text-slate-800 dark:text-white' 
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'
                  }`}
                >
                  <span className="font-bold text-xs block">AI Specialist Track</span>
                  <span className="text-[10px] text-slate-500 mt-1 block">Agents, prompt engineering, integrations</span>
                </button>
              </div>

              <button
                onClick={handleStart}
                className="w-full rounded-xl bg-primary hover:bg-primary-dark text-white py-3 text-xs font-bold shadow-md shadow-primary/20 transition-colors cursor-pointer text-center"
              >
                Start Practice Session
              </button>
            </div>
          ) : (
            <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 space-y-4">
              
              {/* Question card */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                  <span>Question {currentQuestionIdx + 1} of {activeQuestions.length}</span>
                  <Volume2 className="h-4 w-4 text-primary cursor-pointer" onClick={() => {
                    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.speak(new SpeechSynthesisUtterance(currentQuestion));
                    }
                  }} />
                </div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-150 leading-relaxed">
                  {currentQuestion}
                </p>
              </div>

              {/* Answer input */}
              <form onSubmit={handleSubmitAnswer} className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wide">Your Transcribed Response</label>
                  <textarea
                    placeholder="Type or dictate your structured response (consider STAR formatting)..."
                    rows={8}
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-3 text-xs outline-none focus:ring-1 focus:ring-primary dark:text-white"
                    required
                    disabled={feedback !== null}
                  />
                </div>

                {feedback === null && (
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-primary hover:bg-primary-dark text-white py-3 text-xs font-bold shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        <span>Evaluating response...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Response</span>
                      </>
                    )}
                  </button>
                )}
              </form>

              {feedback && (
                <button
                  onClick={handleNextQuestion}
                  className="w-full rounded-xl bg-slate-800 text-white hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-650 py-3 text-xs font-bold cursor-pointer"
                >
                  {currentQuestionIdx < activeQuestions.length - 1 ? 'Next Question' : 'Finish Practice Session'}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Side: AI Speech Evaluation Feedback */}
        <div className="md:col-span-5">
          {feedback ? (
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 space-y-6">
              
              {/* Score rating stars */}
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="text-xs">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">AI Score Rating</span>
                  <span className="font-extrabold text-slate-900 dark:text-white mt-0.5">{feedback.rating} / 10 Stars</span>
                </div>
                <Award className="h-7 w-7 text-amber-500" />
              </div>

              {/* Review content */}
              <div className="text-xs space-y-2">
                <span className="font-extrabold text-slate-800 dark:text-white flex items-center">
                  <ThumbsUp className="h-4 w-4 text-primary mr-1" />
                  Performance Review
                </span>
                <p className="text-slate-500 leading-relaxed text-[11px]">{feedback.review}</p>
              </div>

              {/* Suggested Answer */}
              <div className="text-xs space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="font-extrabold text-slate-850 dark:text-white flex items-center">
                  <HelpCircle className="h-4 w-4 text-secondary mr-1 animate-bounce" />
                  Model Reference Answer
                </span>
                <p className="text-slate-500 leading-relaxed text-[11px] italic">
                  "{feedback.sampleAnswer}"
                </p>
              </div>

            </div>
          ) : (
            <div className="glass-panel p-12 text-center rounded-3xl border border-slate-200/50 dark:border-slate-800/50">
              <Sparkles className="h-10 w-10 text-slate-355 mx-auto mb-4" />
              <h3 className="text-sm font-bold text-slate-655 dark:text-slate-400">Feedback Awaiting</h3>
              <p className="text-xs text-slate-500 mt-1">Submit your response text to compile voice coaching suggestions.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
