import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, Bot, User, ArrowRight, Lightbulb, Compass, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Starburst, ComicBadge } from '../common/GraphicAccents';
import { Button } from '../common/Button';

export const AIAssistantModal = () => {
  const { isAIAssistantOpen, setIsAIAssistantOpen, currentUser, users, skillsTaxonomy } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'ai-welcome',
      sender: 'ai',
      text: `Hey ${currentUser.name.split(' ')[0]}! I'm **SkillSwap AI**, your personal campus skill advisor. I analyze mutual compatibility, recommend learning roadmaps, and find ideal peer exchange partners. What would you like to explore today?`
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const samplePrompts = [
    "Who can teach me Blender & 3D art?",
    "What should I learn to become a creative frontend dev?",
    "How can I boost my Skill Passport reputation?",
    "Find people who can help me build a game."
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isAIAssistantOpen) {
    return (
      <button
        onClick={() => setIsAIAssistantOpen(true)}
        className="fixed bottom-20 lg:bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 bg-coral-500 text-white font-display font-extrabold text-sm border-2 border-charcoal-900 shadow-editorial-lg hover:bg-coral-600 hover:-translate-y-1 transition-all active:translate-x-0.5 active:translate-y-0.5 group ai-assistant-btn"
      >
        <Sparkles className="w-4 h-4 text-sun-300 animate-spin-slow group-hover:rotate-45 transition-transform" />
        <span>Ask SkillSwap AI</span>
        <span className="font-mono text-[10px] bg-charcoal-900 text-sun-300 px-1.5 py-0.2 border border-sun-400">
          PRO
        </span>
      </button>
    );
  }

  const handleSend = (textToSend = null) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // AI Semantic Answer Generation
    setTimeout(() => {
      let aiReply = "";
      const q = query.toLowerCase();

      if (q.includes("blender") || q.includes("3d")) {
        const aarav = users.find(u => u.name.includes("Aarav"));
        aiReply = `Found **2 top campus peers** for Blender 3D:\n\n1. **Aarav Sharma (DTU)** — 92% Match. Expert in Blender geometry nodes & Three.js. You can teach him **Python & FastAPI** in return!\n2. **Kabir Verma (IIT Bombay)** — SolidWorks & 3D Prototyping expert.\n\n*Pro-tip: Propose a 60-minute swap with Aarav directly from your AI Matches tab.*`;
      } else if (q.includes("frontend") || q.includes("roadmap")) {
        aiReply = `### Recommended 2026 Creative Frontend Roadmap:\n1. **Master React 19 & Next.js Server Actions** (You're at 88%)\n2. **WebGL Shaders & Three.js** — Learn from Aarav Sharma\n3. **Figma Token Architectures** — Learn from Riya Sen (NID)\n4. **Motion Orchestration** — Practice Framer Motion layout animations.`;
      } else if (q.includes("passport") || q.includes("reputation")) {
        aiReply = `Your current Skill Passport score is **4.8/5.0** with **38 teaching hours** logged. Here are 3 steps to reach **Mentor Level 5**:\n\n- Complete **2 more verified exchanges** in UI/UX or React.\n- Host a 30-min Community Workshop in the **Web & Creative Dev Circle** (+30 Credits).\n- Submit your Godot 2D Physics repo for peer validation.`;
      } else if (q.includes("game")) {
        aiReply = `Awesome! For game development, you offer **Godot Engine (74%)**. You can team up with:\n\n- **Dev Patel (St. Xavier's)** — Video & DaVinci storytelling for cinematics\n- **Aarav Sharma (DTU)** — Low-poly 3D models in Blender\n- **Rohan Gupta (Ashoka)** — Custom sound design & dynamic music in Ableton`;
      } else {
        aiReply = `Based on your profile (**Aryan Gour**, IIT Delhi) and your goal to master **Blender & Three.js**, I recommend proposing a swap with **Aarav Sharma** (92% compatibility). You can also earn +10 credits by accepting pending requests in your exchanges dashboard!`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: aiReply
        }
      ]);
      setLoading(false);
    }, 900);
  };

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 w-full sm:w-[440px] h-full sm:h-[600px] flex flex-col bg-cream-50 border-2 border-charcoal-900 shadow-editorial-lg overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="border-b-2 border-charcoal-900 bg-charcoal-900 text-cream-50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-coral-500 border border-cream-100 flex items-center justify-center font-display font-black text-xs text-white">
            AI
          </div>
          <div>
            <h3 className="font-display font-bold text-sm text-cream-50 flex items-center gap-1.5">
              SkillSwap AI Advisor
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </h3>
            <p className="font-mono text-[10px] text-cream-300">Semantic skill matching & roadmap planner</p>
          </div>
        </div>
        <button
          onClick={() => setIsAIAssistantOpen(false)}
          className="p-1 hover:bg-charcoal-800 text-cream-200 hover:text-white border border-transparent hover:border-charcoal-700"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-cream-100/60">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.sender === 'ai' && (
              <div className="w-6 h-6 bg-coral-500 text-white border border-charcoal-900 flex-shrink-0 flex items-center justify-center font-mono text-[10px] font-bold mt-0.5">
                AI
              </div>
            )}
            <div
              className={`max-w-[85%] p-3.5 border-2 border-charcoal-900 shadow-editorial-sm text-xs font-sans leading-relaxed whitespace-pre-line ${
                m.sender === 'user'
                  ? 'bg-sun-300 text-charcoal-950 font-medium'
                  : 'bg-white text-charcoal-900'
              }`}
            >
              {m.text}
            </div>
            {m.sender === 'user' && (
              <img
                src={currentUser.avatar}
                alt="user"
                className="w-6 h-6 object-cover border border-charcoal-900 flex-shrink-0 mt-0.5"
              />
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 p-3 bg-white border border-charcoal-900 text-xs font-mono text-charcoal-600 w-fit">
            <Sparkles className="w-3.5 h-3.5 text-coral-500 animate-spin" />
            <span>Analyzing skills graph & peer availability...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="p-2.5 bg-cream-200 border-t border-charcoal-900 overflow-x-auto whitespace-nowrap flex gap-1.5 text-xs no-scrollbar">
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="px-2.5 py-1 bg-white border border-charcoal-900 font-mono text-[11px] hover:bg-coral-500 hover:text-white transition-colors flex-shrink-0 shadow-editorial-sm"
          >
            💡 {prompt}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-white border-t-2 border-charcoal-900 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything (e.g., who can teach me Blender?)..."
          className="flex-1 px-3 py-2 bg-cream-50 border-2 border-charcoal-900 font-sans text-xs outline-none focus:bg-white text-charcoal-900"
        />
        <Button type="submit" variant="primary" size="sm" disabled={!input.trim() || loading}>
          <Send className="w-3.5 h-3.5" />
        </Button>
      </form>
    </div>
  );
};
