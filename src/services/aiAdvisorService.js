/**
 * SkillSwap AI Advisor service abstraction.
 * Generates contextual skill roadmap, match, and passport advice for the active user.
 */

export const AI_ADVISOR_PROMPTS = [
  'Who can teach me Blender & 3D art?',
  'What should I learn to become a creative frontend dev?',
  'How can I boost my Skill Passport reputation?',
  'Find people who can help me build a game.'
];

/**
 * Generates an advisor reply grounded in the active user's profile and campus peers.
 */
export function generateAIAdvisorReply(query, currentUser, users = []) {
  const q = (query || '').toLowerCase().trim();
  const userName = currentUser?.name || 'there';
  const userCollege = currentUser?.college || 'Campus';
  const reputation = currentUser?.reputation ?? 4.8;
  const teachingHours = currentUser?.teachingHours ?? 0;
  const targetLearn = currentUser?.skillsWanted?.map((s) => s.name).slice(0, 2).join(' & ') || 'Blender & Three.js';

  if (q.includes('blender') || q.includes('3d')) {
    const blenderMentor = users.find((u) =>
      u.skillsOffered?.some((s) => s.name.toLowerCase().includes('blender'))
    );
    const cadMentor = users.find((u) =>
      u.skillsOffered?.some((s) => s.name.toLowerCase().includes('cad') || s.name.toLowerCase().includes('3d'))
    );

    const primary = blenderMentor ? `${blenderMentor.name} (${blenderMentor.college})` : 'Aarav Sharma (DTU)';
    const secondary = cadMentor ? `${cadMentor.name} (${cadMentor.college})` : 'Kabir Verma (IIT Bombay)';

    return `Found **2 top campus peers** for Blender 3D:\n\n1. **${primary}** — 92% Match. Expert in Blender geometry nodes & Three.js. You can teach **Python & FastAPI** in return!\n2. **${secondary}** — SolidWorks & 3D Prototyping expert.\n\n*Pro-tip: Propose a 60-minute swap directly from your AI Matches tab.*`;
  }

  if (q.includes('frontend') || q.includes('roadmap')) {
    return `### Recommended 2026 Creative Frontend Roadmap:\n1. **Master React 19 & Next.js Server Actions** (Build interactive components)\n2. **WebGL Shaders & Three.js** — Learn from Aarav Sharma\n3. **Figma Token Architectures** — Learn from Riya Sen (NID)\n4. **Motion Orchestration** — Practice Framer Motion layout animations.`;
  }

  if (q.includes('passport') || q.includes('reputation')) {
    return `Your current Skill Passport score is **${reputation}/5.0** with **${teachingHours} teaching hours** logged. Here are 3 steps to reach **Mentor Level 5**:\n\n- Complete **2 more verified exchanges** in your core skills.\n- Host a 30-min Community Workshop in the **Web & Creative Dev Circle** (+30 Credits).\n- Submit a GitHub project repository for peer validation.`;
  }

  if (q.includes('game')) {
    return `Awesome! For game development, you can collaborate with:\n\n- **Dev Patel (St. Xavier's)** — Video & DaVinci storytelling for cinematics\n- **Aarav Sharma (DTU)** — Low-poly 3D models in Blender\n- **Rohan Gupta (Ashoka)** — Custom sound design & dynamic music in Ableton`;
  }

  return `Based on your profile (**${userName}**, ${userCollege}) and your goal to master **${targetLearn}**, I recommend proposing a swap on your **AI Matches** page. You can also earn +10 credits by accepting pending requests in your exchanges dashboard!`;
}
