/**
 * User Mongoose Model Schema
 */
export const userSchema = {
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  college: { type: String, required: true },
  department: { type: String, required: true },
  year: { type: String, required: true },
  avatar: { type: String, default: '' },
  bio: { type: String, default: '' },
  location: { type: String, default: 'Campus' },
  role: { type: String, enum: ['student', 'mentor', 'freelancer', 'admin'], default: 'student' },
  credits: { type: Number, default: 248 },
  reputation: { type: Number, default: 4.8 },
  rating: { type: Number, default: 4.9 },
  teachingHours: { type: Number, default: 0 },
  learningHours: { type: Number, default: 0 },
  completedExchanges: { type: Number, default: 0 },
  verificationStatus: { type: String, enum: ['unverified', 'pending', 'verified'], default: 'verified' },
  skillsOffered: [
    {
      name: String,
      level: { type: String, enum: ['Novice', 'Learner', 'Contributor', 'Expert', 'Mentor'] },
      percentage: Number,
      category: String,
      verified: Boolean,
      endorsements: Number
    }
  ],
  skillsWanted: [
    {
      name: String,
      targetLevel: String,
      goal: String,
      category: String
    }
  ],
  availability: [String],
  exchangePreferences: [String],
  createdAt: { type: Date, default: Date.now }
};
