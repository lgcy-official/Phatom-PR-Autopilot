"use client";

import { useState } from "react";
import { Github, Rocket, Search, AlertCircle, CheckCircle2, MessageSquare, ListTodo, ShieldAlert, Zap, Copy, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [prUrl, setPrUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState<any>(null);
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);

  const steps = [
    "Fetching PR Metadata...",
    "Scanning Codebase Context...",
    "Analyzing Architecture...",
    "Generating Senior Review..."
  ];

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prUrl) return;
    setLoading(true);
    setReview(null);
    setStep(0);

    // Mock steps for now
    for(let i=0; i<4; i++) {
        setStep(i);
        await new Promise(r => setTimeout(r, 1500));
    }

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prUrl }),
      });
      const data = await res.json();
      setReview(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-blue-500/30">
      {/* Background Glow */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px]" />
        <div className="absolute top-[40%] right-[10%] w-[400px] h-[400px] bg-purple-600 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-20 pb-32">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium"
          >
            <Zap size={14} className="fill-current" />
            <span>AI-Powered Architecture Review</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-gradient"
          >
            PR Autopilot
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-xl max-w-2xl mx-auto"
          >
            Paste a PR link. Get senior-level architectural insights, risk scoring, and inline feedback in seconds.
          </motion.p>
        </div>

        {/* Input UI */}
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onSubmit={handleReview}
          className="relative max-w-3xl mx-auto mb-20"
        >
          <div className="glass p-2 flex items-center gap-2 shadow-2xl">
            <div className="pl-4 text-gray-500">
              <Github size={20} />
            </div>
            <input 
              type="text"
              placeholder="https://github.com/owner/repo/pull/123"
              className="flex-1 bg-transparent border-none outline-none text-lg py-3 px-2 placeholder:text-gray-600"
              value={prUrl}
              onChange={(e) => setPrUrl(e.target.value)}
              disabled={loading}
            />
            <button 
              type="submit"
              disabled={loading || !prUrl}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 transition-all font-semibold px-6 py-3 rounded-lg flex items-center gap-2"
            >
              {loading ? "Analyzing..." : "Review PR"}
              <Rocket size={18} />
            </button>
          </div>
        </motion.form>

        {/* Loading Overlay */}
        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center p-12 glass max-w-md mx-auto mb-20"
            >
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-6" />
              <div className="text-center space-y-2">
                <p className="text-xl font-semibold">{steps[step]}</p>
                <p className="text-gray-500 text-sm italic">This usually takes about 10-15 seconds...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Review Results */}
        <AnimatePresence>
          {review && (
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="grid md:grid-cols-3 gap-6">
                {/* Risk Card */}
                <div className="glass p-8 col-span-1 flex flex-col items-center justify-center text-center space-y-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${
                    review.risk_level === 'low' ? 'border-green-500 text-green-500 bg-green-500/10' :
                    review.risk_level === 'medium' ? 'border-yellow-500 text-yellow-500 bg-yellow-500/10' :
                    'border-red-500 text-red-500 bg-red-500/10'
                  }`}>
                    <ShieldAlert size={32} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-400 uppercase tracking-widest">Risk Level</h3>
                    <p className={`text-3xl font-bold uppercase ${
                      review.risk_level === 'low' ? 'text-green-500' :
                      review.risk_level === 'medium' ? 'text-yellow-500' :
                      'text-red-500'
                    }`}>{review.risk_level}</p>
                  </div>
                </div>

                {/* Summary Card */}
                <div className="glass p-8 md:col-span-2 space-y-4">
                  <div className="flex items-center gap-2 text-blue-400 font-semibold mb-2">
                    <MessageSquare size={20} />
                    <h3>Executive Summary</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed text-lg italic">
                    "{review.summary}"
                  </p>
                </div>
              </div>

              {/* Recommendation Bar */}
              <div className={`glass p-6 flex items-center justify-between border-l-4 ${
                review.ship_recommendation === 'approve' ? 'border-l-green-500 bg-green-500/5' :
                review.ship_recommendation === 'request_changes' ? 'border-l-red-500 bg-red-500/5' :
                'border-l-yellow-500 bg-yellow-500/5'
              }`}>
                <div className="flex items-center gap-4">
                  <CheckCircle2 size={32} className={
                    review.ship_recommendation === 'approve' ? 'text-green-500' :
                    review.ship_recommendation === 'request_changes' ? 'text-red-500' :
                    'text-yellow-500'
                  } />
                  <div>
                    <h4 className="font-bold text-xl capitalize">
                      {review.ship_recommendation === 'approve' ? 'Recommended for Ship' : 
                       review.ship_recommendation === 'request_changes' ? 'Requires Attention' : 'Discussion Needed'}
                    </h4>
                  </div>
                </div>
                <div className="hidden md:block">
                    <span className="px-4 py-2 rounded-full glass text-sm font-medium">System Recommendation</span>
                </div>
              </div>

              {/* PR Description Generator */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass overflow-hidden"
              >
                <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/[0.02]">
                  <div className="flex items-center gap-2 font-semibold text-blue-400">
                    <Rocket size={20} />
                    <h3>Generated PR Description</h3>
                  </div>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(review.pr_description);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/20 transition-all text-sm font-medium"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-green-500" />
                        <span className="text-green-500">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>Copy Description</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-6 bg-black/20">
                  <div className="prose prose-invert max-w-none">
                     <pre className="whitespace-pre-wrap font-mono text-sm text-gray-300 leading-relaxed bg-transparent p-0 m-0 border-none">
                       {review.pr_description}
                     </pre>
                  </div>
                </div>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Inline Comments */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertCircle size={20} className="text-blue-400" />
                    <h3>Architectural Insights</h3>
                  </div>
                  <div className="space-y-4">
                    {review.inline_comments.map((comment: any, i: number) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i} 
                        className="glass p-4 border-l-2 border-l-blue-500/50 hover:border-l-blue-500 transition-all group"
                      >
                        <div className="flex justify-between items-start mb-2 text-xs font-mono text-gray-500">
                          <span>{comment.file}</span>
                          <span>Line {comment.line}</span>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {comment.comment}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Missing Tests */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-semibold">
                    <ListTodo size={20} className="text-purple-400" />
                    <h3>Missing Scenarios</h3>
                  </div>
                  <div className="glass p-6 space-y-4">
                    {review.missing_tests.map((test: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 text-gray-400 group">
                        <div className="mt-1 w-4 h-4 rounded border border-gray-700 flex-shrink-0 group-hover:border-purple-500 transition-colors" />
                        <span className="text-sm group-hover:text-gray-200 transition-colors">{test}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 font-semibold pt-4">
                    <ShieldAlert size={20} className="text-red-400" />
                    <h3>Critical Risk Reasons</h3>
                  </div>
                  <div className="glass p-6 space-y-3">
                    {review.risk_reasons.map((reason: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 text-red-500/70 text-sm">
                        <span>•</span>
                        <span>{reason}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 w-full p-8 text-center text-gray-600 text-sm pointer-events-none">
        Developed for Vercel AI Hackathon • 2026
      </footer>
    </main>
  );
}
