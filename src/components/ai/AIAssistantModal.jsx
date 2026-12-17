import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';
import { AI_ADVISOR_PROMPTS, generateAIAdvisorReply } from '../../services/aiAdvisorService';

function buildWelcomeMessage(user) {
  const firstName = user?.name?.split(' ')[0] || 'there';
  return {
    id: `ai-welcome-${user?.id || 'default'}`,
    sender: 'ai',
    text: `Hey ${firstName}! I'm **SkillSwap AI**, your personal campus skill advisor. I analyze mutual compatibility, recommend learning roadmaps, and find ideal peer exchange partners. What would you like to explore today?`
  };
}

export const AIAssistantModal = () => {
  const { isAIAssistantOpen, setIsAIAssistantOpen, currentUser, users } = useApp();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(() => [buildWelcomeMessage(currentUser)]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setMessages([buildWelcomeMessage(currentUser)]);
  }, [currentUser.id, currentUser.name]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isAIAssistantOpen) {
        setIsAIAssistantOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAIAssistantOpen, setIsAIAssistantOpen]);

  if (!isAIAssistantOpen) {
    return (
      <button
        type="button"
        aria-label="Ask SkillSwap AI"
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

  const handleResetChat = () => {
    setMessages([buildWelcomeMessage(currentUser)]);
    setInput('');
    setLoading(false);
  };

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

    setTimeout(() => {
      const aiReply = generateAIAdvisorReply(query, currentUser, users);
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SkillSwap AI Advisor"
      className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 w-full sm:w-[440px] h-full sm:h-[600px] flex flex-col bg-cream-50 border-2 border-charcoal-900 shadow-editorial-lg overflow-hidden animate-fade-in"
    >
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
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Reset AI conversation"
            title="Reset conversation"
            onClick={handleResetChat}
            className="p-1.5 hover:bg-charcoal-800 text-cream-200 hover:text-white border border-transparent hover:border-charcoal-700"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Close SkillSwap AI Advisor"
            onClick={() => setIsAIAssistantOpen(false)}
            className="p-1 hover:bg-charcoal-800 text-cream-200 hover:text-white border border-transparent hover:border-charcoal-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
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
        {AI_ADVISOR_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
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
