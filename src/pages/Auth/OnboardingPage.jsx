import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ArrowLeft, Check, BookOpen, Clock, Award, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { SkillSwapLogo, Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { useApp } from '../../context/AppContext';
import { SKILL_TAXONOMY } from '../../data/seedData';

const SKILL_CATEGORY_FALLBACKS = {
  Figma: 'Design',
  Photoshop: 'Design',
  '3D Modelling': 'Creative',
  Photography: 'Creative',
  'Music Production': 'Music',
  'Prompt Engineering': 'Technology'
};

function resolveSkillCategory(skillName) {
  const normalized = skillName.trim().toLowerCase();
  const exact = SKILL_TAXONOMY.find(item => item.name.toLowerCase() === normalized);
  if (exact) return exact.category;
  if (SKILL_CATEGORY_FALLBACKS[skillName]) return SKILL_CATEGORY_FALLBACKS[skillName];
  const partial = SKILL_TAXONOMY.find(item => item.name.toLowerCase().includes(normalized));
  return partial ? partial.category : 'Technology';
}

export const OnboardingPage = () => {
  const { currentUser, setCurrentUser, showToast, triggerConfetti } = useApp();
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  // Onboarding state
  const [role, setRole] = useState('student');
  const [selectedTeachSkills, setSelectedTeachSkills] = useState(['React', 'Python', 'UI/UX']);
  const [selectedLearnSkills, setSelectedLearnSkills] = useState(['Blender', 'Three.js', 'Video Editing']);
  const [availability, setAvailability] = useState(['Weekday Evenings (6 PM - 9 PM)', 'Saturday Afternoons (2 PM - 6 PM)']);
  const [exchangePreferences, setExchangePreferences] = useState(['Skill-for-Skill', 'Skill Credits']);

  const popularTeachOptions = [
    'React', 'Python', 'UI/UX', 'Godot Engine', 'Figma', 'Photoshop',
    'Video Editing', 'CAD & SolidWorks', '3D Modelling', 'Public Speaking',
    'Photography', 'Music Production', 'Content Marketing', 'Advanced Excel',
    'Machine Learning', 'Prompt Engineering', 'Three.js'
  ];

  const toggleTeach = (skill) => {
    if (selectedTeachSkills.includes(skill)) {
      setSelectedTeachSkills(selectedTeachSkills.filter(s => s !== skill));
    } else {
      setSelectedTeachSkills([...selectedTeachSkills, skill]);
    }
  };

  const toggleLearn = (skill) => {
    if (selectedLearnSkills.includes(skill)) {
      setSelectedLearnSkills(selectedLearnSkills.filter(s => s !== skill));
    } else {
      setSelectedLearnSkills([...selectedLearnSkills, skill]);
    }
  };

  const handleFinish = () => {
    // Generate skills in state
    const newOffered = selectedTeachSkills.map((name, i) => ({
      id: `sk-${Date.now()}-${i}`,
      name,
      level: 'Expert',
      percentage: 80 + (i * 4) % 15,
      category: resolveSkillCategory(name),
      verified: true,
      endorsements: 5 + i
    }));

    const newWanted = selectedLearnSkills.map((name, i) => ({
      id: `sk-w-${Date.now()}-${i}`,
      name,
      targetLevel: 'Intermediate',
      goal: `Master core ${name} workflows and project building`,
      category: resolveSkillCategory(name)
    }));

    setCurrentUser(prev => ({
      ...prev,
      role,
      skillsOffered: newOffered,
      skillsWanted: newWanted,
      availability,
      exchangePreferences,
      verificationStatus: 'verified'
    }));

    triggerConfetti();
    showToast("🎉 Skill Passport generated! 3 strong AI matches found.");
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-cream-100 py-10 px-4 sm:px-6 select-none relative overflow-hidden">
      <Starburst className="absolute top-10 right-10 w-28 h-28 text-sun-400 opacity-20" points={14} />

      <div className="max-w-2xl mx-auto space-y-6">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b-2 border-charcoal-900 pb-4">
          <SkillSwapLogo size="md" />
          <div className="font-mono text-xs font-bold text-charcoal-600 bg-cream-200 px-3 py-1 border border-charcoal-900 shadow-editorial-sm">
            STEP {step} OF 6
          </div>
        </div>

        {/* Step Progress Bar */}
        <div className="w-full h-2 bg-cream-200 border-2 border-charcoal-900 overflow-hidden">
          <div
            className="h-full bg-coral-500 transition-all duration-300"
            style={{ width: `${(step / 6) * 100}%` }}
          />
        </div>

        {/* Step Cards */}
        <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg">
          {/* Step 1: Role */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <span className="font-mono text-xs uppercase font-bold text-coral-600">Step 1</span>
                <h2 className="font-display font-black text-2xl text-charcoal-900 mt-1">
                  Who are you on campus?
                </h2>
                <p className="font-sans text-xs text-charcoal-600 mt-1">
                  Tell us your primary focus on SkillSwap.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'student', title: 'Student Learner / Peer', desc: 'Exchange skills for semester projects and club goals', icon: '🎓' },
                  { id: 'freelancer', title: 'Student Freelancer', desc: 'Offer paid student gigs and custom project services', icon: '💼' },
                  { id: 'mentor', title: 'Campus Mentor', desc: 'Teach juniors, run study jams, and earn Skill Credits', icon: '🌟' },
                  { id: 'professional', title: 'Alumni / Professional', desc: 'Provide industry portfolio teardowns and career prep', icon: '🚀' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`p-4 text-left border-2 transition-all ${
                      role === item.id
                        ? 'border-charcoal-900 bg-sun-100 shadow-editorial-sm font-bold'
                        : 'border-charcoal-300 bg-white hover:bg-cream-50'
                    }`}
                  >
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <h4 className="font-display font-bold text-sm text-charcoal-900">{item.title}</h4>
                    <p className="font-mono text-[11px] text-charcoal-600 mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: What can you teach? */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <span className="font-mono text-xs uppercase font-bold text-coral-600">Step 2</span>
                <h2 className="font-display font-black text-2xl text-charcoal-900 mt-1">
                  What skills can you teach?
                </h2>
                <p className="font-sans text-xs text-charcoal-600 mt-1">
                  Select at least 1-3 skills you're confident explaining to peers.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {popularTeachOptions.map((skill) => {
                  const selected = selectedTeachSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleTeach(skill)}
                      className={`px-3 py-2 font-mono text-xs font-bold border-2 transition-all flex items-center gap-1.5 ${
                        selected
                          ? 'bg-coral-500 text-white border-charcoal-900 shadow-editorial-sm'
                          : 'bg-white text-charcoal-900 border-charcoal-400 hover:bg-cream-100'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-3 bg-cream-100 border border-charcoal-900 font-mono text-xs text-charcoal-700">
                Selected: <strong>{selectedTeachSkills.join(', ') || 'None'}</strong>
              </div>
            </div>
          )}

          {/* Step 3: What do you want to learn? */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <span className="font-mono text-xs uppercase font-bold text-coral-600">Step 3</span>
                <h2 className="font-display font-black text-2xl text-charcoal-900 mt-1">
                  What skills do you want to learn?
                </h2>
                <p className="font-sans text-xs text-charcoal-600 mt-1">
                  Our AI engine will instantly rank peers who teach these skills.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {popularTeachOptions.map((skill) => {
                  const selected = selectedLearnSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleLearn(skill)}
                      className={`px-3 py-2 font-mono text-xs font-bold border-2 transition-all flex items-center gap-1.5 ${
                        selected
                          ? 'bg-sun-400 text-charcoal-900 border-charcoal-900 shadow-editorial-sm'
                          : 'bg-white text-charcoal-900 border-charcoal-400 hover:bg-cream-100'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-3 bg-cream-100 border border-charcoal-900 font-mono text-xs text-charcoal-700">
                Selected Goals: <strong>{selectedLearnSkills.join(', ') || 'None'}</strong>
              </div>
            </div>
          )}

          {/* Step 4: Availability */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <span className="font-mono text-xs uppercase font-bold text-coral-600">Step 4</span>
                <h2 className="font-display font-black text-2xl text-charcoal-900 mt-1">
                  When are you available to exchange?
                </h2>
                <p className="font-sans text-xs text-charcoal-600 mt-1">
                  Helps our scheduler automatically match free slots without back-and-forth messaging.
                </p>
              </div>

              <div className="space-y-2">
                {[
                  'Weekday Evenings (6 PM - 9 PM)',
                  'Saturday Afternoons (2 PM - 6 PM)',
                  'Sunday Flexible Sessions',
                  'Early Mornings (8 AM - 10 AM)',
                  'Late Night Hack Sprints (10 PM+)'
                ].map((slot) => {
                  const selected = availability.includes(slot);
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        if (selected) setAvailability(availability.filter(a => a !== slot));
                        else setAvailability([...availability, slot]);
                      }}
                      className={`w-full p-3 text-left border-2 font-mono text-xs flex items-center justify-between ${
                        selected
                          ? 'bg-emerald-50 border-charcoal-900 font-bold text-emerald-950 shadow-editorial-sm'
                          : 'bg-white border-charcoal-300 text-charcoal-800 hover:bg-cream-50'
                      }`}
                    >
                      <span>{slot}</span>
                      {selected && <Check className="w-4 h-4 text-emerald-600" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Exchange preferences */}
          {step === 5 && (
            <div className="space-y-5">
              <div>
                <span className="font-mono text-xs uppercase font-bold text-coral-600">Step 5</span>
                <h2 className="font-display font-black text-2xl text-charcoal-900 mt-1">
                  How do you prefer to trade?
                </h2>
                <p className="font-sans text-xs text-charcoal-600 mt-1">
                  Select all exchange modes you're open to.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'Skill-for-Skill', title: 'Skill-for-Skill', desc: 'Direct reciprocal swaps' },
                  { id: 'Skill Credits', title: 'Skill Credits', desc: '10 CR per teaching hour' },
                  { id: 'Paid', title: 'Paid Services', desc: 'Cash gigs in ₹' }
                ].map((mode) => {
                  const selected = exchangePreferences.includes(mode.id);
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        if (selected) setExchangePreferences(exchangePreferences.filter(m => m !== mode.id));
                        else setExchangePreferences([...exchangePreferences, mode.id]);
                      }}
                      className={`p-4 text-left border-2 ${
                        selected
                          ? 'border-charcoal-900 bg-coral-500 text-white shadow-editorial-sm'
                          : 'border-charcoal-300 bg-white hover:bg-cream-50'
                      }`}
                    >
                      <h4 className="font-display font-bold text-sm">{mode.title}</h4>
                      <p className={`font-mono text-[10px] mt-1 ${selected ? 'text-cream-100' : 'text-charcoal-500'}`}>
                        {mode.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 6: Initial Skill Passport Generation */}
          {step === 6 && (
            <div className="space-y-6 text-center py-4">
              <div className="inline-flex p-3 bg-sun-300 border-2 border-charcoal-900 shadow-editorial-sm">
                <Sparkles className="w-8 h-8 text-charcoal-900 animate-spin-slow" />
              </div>

              <div>
                <ComicBadge text="INITIAL PASSPORT READY" bg="bg-emerald-400" />
                <h2 className="font-display font-black text-2xl text-charcoal-900 mt-2">
                  Welcome, {currentUser.name}!
                </h2>
                <p className="font-sans text-xs text-charcoal-600 max-w-md mx-auto mt-1">
                  We've initialized your verified Skill Passport at <strong>{currentUser.college}</strong>. Your wallet has been credited with initial welcome bonus credits.
                </p>
              </div>

              <div className="p-4 bg-cream-100 border-2 border-charcoal-900 text-left space-y-2 max-w-md mx-auto font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Teaching Portfolio:</span>
                  <span className="font-bold text-charcoal-900">{selectedTeachSkills.slice(0, 3).join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Learning Focus:</span>
                  <span className="font-bold text-coral-600">{selectedLearnSkills.slice(0, 3).join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">Initial Balance:</span>
                  <span className="font-bold text-emerald-700">248 Skill Credits</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-charcoal-600">AI Matches Queued:</span>
                  <span className="font-bold text-sun-600">3 High Compatibility Peers</span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="pt-6 mt-6 border-t-2 border-charcoal-900 flex items-center justify-between">
            {step > 1 ? (
              <Button
                variant="secondary"
                size="md"
                onClick={() => setStep(step - 1)}
                icon={ArrowLeft}
              >
                Back
              </Button>
            ) : <div />}

            {step < 6 ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => setStep(step + 1)}
                icon={ArrowRight}
                iconPosition="right"
              >
                Continue
              </Button>
            ) : (
              <Button
                variant="primary"
                size="lg"
                onClick={handleFinish}
              >
                Launch Dashboard & Matches ⚡
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
