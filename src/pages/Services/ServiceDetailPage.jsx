import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, ShieldCheck, CheckCircle2, ShoppingBag, Sparkles, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';
import { formatCurrencyINR } from '../../utils/formatters';

export const ServiceDetailPage = () => {
  const { id } = useParams();
  const { services, showToast, triggerConfetti } = useApp();
  const [orderModalOpen, setOrderModalOpen] = useState(false);

  const service = services.find(s => s.id === id) || services[0];

  const handleConfirmOrder = () => {
    setOrderModalOpen(false);
    triggerConfetti();
    showToast(`Order placed for "${service.title}"! Funds placed into student escrow.`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 select-none">
      <Link to="/services" className="font-mono text-xs font-bold text-charcoal-700 hover:text-charcoal-900 inline-flex items-center gap-1.5">
        <ArrowLeft className="w-4 h-4" /> Back to Services Marketplace
      </Link>

      <div className="border-3 border-charcoal-900 bg-white p-6 sm:p-8 shadow-editorial-lg space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b-2 border-charcoal-900">
          <div className="flex items-center gap-4">
            <img
              src={service.creatorAvatar}
              alt={service.creatorName}
              className="w-16 h-16 object-cover border-2 border-charcoal-900 shadow-editorial-sm"
            />
            <div>
              <span className="font-mono text-[10px] uppercase font-bold bg-coral-50 text-coral-700 px-2 py-0.5 border border-coral-200">
                {service.category}
              </span>
              <h1 className="font-display font-black text-2xl text-charcoal-900 mt-1">{service.title}</h1>
              <p className="font-mono text-xs text-charcoal-600">By {service.creatorName} · {service.creatorCollege}</p>
            </div>
          </div>

          <div className="text-right font-mono">
            <div className="text-3xl font-black text-coral-600">{formatCurrencyINR(service.price)}</div>
            <div className="text-xs text-charcoal-500">Delivery: {service.deliveryTime}</div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display font-black text-lg text-charcoal-900">About This Gig</h3>
          <p className="font-sans text-sm text-charcoal-700 leading-relaxed">
            {service.description}
          </p>

          <div className="p-4 bg-cream-100 border-2 border-charcoal-900 space-y-2 font-mono text-xs">
            <div className="font-bold text-charcoal-900">Deliverables Included:</div>
            <ul className="space-y-1 text-charcoal-700 list-disc list-inside font-sans text-xs">
              <li>High-resolution assets & source design/code files</li>
              <li>1-on-1 walkthrough session via Google Meet / SkillSwap room</li>
              <li>2 rounds of revision within 48 hours</li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t-2 border-charcoal-900 flex justify-between items-center">
          <div className="flex items-center gap-2 font-mono text-xs text-charcoal-700">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span className="font-bold">{service.rating} / 5.0</span>
            <span>({service.reviewsCount} peer reviews)</span>
          </div>

          <Button variant="primary" size="lg" onClick={() => setOrderModalOpen(true)}>
            Order Service ({formatCurrencyINR(service.price)}) ⚡
          </Button>
        </div>
      </div>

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

            <div className="pt-2 border-t-2 border-charcoal-900 flex justify-end gap-2">
              <Button variant="secondary" size="md" onClick={() => setOrderModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="md" onClick={handleConfirmOrder}>
                Authorize Payment ({formatCurrencyINR(service.price)}) 🎉
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
