import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { RatingStars } from '../common/FeedbackComponents';
import { useApp } from '../../context/AppContext';
import { Award, Coins, CheckCircle, Sparkles } from 'lucide-react';

export const CompleteExchangeModal = ({
  isOpen,
  onClose,
  exchange
}) => {
  const { completeExchange } = useApp();
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState(
    "Excellent session! Very clear explanations and hands-on guidance. Learned a ton in just an hour."
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    completeExchange(exchange.id, rating, review);
    onClose();
  };

  if (!exchange) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Complete Exchange & Leave Review"
      subtitle={`Session with ${exchange.partnerName} (${exchange.partnerCollege})`}
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Reward highlight */}
        <div className="p-4 bg-emerald-50 border-2 border-charcoal-900 shadow-editorial-sm text-center">
          <div className="inline-flex p-2 bg-emerald-100 rounded-full border border-emerald-300 text-emerald-800 mb-2">
            <Coins className="w-6 h-6 text-emerald-600 animate-bounce-short" />
          </div>
          <h4 className="font-display font-black text-base text-emerald-950">+10 Skill Credits Released</h4>
          <p className="font-mono text-xs text-emerald-800 mt-1">
            Completing this session verifies teaching hours and boosts mutual Skill Passport reputation.
          </p>
        </div>

        {/* Rating selection */}
        <div className="text-center py-2 bg-cream-100 border border-charcoal-900">
          <label className="block font-mono text-xs uppercase font-bold text-charcoal-700 mb-2">
            Rate your peer experience:
          </label>
          <div className="flex justify-center">
            <RatingStars rating={rating} size="lg" interactive={true} onRate={setRating} />
          </div>
          <p className="font-mono text-xs text-charcoal-600 mt-1.5 font-bold">
            {rating === 5 ? "🌟 Exceptional & Highly Recommended" : rating === 4 ? "👍 Great & Insightful" : "Satisfactory Session"}
          </p>
        </div>

        {/* Written Review */}
        <div>
          <label className="block font-mono text-xs uppercase font-bold text-charcoal-800 mb-1">
            Peer Endorsement & Feedback:
          </label>
          <textarea
            rows={3}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Share feedback on communication, depth of knowledge, and project outcomes..."
            className="w-full px-3 py-2 bg-white border-2 border-charcoal-900 font-sans text-sm outline-none focus:bg-cream-50 resize-none"
          />
        </div>

        {/* Submit Action */}
        <div className="pt-2 border-t-2 border-charcoal-900 flex items-center justify-end gap-3">
          <Button variant="secondary" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md">
            Submit & Claim Credits 🎉
          </Button>
        </div>
      </form>
    </Modal>
  );
};
