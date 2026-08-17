import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2, Repeat, Coins, DollarSign, ShieldCheck, Users, BookOpen, ChevronRight, Zap } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Starburst, Squiggle, ComicBadge, DoodleLoop, SkillSwapLogo } from '../../components/common/GraphicAccents';
import { MatchScoreBadge } from '../../components/common/MatchScoreBadge';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [selectedDemoSkill, setSelectedDemoSkill] = useState("Game Development");

  const demoSkillMap = {
    "Game Development": ["Godot 4", "Blender 3D", "Unity C#", "Game Design", "Animation", "Pixel Art"],
    "Web Development": ["React 19", "Three.js Shaders", "TailwindCSS", "Node.js", "Framer Motion", "WebGL"],
    "UI/UX Design": ["Figma Variables", "Design Systems", "User Research", "Wireframing", "Micro-interactions"],
    "AI & Data": ["PyTorch", "Prompt Engineering", "LangChain", "FastAPI", "Data Science", "Computer Vision"]
  };

  return (
    <div className="min-h-screen bg-cream-100 text-charcoal-900 overflow-hidden select-none">
      {/* Top micro announcement */}
      <div className="bg-charcoal-900 text-cream-100 text-xs font-mono py-2 px-4 text-center border-b-2 border-charcoal-900 flex items-center justify-center gap-2">
        <ComicBadge text="NEW" bg="bg-sun-400" />
        <span>SkillSwap 2.0 is live across 25+ colleges. Turn your skills into peer value!</span>
        <Link to="/register" className="font-bold text-coral-400 underline hover:text-coral-300 ml-1">
          Join Campus Beta →
        </Link>
      </div>

      {/* Landing Navigation */}
      <header className="border-b-2 border-charcoal-900 bg-cream-100/90 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between">
          <SkillSwapLogo size="md" />

          <div className="hidden md:flex items-center gap-6 font-display font-bold text-sm text-charcoal-800">
            <a href="#how-it-works" className="hover:text-coral-600 transition-colors">How It Works</a>
            <a href="#exchange-models" className="hover:text-coral-600 transition-colors">Exchange Models</a>
            <a href="#ai-matching" className="hover:text-coral-600 transition-colors">AI Matching</a>
            <a href="#skill-passport" className="hover:text-coral-600 transition-colors">Skill Passport</a>
            <Link to="/college" className="hover:text-coral-600 transition-colors">For Colleges</Link>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="secondary" size="sm">
                Log In
              </Button>
            </Link>
            <Link to="/register">
              <Button variant="primary" size="sm">
                Get Started ⚡
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* 1. HERO SECTION - Editorial Magazine Split Layout matching reference */}
      <section className="relative border-b-2 border-charcoal-900 pt-10 pb-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-cream-100">
        {/* Playful graphic accents */}
        <Starburst className="absolute top-8 right-12 w-20 h-20 text-coral-500 hidden sm:block animate-spin-slow" points={14} />
        <Squiggle className="absolute bottom-12 left-10 w-28 h-10 text-coral-500 hidden md:block" />
        <DoodleLoop className="absolute top-28 left-4 w-16 h-16 text-sun-500 opacity-40 hidden lg:block" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Bold Typography & Manifesto */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cream-200 border-2 border-charcoal-900 shadow-editorial-sm font-mono text-xs font-bold text-charcoal-800">
              <Sparkles className="w-3.5 h-3.5 text-coral-500" />
              PEER-TO-PEER SKILL ECONOMY
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-charcoal-900 tracking-tight leading-[1.05]">
              You know something <span className="underline decoration-coral-500 decoration-wavy decoration-3">I need</span>.<br />
              I know something <span className="bg-sun-300 px-1 border-2 border-charcoal-900 inline-block rotate-[-1deg] shadow-editorial-sm">you need</span>.
            </h1>

            <p className="font-sans text-base sm:text-lg text-charcoal-700 max-w-xl leading-relaxed">
              <strong>SkillSwap</strong> turns mutual knowledge into an instant exchange. Swap coding for 3D design, earn verified Skill Credits, and build a digital Skill Passport backed by student consensus.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link to="/register">
                <Button variant="primary" size="lg">
                  Find My Match ⚡
                </Button>
              </Link>
              <Link to="/discover">
                <Button variant="secondary" size="lg">
                  Explore Skills Marketplace
                </Button>
              </Link>
            </div>

            {/* Live Campus Social Proof */}
            <div className="pt-4 flex items-center gap-4 text-xs font-mono text-charcoal-600">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                ].map((src, i) => (
                  <img key={i} src={src} alt="avatar" className="w-8 h-8 rounded-full border-2 border-charcoal-900 object-cover" />
                ))}
              </div>
              <div>
                <span className="font-bold text-charcoal-900">4,800+ Students</span> actively trading skills across IITs, BITS, NID, DTU & SRCC.
              </div>
            </div>
          </div>

          {/* Right Column: Framed Editorial Match Card Component */}
          <div className="lg:col-span-5 relative">
            {/* Geometric card frame matching reference styling */}
            <div className="border-3 border-charcoal-900 bg-charcoal-900 text-cream-50 p-6 shadow-editorial-lg relative">
              <ComicBadge text="94% MATCH" bg="bg-sun-400" textColor="text-charcoal-950" className="absolute -top-3 -right-3 z-10" />

              {/* Circular framed profile image accent */}
              <div className="flex items-center gap-4 pb-4 border-b border-charcoal-700">
                <div className="w-16 h-16 rounded-full border-2 border-coral-500 overflow-hidden bg-cream-300 p-1 flex-shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80"
                    alt="Aarav Sharma"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div>
                  <h3 className="font-display font-black text-xl text-white">Aarav Sharma</h3>
                  <p className="font-mono text-xs text-sun-300">DTU · Software Engineering</p>
                  <p className="font-mono text-[11px] text-cream-300 mt-0.5">★ 4.9 Rating · 15 Exchanges</p>
                </div>
              </div>

              {/* Interactive Match Visual */}
              <div className="py-4 space-y-3">
                <div className="bg-charcoal-800 p-3 border border-charcoal-700 space-y-1">
                  <span className="font-mono text-[10px] uppercase font-bold text-emerald-400">He Teaches:</span>
                  <div className="font-display font-bold text-sm text-white">Blender 3D Modeling · Three.js Shaders</div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="p-1.5 bg-coral-500 border border-charcoal-900 text-white rounded-full">
                    <Repeat className="w-4 h-4" />
                  </div>
                </div>

                <div className="bg-charcoal-800 p-3 border border-charcoal-700 space-y-1">
                  <span className="font-mono text-[10px] uppercase font-bold text-coral-400">He Wants from You:</span>
                  <div className="font-display font-bold text-sm text-white">Python FastAPI · Godot Game Loops</div>
                </div>
              </div>

              {/* Action Button inside Hero Card */}
              <div className="pt-2">
                <Link to="/register">
                  <Button variant="primary" size="md" className="w-full">
                    Accept Mutual Swap →
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-charcoal-900 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-coral-600 bg-coral-50 px-2 py-1 border border-coral-200">
                Simple 5-Step Loop
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900 mt-2">
                How SkillSwap Works
              </h2>
            </div>
            <p className="font-mono text-xs text-charcoal-600 max-w-md">
              No money required. Learn directly from peers who've mastered what you need today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { step: "01", title: "Tell us what you know", desc: "List skills you're confident in with self-ratings & portfolio links." },
              { step: "02", title: "Tell us what you want", desc: "Pick skills you want to learn and your practical goals." },
              { step: "03", title: "AI finds your match", desc: "Our engine maps reciprocal skills and schedule compatibility." },
              { step: "04", title: "Exchange skills", desc: "Hop into live 1-on-1 sessions or study jams on campus." },
              { step: "05", title: "Build your reputation", desc: "Earn verified Skill Credits and immutable passport credentials." }
            ].map((item, idx) => (
              <div key={idx} className="border-2 border-charcoal-900 bg-cream-50 p-5 shadow-editorial relative flex flex-col justify-between group hover:-translate-y-1 transition-all">
                <div className="font-mono font-black text-2xl text-coral-500 mb-2">
                  {item.step}
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-charcoal-900 mb-1.5">{item.title}</h4>
                  <p className="font-sans text-xs text-charcoal-600 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 pt-2 border-t border-charcoal-300 font-mono text-[10px] text-charcoal-500 font-bold">
                  STEP {idx + 1} OF 5
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THREE EXCHANGE MODELS (Editorial Cards) */}
      <section id="exchange-models" className="py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-charcoal-900 bg-cream-200">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-charcoal-800 bg-white px-2.5 py-1 border border-charcoal-900 shadow-editorial-sm inline-block">
              Flexible Economy
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
              Three Ways to Trade Skills
            </h2>
            <p className="font-sans text-sm text-charcoal-700">
              Choose the model that fits your schedule and learning goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Model 1: Skill ↔ Skill */}
            <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial-lg flex flex-col justify-between relative group hover:-translate-y-1 transition-all">
              <div>
                <div className="w-12 h-12 bg-coral-500 border-2 border-charcoal-900 text-white flex items-center justify-center font-display font-black text-xl mb-4 shadow-editorial-sm">
                  ↔
                </div>
                <span className="font-mono text-xs uppercase font-extrabold text-coral-600 block mb-1">Direct Exchange</span>
                <h3 className="font-display font-black text-2xl text-charcoal-900 mb-2">SKILL ↔ SKILL</h3>
                <p className="font-sans text-xs text-charcoal-600 leading-relaxed mb-4">
                  Pure reciprocal learning. You teach 1 hour of Python, your partner teaches 1 hour of Blender 3D. Zero money, 100% mutual value.
                </p>
              </div>
              <div className="p-3 bg-cream-100 border border-charcoal-900 font-mono text-xs text-charcoal-800">
                🎯 Best for: Reciprocal project collabs & study buddies.
              </div>
            </div>

            {/* Model 2: Skill → Credits */}
            <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial-lg flex flex-col justify-between relative group hover:-translate-y-1 transition-all">
              <div>
                <div className="w-12 h-12 bg-sun-400 border-2 border-charcoal-900 text-charcoal-900 flex items-center justify-center font-display font-black text-xl mb-4 shadow-editorial-sm">
                  ⚡
                </div>
                <span className="font-mono text-xs uppercase font-extrabold text-amber-700 block mb-1">Time Banking</span>
                <h3 className="font-display font-black text-2xl text-charcoal-900 mb-2">SKILL → CREDITS</h3>
                <p className="font-sans text-xs text-charcoal-600 leading-relaxed mb-4">
                  Teach anyone to earn Skill Credits (1 hr = 10 Credits). Bank your credits and spend them later with any mentor on the network.
                </p>
              </div>
              <div className="p-3 bg-sun-50 border border-charcoal-900 font-mono text-xs text-charcoal-800">
                💰 Rate: 1 Hour Teaching = 10 Skill Credits
              </div>
            </div>

            {/* Model 3: Skill → Money */}
            <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial-lg flex flex-col justify-between relative group hover:-translate-y-1 transition-all">
              <div>
                <div className="w-12 h-12 bg-charcoal-900 border-2 border-charcoal-900 text-white flex items-center justify-center font-display font-black text-xl mb-4 shadow-editorial-sm">
                  ₹
                </div>
                <span className="font-mono text-xs uppercase font-extrabold text-charcoal-600 block mb-1">Freelance Marketplace</span>
                <h3 className="font-display font-black text-2xl text-charcoal-900 mb-2">SKILL → MONEY</h3>
                <p className="font-sans text-xs text-charcoal-600 leading-relaxed mb-4">
                  Offer student services like portfolio design, video editing, and specialized 3-session bootcamps with built-in student escrow.
                </p>
              </div>
              <div className="p-3 bg-cream-100 border border-charcoal-900 font-mono text-xs text-charcoal-800">
                🛡️ Guaranteed student escrow protection.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AI SEMANTIC MATCHING INTERACTIVE DEMO */}
      <section id="ai-matching" className="py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-charcoal-900 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-coral-600 bg-coral-50 px-2.5 py-1 border border-coral-200">
              Beyond Keyword Search
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
              AI that understands what you're actually trying to build.
            </h2>
            <p className="font-sans text-sm text-charcoal-700 leading-relaxed">
              If you want to learn <strong>"Game Development"</strong>, SkillSwap's semantic engine maps out complementary domains — recommending peers skilled in Godot, Blender 3D, C#, physics loops, and sound design.
            </p>

            {/* Interactive Domain Switcher */}
            <div className="space-y-2 pt-2">
              <label className="font-mono text-xs font-bold uppercase text-charcoal-600">Select a learning goal to test AI clustering:</label>
              <div className="flex flex-wrap gap-2">
                {Object.keys(demoSkillMap).map(key => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedDemoSkill(key)}
                    className={`px-3 py-1.5 font-mono text-xs font-bold border-2 transition-all ${
                      selectedDemoSkill === key
                        ? 'bg-charcoal-900 text-cream-50 border-charcoal-900 shadow-editorial-sm'
                        : 'bg-white text-charcoal-800 border-charcoal-400 hover:bg-cream-100'
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Visual: Semantic Cluster Diagram */}
          <div className="lg:col-span-6">
            <div className="border-3 border-charcoal-900 bg-cream-100 p-6 shadow-editorial-lg space-y-4">
              <div className="border-b-2 border-charcoal-900 pb-3 flex justify-between items-center font-mono text-xs">
                <span className="font-bold text-coral-600">AI KNOWLEDGE GRAPH</span>
                <span className="bg-sun-300 px-2 py-0.5 border border-charcoal-900 font-black">ACTIVE</span>
              </div>

              <div className="p-4 bg-white border-2 border-charcoal-900 text-center">
                <span className="font-mono text-[10px] uppercase font-bold text-charcoal-500">Target Learning Goal:</span>
                <h4 className="font-display font-black text-2xl text-charcoal-900">{selectedDemoSkill}</h4>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs font-bold uppercase text-charcoal-700">AI Recommended Peer Skill Synergy:</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {demoSkillMap[selectedDemoSkill].map((skill, idx) => (
                    <div key={idx} className="p-2 bg-white border border-charcoal-900 font-mono text-xs font-bold text-charcoal-800 flex items-center justify-between shadow-editorial-sm">
                      <span>{skill}</span>
                      <Zap className="w-3 h-3 text-coral-500" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-xs font-mono text-charcoal-600 bg-cream-50 p-2.5 border border-charcoal-300">
                ✨ Matching with 14 active students in your campus network right now.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SKILL PASSPORT SHOWCASE */}
      <section id="skill-passport" className="py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-charcoal-900 bg-cream-100">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-2.5 py-1 border border-emerald-300 inline-block font-bold">
              Verified Student Credentials
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
              The Digital Skill Passport
            </h2>
            <p className="font-sans text-sm text-charcoal-700">
              Stop submitting unverified bullet points on resumes. Your Skill Passport logs verified teaching hours, peer reviews, and assessment levels.
            </p>
          </div>

          {/* Sample Passport Card */}
          <div className="max-w-3xl mx-auto border-3 border-charcoal-900 bg-white shadow-editorial-lg p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center pb-6 border-b-2 border-charcoal-900 gap-4">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
                  alt="Aryan Gour"
                  className="w-16 h-16 border-2 border-charcoal-900 object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-black text-2xl text-charcoal-900">Aryan Gour</h3>
                    <span className="bg-emerald-100 text-emerald-900 border border-emerald-400 text-xs font-mono font-bold px-2 py-0.5">
                      VERIFIED MENTOR
                    </span>
                  </div>
                  <p className="font-mono text-xs text-charcoal-600">IIT Delhi · Computer Science & Design (3rd Year)</p>
                </div>
              </div>
              <div className="text-right font-mono">
                <div className="text-2xl font-black text-coral-600">4.8 / 5.0</div>
                <div className="text-[11px] text-charcoal-500">Peer Consensus Score</div>
              </div>
            </div>

            {/* Skill Matrix */}
            <div className="space-y-3">
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-charcoal-700">
                Verified Skill Matrix & Proficiency:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                {[
                  { name: "React & Next.js", pct: 88, level: "Expert" },
                  { name: "UI/UX & Design Systems", pct: 85, level: "Expert" },
                  { name: "Python & FastAPI", pct: 82, level: "Expert" },
                  { name: "Godot Engine & 2D Physics", pct: 74, level: "Contributor" }
                ].map((s, idx) => (
                  <div key={idx} className="p-3 bg-cream-50 border border-charcoal-900 space-y-1.5">
                    <div className="flex justify-between font-bold text-charcoal-900">
                      <span>{s.name}</span>
                      <span>{s.pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-cream-200 border border-charcoal-900">
                      <div className="h-full bg-coral-500" style={{ width: `${s.pct}%` }} />
                    </div>
                    <div className="text-[10px] text-charcoal-500 font-semibold">{s.level} Level Verified</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Teaching & Learning Stats */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t-2 border-charcoal-900 text-center font-mono">
              <div className="p-3 bg-cream-100 border border-charcoal-900">
                <div className="text-xl font-black text-charcoal-900">38 hrs</div>
                <div className="text-[10px] text-charcoal-600">Teaching Logged</div>
              </div>
              <div className="p-3 bg-cream-100 border border-charcoal-900">
                <div className="text-xl font-black text-charcoal-900">16 hrs</div>
                <div className="text-[10px] text-charcoal-600">Learning Logged</div>
              </div>
              <div className="p-3 bg-cream-100 border border-charcoal-900">
                <div className="text-xl font-black text-charcoal-900">12</div>
                <div className="text-[10px] text-charcoal-600">Completed Swaps</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CAMPUS NETWORK SECTION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-charcoal-900 bg-white">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-charcoal-700 bg-cream-200 px-2.5 py-1 border border-charcoal-900 inline-block">
            Decentralized Student Network
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900 max-w-2xl mx-auto">
            "Your college is full of skills you haven't discovered yet."
          </h2>
          <p className="font-sans text-sm text-charcoal-600 max-w-xl mx-auto">
            From coding and CAD in engineering blocks, to interaction design in arts departments and financial modeling in commerce — SkillSwap bridges departmental silos.
          </p>

          <div className="pt-6 flex flex-wrap justify-center gap-3 font-mono text-xs font-bold">
            {["IIT Delhi", "BITS Pilani", "NID Ahmedabad", "DTU", "SRCC", "IIT Bombay", "St. Xavier's Mumbai", "IIIT Hyderabad", "Ashoka University"].map((col, idx) => (
              <span key={idx} className="px-3 py-1.5 bg-cream-100 border-2 border-charcoal-900 shadow-editorial-sm">
                🎓 {col}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-charcoal-900 text-cream-50 relative overflow-hidden text-center">
        <Starburst className="absolute top-6 left-12 w-24 h-24 text-coral-500 opacity-20" points={16} />
        <Starburst className="absolute bottom-6 right-12 w-28 h-28 text-sun-400 opacity-20" points={12} />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <ComicBadge text="JOIN THE MOVEMENT" bg="bg-coral-500" textColor="text-white" />
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white">
            Turn what you know into what you need.
          </h2>
          <p className="font-sans text-base sm:text-lg text-cream-200 max-w-2xl mx-auto">
            Join thousands of student innovators trading knowledge, earning credits, and creating collaborative projects today.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link to="/register">
              <Button variant="primary" size="lg" className="shadow-editorial-coral">
                Join SkillSwap Free ⚡
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg">
                Log In to Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
