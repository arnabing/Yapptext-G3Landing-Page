import React from 'react';

const HeroAnimation: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[200px]">
      {/* Animation Container */}
      <div className="relative flex items-center gap-8">
        
        {/* Left: Audio Source (The Wave) */}
        <div className="flex items-center justify-center gap-1 h-20 w-24">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="wave-bar w-3 bg-gradient-to-t from-rose-500 to-orange-400"
              style={{
                height: '40%',
                animationDelay: `${i * 0.1}s`,
                animationDuration: '0.8s'
              }}
            />
          ))}
        </div>

        {/* Middle: Transformation Arrow */}
        <div className="hidden md:flex flex-col items-center gap-1 opacity-30">
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
            <div className="w-2 h-2 rounded-full bg-gray-400"></div>
        </div>

        {/* Right: Text Output */}
        <div className="w-48 h-24 bg-white rounded-xl shadow-lg border border-gray-100 p-4 flex flex-col gap-2 relative overflow-hidden">
             {/* Document Lines Animation */}
             <div className="w-3/4 h-2 bg-gray-200 rounded animate-pulse" style={{ animationDelay: '0.2s' }}></div>
             <div className="w-full h-2 bg-gray-200 rounded animate-pulse" style={{ animationDelay: '0.4s' }}></div>
             <div className="w-5/6 h-2 bg-gray-200 rounded animate-pulse" style={{ animationDelay: '0.6s' }}></div>
             
             {/* Floating Badge */}
             <div className="absolute bottom-2 right-2">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
             </div>
        </div>
      </div>
      
      {/* Tagline */}
      <div className="mt-6 text-center">
        <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">Live Processing</p>
      </div>
    </div>
  );
};

export default HeroAnimation;