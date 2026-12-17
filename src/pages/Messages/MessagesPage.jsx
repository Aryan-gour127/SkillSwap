import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Send, Paperclip, Sparkles, Repeat, Calendar, Video, CheckCircle, ArrowRight, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';

export const MessagesPage = () => {
  const { users, currentUser, exchanges, chatThreads, sendMessage, showToast } = useApp();
  const [selectedPartnerId, setSelectedPartnerId] = useState('user-2');
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const partner = users.find(u => u.id === selectedPartnerId) || users[1];
  const partnerExchange = exchanges.find(e => e.partnerId === partner.id);
  const bannerTeachSkill = partnerExchange?.skillOffered || currentUser.skillsOffered[0]?.name || 'Your Core Skill';
  const bannerLearnSkill = partnerExchange?.skillWanted || partner.skillsOffered[0]?.name || 'Peer Skill';
  const bannerTypeLabel = partnerExchange?.type === 'Skill Credits' ? 'CREDITS' : partnerExchange?.type === 'Paid' ? 'PAID GIG' : 'SKILL ↔ SKILL';
  const currentMessages = chatThreads[selectedPartnerId] || [
    { id: 'm-default', senderId: selectedPartnerId, text: `Hey ${currentUser.name.split(' ')[0]}! Ready to exchange skills whenever you are.`, timestamp: 'Today' }
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(selectedPartnerId, inputText);
    setInputText('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 select-none">
      <div className="border-3 border-charcoal-900 bg-white shadow-editorial-lg grid grid-cols-1 md:grid-cols-12 h-[750px] overflow-hidden">
        {/* Left Pane (4 cols): Conversations List */}
        <div className="md:col-span-4 border-r-2 border-charcoal-900 flex flex-col bg-cream-50 h-full">
          {/* Header */}
          <div className="p-4 border-b-2 border-charcoal-900 bg-cream-200 flex items-center justify-between">
            <h2 className="font-display font-black text-lg text-charcoal-900">Direct Messages</h2>
            <span className="font-mono text-xs bg-coral-500 text-white font-bold px-2 py-0.5 border border-charcoal-900">
              LIVE
            </span>
          </div>

          {/* Peer Thread List */}
          <div className="flex-1 overflow-y-auto divide-y divide-cream-300" role="listbox" aria-label="Conversation threads">
            {users.filter(u => u.id !== currentUser.id).slice(0, 6).map((u) => {
              const isSelected = u.id === selectedPartnerId;
              const lastMsg = (chatThreads[u.id] && chatThreads[u.id][chatThreads[u.id].length - 1])?.text || "Let's connect for a skill exchange!";

              return (
                <button
                  key={u.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedPartnerId(u.id)}
                  className={`w-full text-left p-3.5 flex items-center gap-3 cursor-pointer transition-colors ${
                    isSelected ? 'bg-white border-l-4 border-coral-500 font-bold' : 'hover:bg-cream-100'
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <img src={u.avatar} alt={u.name} className="w-11 h-11 object-cover border border-charcoal-900 shadow-editorial-sm" />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border border-charcoal-900" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-display text-xs font-bold text-charcoal-900 truncate">{u.name}</h4>
                      <span className="font-mono text-[10px] text-charcoal-500">Active</span>
                    </div>
                    <p className="font-mono text-[10px] text-charcoal-500 truncate">{u.college}</p>
                    <p className="font-sans text-xs text-charcoal-600 truncate mt-0.5">{lastMsg}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Pane (8 cols): Active Chat Area */}
        <div className="md:col-span-8 flex flex-col h-full bg-cream-100/40">
          {/* Active Partner Top Bar */}
          <div className="p-4 border-b-2 border-charcoal-900 bg-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={partner.avatar} alt={partner.name} className="w-10 h-10 object-cover border border-charcoal-900" />
              <div>
                <Link to={`/profile/${partner.username}`} className="font-display font-black text-sm text-charcoal-900 hover:text-coral-600">
                  {partner.name}
                </Link>
                <p className="font-mono text-[11px] text-charcoal-500">{partner.college} · ★ {partner.reputation} Reputation</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link to={partnerExchange ? `/exchange/${partnerExchange.id}` : '/exchanges'}>
                <Button variant="secondary" size="sm" icon={Calendar}>
                  {partnerExchange ? 'Session Room' : 'View Exchanges'}
                </Button>
              </Link>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {/* Embedded Exchange Proposal Banner */}
            <div className="border-2 border-charcoal-900 bg-sun-100 p-4 shadow-editorial-sm space-y-2">
              <div className="flex justify-between items-center font-mono text-xs font-bold text-charcoal-900">
                <span className="flex items-center gap-1.5">
                  <Repeat className="w-4 h-4 text-coral-600" />
                  {partnerExchange ? `Exchange Status: ${partnerExchange.status}` : 'Suggested Peer Swap'}
                </span>
                <span className="bg-coral-500 text-white px-2 py-0.2 border border-charcoal-900 text-[10px]">
                  {bannerTypeLabel}
                </span>
              </div>
              <p className="font-sans text-xs text-charcoal-700">
                You teach <strong>{bannerTeachSkill}</strong> ↔ {partner.name} teaches <strong>{bannerLearnSkill}</strong>.
              </p>
            </div>

            {currentMessages.map((m) => {
              const isMe = m.senderId === currentUser.id;
              return (
                <div key={m.id} className={`flex items-start gap-2.5 ${isMe ? 'justify-end' : 'justify-start'}`}>
                  {!isMe && (
                    <img src={partner.avatar} alt="peer" className="w-7 h-7 object-cover border border-charcoal-900 flex-shrink-0 mt-1" />
                  )}
                  <div className={`max-w-[75%] p-3.5 border-2 border-charcoal-900 shadow-editorial-sm text-xs font-sans leading-relaxed ${
                    isMe ? 'bg-coral-500 text-white font-medium' : 'bg-white text-charcoal-900'
                  }`}>
                    <p>{m.text}</p>
                    <span className={`block font-mono text-[9px] mt-1.5 ${isMe ? 'text-cream-200' : 'text-charcoal-400'}`}>
                      {m.timestamp}
                    </span>
                  </div>
                  {isMe && (
                    <img src={currentUser.avatar} alt="you" className="w-7 h-7 object-cover border border-charcoal-900 flex-shrink-0 mt-1" />
                  )}
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input Box */}
          <form onSubmit={handleSend} className="p-4 bg-white border-t-2 border-charcoal-900 flex items-center gap-2">
            <button
              type="button"
              aria-label="Attach code snippet or file"
              onClick={() => showToast('Tip: Paste code blocks or Git links directly into chat or the Session Room scratchpad.', 'info')}
              className="p-2 border border-charcoal-900 bg-cream-100 hover:bg-cream-200 transition-colors"
              title="Attach Code Snippet / File"
            >
              <Paperclip className="w-4 h-4 text-charcoal-700" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Message ${partner.name.split(' ')[0]} to schedule an exchange...`}
              className="flex-1 px-4 py-2.5 bg-cream-50 border-2 border-charcoal-900 font-sans text-xs outline-none focus:bg-white text-charcoal-900"
            />
            <Button type="submit" variant="primary" size="md" disabled={!inputText.trim()} icon={Send}>
              Send
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
