import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRightLeft, Clock, Calendar, Video, CheckCircle, MessageSquare, Award } from 'lucide-react';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { CompleteExchangeModal } from '../exchange/CompleteExchangeModal';

export const ExchangeCard = ({ exchange }) => {
  const { acceptExchange } = useApp();
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const navigate = useNavigate();

  const statusConfig = {
    'In Progress': { bg: 'bg-emerald-500 text-white', label: 'IN PROGRESS', border: 'border-emerald-600' },
    'Scheduled': { bg: 'bg-sun-400 text-charcoal-900', label: 'SCHEDULED', border: 'border-charcoal-900' },
    'Requested': { bg: 'bg-coral-500 text-white', label: 'PROPOSAL PENDING', border: 'border-charcoal-900' },
    'Completed': { bg: 'bg-charcoal-900 text-cream-50', label: 'COMPLETED & REVIEWED', border: 'border-charcoal-900' }
  }[exchange.status] || { bg: 'bg-cream-300 text-charcoal-800', label: exchange.status, border: 'border-charcoal-400' };

  return (
    <>
      <div className="border-2 border-charcoal-900 bg-white shadow-editorial transition-all hover:shadow-editorial-lg overflow-hidden flex flex-col justify-between">
        {/* Top Header */}
        <div className="border-b-2 border-charcoal-900 bg-cream-200 px-4 py-2.5 flex items-center justify-between font-mono text-xs">
          <span className={`font-black px-2 py-0.5 border ${statusConfig.bg} ${statusConfig.border} shadow-editorial-sm`}>
            {statusConfig.label}
          </span>
          <span className="font-bold text-charcoal-600">
            {exchange.type} · {exchange.duration}
          </span>
        </div>

        {/* Card Body */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div>
            {/* Partner Info */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-cream-300">
              <div className="flex items-center gap-3">
                <img
                  src={exchange.partnerAvatar}
                  alt={exchange.partnerName}
                  className="w-10 h-10 object-cover border border-charcoal-900 shadow-editorial-sm"
                />
                <div>
                  <h4 className="font-display font-bold text-sm text-charcoal-900">{exchange.partnerName}</h4>
                  <p className="font-mono text-xs text-charcoal-600">{exchange.partnerCollege}</p>
                </div>
              </div>

              <Link
                to={`/messages`}
                aria-label={`Chat with ${exchange.partnerName}`}
                className="p-2 border border-charcoal-900 bg-cream-100 hover:bg-cream-300 transition-colors shadow-editorial-sm"
                title="Chat with partner"
              >
                <MessageSquare className="w-4 h-4 text-charcoal-900" />
              </Link>
            </div>

            {/* Swap Details */}
            <div className="my-3.5 p-3 bg-cream-100 border border-charcoal-900 space-y-2">
              <div className="flex items-start gap-2">
                <span className="font-mono text-[10px] font-bold uppercase bg-coral-500 text-white px-1.5 py-0.2">
                  You Teach:
                </span>
                <span className="font-display font-bold text-xs text-charcoal-900">{exchange.skillOffered}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-mono text-[10px] font-bold uppercase bg-emerald-600 text-white px-1.5 py-0.2">
                  You Learn:
                </span>
                <span className="font-display font-bold text-xs text-charcoal-900">{exchange.skillWanted}</span>
              </div>
            </div>

            {/* Schedule Slot Info */}
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px] text-charcoal-700 bg-white p-2 border border-charcoal-300">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-coral-500 flex-shrink-0" />
                <span className="truncate">{exchange.scheduledDate}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 text-sun-500 flex-shrink-0" />
                <span className="truncate">{exchange.mode}</span>
              </div>
            </div>

            {exchange.notes && (
              <p className="font-sans text-xs text-charcoal-600 italic mt-2.5 line-clamp-1">
                "{exchange.notes}"
              </p>
            )}

            {exchange.ratingGiven && (
              <div className="mt-2.5 p-2 bg-emerald-50 border border-emerald-300 font-mono text-xs text-emerald-900 flex items-center justify-between">
                <span>Mutual Rating: ★ {exchange.ratingGiven}.0</span>
                <span className="font-bold">+10 CR Released</span>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-3 border-t-2 border-charcoal-900 flex items-center justify-between gap-2">
            <Link to={`/exchange/${exchange.id}`} className="flex-1">
              <Button variant="secondary" size="sm" className="w-full">
                Session Room
              </Button>
            </Link>

            {exchange.status === 'Requested' ? (
              <Button
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={() => acceptExchange(exchange.id)}
              >
                Accept Swap ⚡
              </Button>
            ) : exchange.status === 'Completed' ? (
              <Button
                variant="navy"
                size="sm"
                className="flex-1"
                onClick={() => navigate(`/exchange/${exchange.id}`)}
              >
                View Summary
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={() => setCompleteModalOpen(true)}
              >
                Complete & Review 🎉
              </Button>
            )}
          </div>
        </div>
      </div>

      {completeModalOpen && (
        <CompleteExchangeModal
          isOpen={completeModalOpen}
          onClose={() => setCompleteModalOpen(false)}
          exchange={exchange}
        />
      )}
    </>
  );
};
