/**
 * Exchange Mongoose Model Schema
 */
export const exchangeSchema = {
  requesterId: { type: String, required: true },
  recipientId: { type: String, required: true },
  skillOffered: { type: String, required: true },
  skillWanted: { type: String, required: true },
  type: { type: String, enum: ['Skill-for-Skill', 'Skill Credits', 'Paid'], default: 'Skill-for-Skill' },
  status: { type: String, enum: ['Requested', 'Accepted', 'Scheduled', 'In Progress', 'Completed', 'Reviewed', 'Cancelled'], default: 'Requested' },
  duration: { type: String, default: '60 mins' },
  mode: { type: String, enum: ['Online', 'Offline Campus'], default: 'Online' },
  scheduledDate: { type: String },
  creditsAmount: { type: Number, default: 10 },
  ratingGiven: { type: Number },
  review: { type: String },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
};
