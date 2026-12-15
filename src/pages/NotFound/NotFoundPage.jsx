import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Starburst, ComicBadge } from '../../components/common/GraphicAccents';

export const NotFoundPage = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 select-none">
      <div className="border-3 border-charcoal-900 bg-white p-8 sm:p-12 shadow-editorial-lg text-center space-y-5 relative overflow-hidden">
        <Starburst className="absolute -top-6 -right-6 w-24 h-24 text-coral-500 opacity-20 pointer-events-none" points={14} />

        <div className="flex justify-center">
          <ComicBadge text="404 · PAGE NOT FOUND" bg="bg-sun-400" />
        </div>

        <h1 className="font-display font-black text-3xl sm:text-4xl text-charcoal-900">
          This campus page doesn&apos;t exist.
        </h1>

        <p className="font-sans text-sm text-charcoal-700 max-w-md mx-auto">
          The link you followed may be broken or moved. Jump back to your dashboard or explore active peer skills.
        </p>

        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <Link to="/dashboard">
            <Button variant="primary" size="md" icon={ArrowLeft}>
              Back to Dashboard
            </Button>
          </Link>
          <Link to="/discover">
            <Button variant="secondary" size="md" icon={Compass}>
              Explore Marketplace
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
