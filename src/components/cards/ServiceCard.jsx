import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { formatCurrencyINR } from '../../utils/formatters';

export const ServiceCard = ({ service }) => {
  const { showToast, triggerConfetti } = useApp();
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderBrief, setOrderBrief] = useState(
    "Hi, I'd like to book this service for my upcoming semester project. Looking forward to connecting!"
  );

  const handleOrder = () => {
    setOrderModalOpen(false);
    triggerConfetti();
    showToast(`Order placed for "${service.title}"! The creator has been notified.`);
  };

  return (
    <>
      <div className="border-2 border-charcoal-900 bg-white shadow-editorial transition-all hover:-translate-y-1 hover:shadow-editorial-lg flex flex-col justify-between overflow-hidden">
        {/* Top bar category & price */}
        <div className="border-b-2 border-charcoal-900 bg-cream-200 px-4 py-2 flex items-center justify-between font-mono text-xs">
          <span className="font-bold uppercase tracking-wider text-charcoal-700 bg-white px-2 py-0.5 border border-charcoal-900">
            {service.category}
          </span>
          <div className="font-display font-black text-base text-coral-600">
            {formatCurrencyINR(service.price)}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div>
            {/* Creator info */}
            <div className="flex items-center gap-3 mb-3">
              <img
                src={service.creatorAvatar}
                alt={service.creatorName}
                className="w-9 h-9 object-cover border border-charcoal-900 shadow-editorial-sm"
              />
              <div>
                <h4 className="font-display font-bold text-xs text-charcoal-900">{service.creatorName}</h4>
                <p className="font-mono text-[10px] text-charcoal-500">{service.creatorCollege}</p>
              </div>
            </div>

            <h3 className="font-display font-bold text-base text-charcoal-900 line-clamp-2 leading-snug mb-2 hover:text-coral-600 transition-colors">
              <Link to={`/services/${service.id}`}>{service.title}</Link>
            </h3>

            <p className="font-sans text-xs text-charcoal-600 line-clamp-2 leading-relaxed mb-3">
              {service.description}
            </p>

            {/* Skill tags */}
            <div className="flex flex-wrap gap-1 mb-3">
              {service.skills.map((s, idx) => (
                <span key={idx} className="font-mono text-[10px] px-1.5 py-0.5 bg-cream-100 border border-charcoal-300 text-charcoal-800">
                  #{s}
                </span>
              ))}
            </div>

            {/* Meta bar */}
            <div className="flex items-center justify-between font-mono text-xs text-charcoal-600 pt-2 border-t border-cream-300">
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span className="font-bold text-charcoal-900">{service.rating}</span>
                <span>({service.reviewsCount})</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-coral-500" />
                <span>{service.deliveryTime}</span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-3 border-t-2 border-charcoal-900">
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => setOrderModalOpen(true)}
            >
              Order Service ({formatCurrencyINR(service.price)}) ⚡
            </Button>
          </div>
        </div>
      </div>

      {/* Quick Order Modal */}
      {orderModalOpen && (
        <Modal
          isOpen={orderModalOpen}
          onClose={() => setOrderModalOpen(false)}
          title="Confirm Student Gig Booking"
          subtitle={`By ${service.creatorName} (${service.creatorCollege})`}
          maxWidth="max-w-md"
        >
          <div className="space-y-4">
            <div className="p-4 bg-cream-100 border-2 border-charcoal-900 space-y-2">
              <h4 className="font-display font-bold text-sm text-charcoal-900">{service.title}</h4>
              <div className="flex justify-between items-center font-mono text-xs text-charcoal-700">
                <span>Delivery: {service.deliveryTime}</span>
                <span className="font-black text-lg text-coral-600">{formatCurrencyINR(service.price)}</span>
              </div>
            </div>

            <div className="p-3 bg-sun-50 border border-sun-300 text-xs font-mono text-charcoal-800">
              🛡️ <strong>SkillSwap Escrow Guarantee</strong>: Funds are held in student escrow until you approve the completed deliverables.
            </div>

            <div>
              <label className="block font-mono text-xs font-bold text-charcoal-800 mb-1">
                Project Instructions / Brief:
              </label>
              <textarea
                rows={3}
                value={orderBrief}
                onChange={(e) => setOrderBrief(e.target.value)}
                placeholder="Describe your requirements, link assets, or mention key deadlines..."
                className="w-full p-2.5 bg-white border-2 border-charcoal-900 text-sm font-sans outline-none focus:bg-cream-50 resize-none"
              />
            </div>

            <div className="pt-2 border-t-2 border-charcoal-900 flex justify-end gap-2">
              <Button variant="secondary" size="md" onClick={() => setOrderModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="md" onClick={handleOrder}>
                Authorize Payment ({formatCurrencyINR(service.price)}) 🎉
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};
