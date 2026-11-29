import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="max-w-md mx-auto py-24 px-4 text-center space-y-6">
      <div className="w-20 h-20 rounded-3xl bg-sand/40 text-forest mx-auto flex items-center justify-center">
        <Compass className="w-10 h-10 text-forest animate-spin-slow" />
      </div>
      <div className="space-y-2">
        <h1 className="text-4xl font-display font-black text-forest">404</h1>
        <h2 className="text-xl font-bold font-display text-charcoal">
          Page Not Found
        </h2>
        <p className="text-charcoal/70 text-sm leading-relaxed">
          The redistribution route or page you are looking for does not exist on MealBridge.
        </p>
      </div>
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-forest hover:bg-forest-light text-white font-semibold text-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4 text-sage" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
};
