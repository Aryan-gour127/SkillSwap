import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Video, Mic, Share2, MessageSquare, Clock, Calendar, CheckCircle, Award, Coins, Sparkles, FileText, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { CompleteExchangeModal } from '../../components/exchange/CompleteExchangeModal';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { downloadTextFile } from '../../utils/exporters';
import { readStorageText, writeStorageText } from '../../utils/storage';

const DEFAULT_SESSION_NOTES = `# Session Notes & Code Snippets\n\n1. Project Architecture overview.\n2. Key API endpoints configured in FastAPI.\n3. Shader nodes setup in Blender (Diffuse + Roughness map).\n4. Next Step: Export GLTF with embedded animations.`;

export const ExchangeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { exchanges, users, currentUser, showToast } = useApp();
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [inCall, setInCall] = useState(false);

  const exchange = exchanges.find(e => e.id === id) || exchanges[0];
  const partnerUser = users.find(u => u.id === exchange.partnerId);
  const partnerReputation = partnerUser?.reputation || 4.8;
  const notesStorageKey = `skillswap_notes_${exchange.id}`;

  const [notes, setNotes] = useState(() =>
    readStorageText(notesStorageKey, DEFAULT_SESSION_NOTES)
  );

  useEffect(() => {
    setNotes(readStorageText(notesStorageKey, DEFAULT_SESSION_NOTES));
  }, [notesStorageKey]);

  const handleNotesChange = (nextNotes) => {
    setNotes(nextNotes);
    writeStorageText(notesStorageKey, nextNotes);
  };

  const handleExportMarkdown = () => {
    downloadTextFile(`skillswap-notes-${exchange.id}.md`, notes, 'text/markdown;charset=utf-8');
    showToast("Notes exported as Markdown file!");
  };

  const handleToggleCall = () => {
    setInCall(!inCall);
    showToast(
      !inCall
        ? `Joined live WebRTC room with ${exchange.partnerName}!`
        : 'Left video session room.',
      !inCall ? 'success' : 'info'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 select-none">
      {/* Top back navigation */}
      <div className="flex items-center justify-between">
        <Link to="/exchanges" className="font-mono text-xs font-bold text-charcoal-700 hover:text-charcoal-900 inline-flex items-center gap-1.5">
          <ArrowLeft className="w-4 h-4" /> Back to Exchanges List
        </Link>
        <span className="font-mono text-xs text-charcoal-500">
          EXCHANGE ID: #{exchange.id}
        </span>
      </div>

      {/* Exchange Header Strip */}
      <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <img
            src={exchange.partnerAvatar}
            alt={exchange.partnerName}
            className="w-16 h-16 object-cover border-2 border-charcoal-900 shadow-editorial-sm"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-black text-2xl text-charcoal-900">{exchange.partnerName}</h1>
              <span className="bg-sun-400 text-charcoal-900 text-xs font-mono font-bold px-2 py-0.5 border border-charcoal-900">
                ★ {partnerReputation} Rep
              </span>
            </div>
            <p className="font-mono text-xs text-charcoal-600">{exchange.partnerCollege} · {exchange.mode}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant={inCall ? 'danger' : 'primary'}
            size="md"
            onClick={handleToggleCall}
            icon={Video}
          >
            {inCall ? 'Leave Video Room' : 'Launch Session Room 📹'}
          </Button>

          {exchange.status !== 'Completed' && (
            <Button
              variant="sun"
              size="md"
              onClick={() => setCompleteModalOpen(true)}
              icon={CheckCircle}
            >
              Complete & Claim 10 CR 🎉
            </Button>
          )}
        </div>
      </div>

      {/* Simulated Live Video / Screen Share Arena */}
      {inCall && (
        <div className="border-3 border-charcoal-900 bg-charcoal-950 p-6 shadow-editorial-lg text-white space-y-4 animate-fade-in">
          <div className="flex justify-between items-center border-b border-charcoal-800 pb-3 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span className="font-bold text-red-400">LIVE SESSION (ENCRYPTED PEER WEBRTC)</span>
            </div>
            <span>00:14:32</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-64 sm:h-80">
            {/* Peer Screen */}
            <div className="relative bg-charcoal-900 border-2 border-charcoal-700 flex flex-col items-center justify-center overflow-hidden">
              <img
                src={exchange.partnerAvatar}
                alt="partner"
                className="w-24 h-24 rounded-full border-2 border-coral-500 object-cover shadow-editorial-coral mb-2"
              />
              <div className="font-display font-bold text-sm text-white">{exchange.partnerName}</div>
              <div className="font-mono text-[10px] text-sun-400">Screen: Blender 3D Shaders Active</div>
              <div className="absolute bottom-2 left-2 bg-charcoal-950/80 px-2 py-0.5 text-[10px] font-mono border border-charcoal-700">
                🎙️ Mic Active
              </div>
            </div>

            {/* Current User Camera */}
            <div className="relative bg-charcoal-900 border-2 border-charcoal-700 flex flex-col items-center justify-center overflow-hidden">
              <img
                src={currentUser.avatar}
                alt="you"
                className="w-24 h-24 rounded-full border-2 border-sun-400 object-cover mb-2"
              />
              <div className="font-display font-bold text-sm text-white">{currentUser.name} (You)</div>
              <div className="font-mono text-[10px] text-emerald-400">Screen: VS Code (FastAPI Backend)</div>
              <div className="absolute bottom-2 left-2 bg-charcoal-950/80 px-2 py-0.5 text-[10px] font-mono border border-charcoal-700">
                🎙️ Mic Active
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Swap Info & Shared Notepad */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 cols): Details & Scheduled Time */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border-3 border-charcoal-900 bg-white p-5 shadow-editorial space-y-4">
            <h3 className="font-display font-black text-lg text-charcoal-900 border-b-2 border-charcoal-900 pb-2">
              Exchange Specs
            </h3>

            <div className="p-3.5 bg-cream-100 border border-charcoal-900 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-charcoal-600">Model:</span>
                <span className="font-bold text-charcoal-900">{exchange.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-600">Duration:</span>
                <span className="font-bold text-charcoal-900">{exchange.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-600">Scheduled:</span>
                <span className="font-bold text-charcoal-900">{exchange.scheduledDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-600">Credits Reward:</span>
                <span className="font-black text-coral-600">+10 Skill Credits</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-[11px] font-bold uppercase text-charcoal-600 block">Mutual Topics:</span>
              <div className="p-3 bg-coral-50 border border-coral-300 space-y-1">
                <div className="font-mono text-[10px] text-coral-800 font-bold">YOU TEACH:</div>
                <div className="font-display font-bold text-sm text-charcoal-900">{exchange.skillOffered}</div>
              </div>
              <div className="p-3 bg-emerald-50 border border-emerald-300 space-y-1">
                <div className="font-mono text-[10px] text-emerald-800 font-bold">YOU LEARN:</div>
                <div className="font-display font-bold text-sm text-charcoal-900">{exchange.skillWanted}</div>
              </div>
            </div>

            <Link to="/messages" className="block pt-2">
              <Button variant="secondary" size="sm" className="w-full" icon={MessageSquare}>
                Open Chat Thread
              </Button>
            </Link>
          </div>
        </div>

        {/* Right Column (7 cols): Collaborative Scratchpad */}
        <div className="lg:col-span-7 space-y-6">
          <div className="border-3 border-charcoal-900 bg-white p-5 shadow-editorial space-y-3">
            <div className="flex justify-between items-center border-b-2 border-charcoal-900 pb-2">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-coral-600" />
                <h3 className="font-display font-black text-lg text-charcoal-900">
                  Shared Session Scratchpad
                </h3>
              </div>
              <span className="font-mono text-[10px] bg-sun-300 px-2 py-0.5 border border-charcoal-900 font-bold">
                AUTO-SAVING
              </span>
            </div>

            <p className="font-sans text-xs text-charcoal-600">
              Live collaborative notes, Git repositories, code snippets, and action items for this exchange.
            </p>

            <textarea
              rows={12}
              value={notes}
              onChange={(e) => handleNotesChange(e.target.value)}
              className="w-full p-4 bg-cream-50 border-2 border-charcoal-900 font-mono text-xs text-charcoal-900 outline-none focus:bg-white leading-relaxed resize-y"
            />

            <div className="flex justify-between items-center text-xs font-mono text-charcoal-500 pt-1">
              <span>Synced with {exchange.partnerName}</span>
              <button
                type="button"
                onClick={handleExportMarkdown}
                className="font-bold text-coral-600 hover:underline"
              >
                Export Notes to Markdown →
              </button>
            </div>
          </div>
        </div>
      </div>

      {completeModalOpen && (
        <CompleteExchangeModal
          isOpen={completeModalOpen}
          onClose={() => setCompleteModalOpen(false)}
          exchange={exchange}
        />
      )}
    </div>
  );
};
