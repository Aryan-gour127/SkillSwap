import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { ArrowRightLeft, Coins, CreditCard, Sparkles, Clock, Calendar, CheckCircle } from 'lucide-react';

export const NewExchangeModal = ({
  isOpen,
  onClose,
  targetUser,
  defaultSkillOffered = '',
  defaultSkillWanted = ''
}) => {
  const { currentUser, proposeExchange } = useApp();

  const [skillOffered, setSkillOffered] = useState(
    defaultSkillOffered || currentUser.skillsOffered[0]?.name || ''
  );
  const [skillWanted, setSkillWanted] = useState(
    defaultSkillWanted || targetUser?.skillsOffered[0]?.name || ''
  );
  const [exchangeType, setExchangeType] = useState('Skill-for-Skill');
  const [duration, setDuration] = useState('60 mins');
  const [mode, setMode] = useState('Online');
  const [scheduledDate, setScheduledDate] = useState('Saturday, 4:00 PM');
  const [notes, setNotes] = useState(
    `Hey ${targetUser?.name || 'there'}! I'd love to exchange skills with you. Let me know if the time works!`
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!skillOffered || !skillWanted) return;

    proposeExchange({
      partnerId: targetUser.id,
      partnerName: targetUser.name,
      partnerAvatar: targetUser.avatar,
      partnerCollege: targetUser.college,
      skillOffered,
      skillWanted,
      type: exchangeType,
      duration,
      mode,
      scheduledDate,
      notes
    });

    onClose();
  };

  if (!targetUser) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Propose Exchange with ${targetUser.name}`}
      subtitle={`${targetUser.college} · ★ ${targetUser.reputation} Reputation`}
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Partner Header Strip */}
        <div className="flex items-center gap-3 p-3 bg-cream-100 border border-charcoal-900">
          <img
            src={targetUser.avatar}
            alt={targetUser.name}
            className="w-12 h-12 object-cover border border-charcoal-900"
          />
          <div>
            <h4 className="font-display font-bold text-sm text-charcoal-900">{targetUser.name}</h4>
            <p className="font-mono text-xs text-charcoal-600">{targetUser.department} · {targetUser.location}</p>
          </div>
        </div>

        {/* Exchange Type Selector */}
        <div>
          <label className="block font-mono text-xs uppercase tracking-wider font-bold text-charcoal-800 mb-1.5">
            Exchange Model:
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'Skill-for-Skill', label: 'Skill ↔ Skill', desc: 'Direct swap', icon: ArrowRightLeft },
              { id: 'Skill Credits', label: 'Skill Credits', desc: '10 CR / hr', icon: Coins },
              { id: 'Paid', label: 'Paid Service', desc: 'Direct ₹ payment', icon: CreditCard }
            ].map(type => {
              const Icon = type.icon;
              const selected = exchangeType === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setExchangeType(type.id)}
                  className={`p-2.5 text-left border-2 transition-all ${
                    selected
                      ? 'border-charcoal-900 bg-coral-500 text-white shadow-editorial-sm'
                      : 'border-charcoal-900 bg-white text-charcoal-900 hover:bg-cream-100'
                  }`}
                >
                  <Icon className="w-4 h-4 mb-1" />
                  <div className="font-display font-bold text-xs">{type.label}</div>
                  <div className={`text-[10px] font-mono ${selected ? 'text-cream-100' : 'text-charcoal-500'}`}>
                    {type.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mutual Skills Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* I can teach */}
          <div>
            <label className="block font-mono text-xs uppercase tracking-wider font-bold text-charcoal-800 mb-1">
              You Teach:
            </label>
            <select
              value={skillOffered}
              onChange={(e) => setSkillOffered(e.target.value)}
              className="w-full px-3 py-2 bg-white border-2 border-charcoal-900 font-sans text-sm font-semibold outline-none focus:bg-cream-50"
            >
              {currentUser.skillsOffered.map(skill => (
                <option key={skill.id} value={skill.name}>
                  {skill.name} ({skill.percentage}%)
                </option>
              ))}
            </select>
          </div>

          {/* I want to learn */}
          <div>
            <label className="block font-mono text-xs uppercase tracking-wider font-bold text-charcoal-800 mb-1">
              They Teach:
            </label>
            <select
              value={skillWanted}
              onChange={(e) => setSkillWanted(e.target.value)}
              className="w-full px-3 py-2 bg-white border-2 border-charcoal-900 font-sans text-sm font-semibold outline-none focus:bg-cream-50"
            >
              {targetUser.skillsOffered.map(skill => (
                <option key={skill.id} value={skill.name}>
                  {skill.name} ({skill.percentage}%)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Duration & Mode */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-xs uppercase tracking-wider font-bold text-charcoal-800 mb-1">
              Session Duration:
            </label>
            <div className="grid grid-cols-3 gap-1">
              {['30 mins', '60 mins', '90 mins'].map(dur => (
                <button
                  key={dur}
                  type="button"
                  onClick={() => setDuration(dur)}
                  className={`py-1.5 font-mono text-xs font-bold border ${
                    duration === dur
                      ? 'bg-charcoal-900 text-cream-50 border-charcoal-900'
                      : 'bg-white text-charcoal-800 border-charcoal-400 hover:bg-cream-100'
                  }`}
                >
                  {dur}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs uppercase tracking-wider font-bold text-charcoal-800 mb-1">
              Mode:
            </label>
            <div className="grid grid-cols-2 gap-1">
              {['Online', 'Offline Campus'].map(m => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`py-1.5 font-mono text-xs font-bold border ${
                    mode === m
                      ? 'bg-charcoal-900 text-cream-50 border-charcoal-900'
                      : 'bg-white text-charcoal-800 border-charcoal-400 hover:bg-cream-100'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Proposed Schedule Date */}
        <div>
          <label className="block font-mono text-xs uppercase tracking-wider font-bold text-charcoal-800 mb-1">
            Proposed Date & Time:
          </label>
          <input
            type="text"
            value={scheduledDate}
            onChange={(e) => setScheduledDate(e.target.value)}
            placeholder="e.g. Tomorrow 6:00 PM, Saturday afternoon"
            className="w-full px-3 py-2 bg-white border-2 border-charcoal-900 font-mono text-sm outline-none focus:bg-cream-50"
          />
        </div>

        {/* Note / Goals */}
        <div>
          <label className="block font-mono text-xs uppercase tracking-wider font-bold text-charcoal-800 mb-1">
            Session Goals / Note:
          </label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="What specific topic or project would you like to focus on?"
            className="w-full px-3 py-2 bg-white border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-cream-50 resize-none"
          />
        </div>

        {/* Submit Actions */}
        <div className="pt-2 border-t-2 border-charcoal-900 flex items-center justify-end gap-3">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md">
            Send Exchange Request ⚡
          </Button>
        </div>
      </form>
    </Modal>
  );
};
