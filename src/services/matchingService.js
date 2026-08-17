/**
 * SkillSwap AI Semantic Matching Engine
 * 
 * Computes multi-factor compatibility scores between peers:
 * - Skill Compatibility (40%)
 * - Learning Goal Compatibility (20%)
 * - Availability Overlap (15%)
 * - Experience Delta (10%)
 * - Location / Campus proximity (10%)
 * - Reputation & Trust (5%)
 */

// Semantic Skill Clustering Knowledge Graph
export const SKILL_SEMANTIC_CLUSTERS = {
  "Game Development": ["Godot Engine", "Unity", "Unreal Engine", "Blender", "C#", "Animation", "Game Design", "3D Modelling", "3D Printing & Prototyping"],
  "Web Development": ["React", "Three.js", "WebGL / GLSL", "Framer Motion", "TailwindCSS", "Node.js", "JavaScript", "HTML/CSS"],
  "UI/UX Design": ["UI/UX", "Figma Design Systems", "User Research", "Wireframing", "Photoshop Retouching", "Design Systems"],
  "AI & Data Science": ["Python", "Machine Learning", "Prompt Engineering & LLMs", "SQL", "Pandas", "PyTorch", "NLP"],
  "Media & Filmmaking": ["Video Editing", "DaVinci Resolve", "Cinematography", "Adobe Lightroom", "Photography & Lighting", "Audio Mastering"],
  "Music & Audio": ["Acoustic & Electric Guitar", "Music Production (Ableton)", "Audio Mastering", "Sound Design"],
  "Business & Finance": ["Financial Modeling", "Advanced Excel", "Startup Valuation", "Case Interview Prep"],
  "Leadership & Career": ["Public Speaking", "Case Interview Prep", "Storytelling & Pitching", "Content Marketing"],
  "Engineering & CAD": ["CAD & SolidWorks", "3D Printing & Prototyping", "Ansys FEA Simulation"]
};

/**
 * Checks semantic overlap between two skill names
 */
export function areSkillsSemanticallyRelated(skillA, skillB) {
  if (!skillA || !skillB) return false;
  const a = skillA.toLowerCase();
  const b = skillB.toLowerCase();
  if (a === b || a.includes(b) || b.includes(a)) return true;

  for (const cluster of Object.values(SKILL_SEMANTIC_CLUSTERS)) {
    const clusterLower = cluster.map(s => s.toLowerCase());
    const matchesA = clusterLower.some(s => s.includes(a) || a.includes(s));
    const matchesB = clusterLower.some(s => s.includes(b) || b.includes(s));
    if (matchesA && matchesB) return true;
  }
  return false;
}

/**
 * Calculates complete multi-factor match score between currentUser and targetUser
 */
export function calculateMatchScore(currentUser, targetUser) {
  if (!currentUser || !targetUser || currentUser.id === targetUser.id) {
    return { totalScore: 0, skillCompatibility: 0, goalCompatibility: 0, availability: 0, experience: 0, location: 0, reputation: 0, reciprocalMatch: false, directSkillsWeCanLearn: [], directSkillsWeCanTeach: [] };
  }

  // 1. Skill Compatibility (40% max)
  // Check if targetUser offers what currentUser wants
  const skillsWeWant = currentUser.skillsWanted || [];
  const skillsTheyOffer = targetUser.skillsOffered || [];
  const skillsWeOffer = currentUser.skillsOffered || [];
  const skillsTheyWant = targetUser.skillsWanted || [];

  const directSkillsWeCanLearn = [];
  const directSkillsWeCanTeach = [];

  // Check what they teach that we want
  skillsWeWant.forEach(wanted => {
    const matchingOffer = skillsTheyOffer.find(offer => 
      areSkillsSemanticallyRelated(wanted.name, offer.name)
    );
    if (matchingOffer) {
      directSkillsWeCanLearn.push({
        wantedSkill: wanted.name,
        offeredSkill: matchingOffer.name,
        teacherProficiency: matchingOffer.percentage
      });
    }
  });

  // Check what we teach that they want
  skillsTheyWant.forEach(wanted => {
    const matchingOffer = skillsWeOffer.find(offer => 
      areSkillsSemanticallyRelated(wanted.name, offer.name)
    );
    if (matchingOffer) {
      directSkillsWeCanTeach.push({
        wantedSkill: wanted.name,
        offeredSkill: matchingOffer.name,
        ourProficiency: matchingOffer.percentage
      });
    }
  });

  const twoWaySwap = directSkillsWeCanLearn.length > 0 && directSkillsWeCanTeach.length > 0;
  
  let skillCompatScore = 0;
  if (twoWaySwap) {
    skillCompatScore = 38 + Math.min(directSkillsWeCanLearn.length + directSkillsWeCanTeach.length, 2);
  } else if (directSkillsWeCanLearn.length > 0 || directSkillsWeCanTeach.length > 0) {
    skillCompatScore = 24 + Math.min(directSkillsWeCanLearn.length + directSkillsWeCanTeach.length, 6);
  } else {
    // Cross-category synergy baseline
    skillCompatScore = 12;
  }
  skillCompatScore = Math.min(40, skillCompatScore);

  // 2. Learning Goal Compatibility (20% max)
  let goalCompatScore = 14;
  if (twoWaySwap) goalCompatScore += 5;
  if (directSkillsWeCanLearn.length > 0) goalCompatScore += 1;
  goalCompatScore = Math.min(20, goalCompatScore);

  // 3. Availability Overlap (15% max)
  const ourAvail = currentUser.availability || [];
  const theirAvail = targetUser.availability || [];
  let availabilityScore = 12;
  const hasWeekendOverlap = ourAvail.some(a => a.toLowerCase().includes("weekend") || a.toLowerCase().includes("saturday") || a.toLowerCase().includes("sunday")) &&
                            theirAvail.some(a => a.toLowerCase().includes("weekend") || a.toLowerCase().includes("saturday") || a.toLowerCase().includes("sunday"));
  if (hasWeekendOverlap) availabilityScore += 3;
  availabilityScore = Math.min(15, availabilityScore);

  // 4. Experience & Proficiency Delta (10% max)
  let experienceScore = 8;
  const highTeacher = skillsTheyOffer.some(s => s.percentage >= 85);
  if (highTeacher) experienceScore += 2;
  experienceScore = Math.min(10, experienceScore);

  // 5. Campus / Location Proximity (10% max)
  let locationScore = 7;
  if (currentUser.college && targetUser.college && currentUser.college.toLowerCase() === targetUser.college.toLowerCase()) {
    locationScore = 10;
  } else if (currentUser.location && targetUser.location && currentUser.location.includes("Delhi") && targetUser.location.includes("Delhi")) {
    locationScore = 9;
  } else {
    locationScore = 8; // Online friendly
  }
  locationScore = Math.min(10, locationScore);

  // 6. Reputation & Verified Status (5% max)
  let reputationScore = 3;
  if ((targetUser.rating || 0) >= 4.8) reputationScore += 1;
  if (targetUser.verificationStatus === "verified") reputationScore += 1;
  reputationScore = Math.min(5, reputationScore);

  const totalScore = skillCompatScore + goalCompatScore + availabilityScore + experienceScore + locationScore + reputationScore;

  return {
    totalScore: Math.min(99, Math.max(45, totalScore)),
    breakdown: {
      skillCompatibility: skillCompatScore,
      goalCompatibility: goalCompatScore,
      availability: availabilityScore,
      experience: experienceScore,
      location: locationScore,
      reputation: reputationScore
    },
    reciprocalMatch: twoWaySwap,
    directSkillsWeCanLearn,
    directSkillsWeCanTeach,
    reasonSummary: twoWaySwap
      ? `Perfect two-way match: You teach ${directSkillsWeCanTeach.map(s => s.offeredSkill).join(", ")} and they teach ${directSkillsWeCanLearn.map(s => s.offeredSkill).join(", ")}.`
      : directSkillsWeCanLearn.length > 0
      ? `One-way match: ${targetUser.name} teaches ${directSkillsWeCanLearn.map(s => s.offeredSkill).join(", ")} which you want to learn.`
      : `High synergistic domain match across ${targetUser.department}.`
  };
}

/**
 * Ranks all available users by AI match score against the current user
 */
export function getRankedMatches(currentUser, allUsers) {
  if (!currentUser || !allUsers) return [];

  return allUsers
    .filter(u => u.id !== currentUser.id)
    .map(user => {
      const matchData = calculateMatchScore(currentUser, user);
      return {
        user,
        ...matchData
      };
    })
    .sort((a, b) => b.totalScore - a.totalScore);
}
