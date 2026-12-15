import React, { useState, useEffect } from 'react';
import { Check, X, RefreshCw, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/StateViews';
import { Starburst } from '../../components/common/GraphicAccents';
import { readStorageJson, writeStorageJson } from '../../utils/storage';

const INITIAL_VERIFICATION_REQUESTS = [
  { id: 'vr-1', name: 'Kabir Verma', college: 'IIT Bombay', skill: 'SolidWorks & CAD', proof: 'Formula Student Chassis CAD Repository', status: 'pending' },
  { id: 'vr-2', name: 'Ananya Iyer', college: 'IIIT Hyderabad', skill: 'LangChain & RAG Agents', proof: 'ArXiv preprint & HuggingFace space link', status: 'pending' }
];

export const AdminDashboardPage = () => {
  const { users, exchanges, showToast, resetDemoState } = useApp();
  const [verificationRequests, setVerificationRequests] = useState(() =>
    readStorageJson('skillswap_admin_requests', INITIAL_VERIFICATION_REQUESTS)
  );

  useEffect(() => {
    writeStorageJson('skillswap_admin_requests', verificationRequests);
  }, [verificationRequests]);

  const handleApprove = (id) => {
    setVerificationRequests(prev => prev.filter(r => r.id !== id));
    showToast("Skill verification approved and badge issued to student passport!");
  };

  const handleReject = (id) => {
    setVerificationRequests(prev => prev.filter(r => r.id !== id));
    showToast("Verification request rejected.", "info");
  };

  const handleResetAll = () => {
    resetDemoState();
    setVerificationRequests(INITIAL_VERIFICATION_REQUESTS);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 select-none">
      <div className="border-3 border-charcoal-900 bg-charcoal-900 text-cream-50 p-6 sm:p-8 shadow-editorial-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <Starburst className="absolute top-4 right-8 w-24 h-24 text-coral-500 opacity-20 pointer-events-none" points={14} />

        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase font-extrabold bg-coral-500 text-white px-2 py-0.5 border border-charcoal-900">
              PLATFORM ROOT ADMIN
            </span>
            <span className="font-mono text-xs text-cream-300">
              {users.length} Peers · {exchanges.length} Active Records
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl text-white">
            Platform Operations & Moderation
          </h1>

          <p className="font-sans text-sm text-cream-200 max-w-xl">
            Review peer skill verification submissions, oversee campus exchange velocity, and manage network nodes.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="secondary" size="md" onClick={handleResetAll} icon={RefreshCw}>
            Reset Demo DB
          </Button>
        </div>
      </div>

      {/* Verification Queue */}
      <div className="border-3 border-charcoal-900 bg-white p-6 shadow-editorial space-y-4">
        <div className="flex justify-between items-center border-b-2 border-charcoal-900 pb-3">
          <div>
            <h3 className="font-display font-black text-xl text-charcoal-900">Pending Skill Passport Verifications</h3>
            <p className="font-mono text-xs text-charcoal-500">Student submissions requiring credential validation</p>
          </div>
          <span className="font-mono text-xs bg-sun-300 text-charcoal-900 px-2 py-0.5 border border-charcoal-900 font-bold">
            {verificationRequests.length} PENDING
          </span>
        </div>

        {verificationRequests.length === 0 ? (
          <EmptyState
            icon={ShieldCheck}
            title="All verification requests processed."
            description="Every pending Skill Passport submission has been reviewed."
            actionLabel="Restore Sample Queue"
            onAction={() => setVerificationRequests(INITIAL_VERIFICATION_REQUESTS)}
          />
        ) : (
          <div className="space-y-3 font-mono text-xs">
            {verificationRequests.map((req) => (
              <div key={req.id} className="p-4 bg-cream-50 border-2 border-charcoal-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-charcoal-900">{req.name}</span>
                    <span className="text-charcoal-500">({req.college})</span>
                    <span className="bg-coral-100 text-coral-800 font-bold px-1.5 py-0.2 border border-coral-300 text-[10px]">
                      {req.skill}
                    </span>
                  </div>
                  <p className="text-charcoal-600 font-sans text-xs">Proof: {req.proof}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="primary" size="sm" onClick={() => handleApprove(req.id)} icon={Check}>
                    Approve Badge
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => handleReject(req.id)} icon={X}>
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
