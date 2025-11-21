import React, { useState, useEffect } from 'react';
import { Command, Moon, Sun } from 'lucide-react';
import DemoWidget from './components/DemoWidget';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Handle Theme Toggle
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={`min-h-screen w-full transition-colors duration-500 ${isDarkMode ? 'bg-[#050505] text-white' : 'bg-white text-slate-900'}`}>
      
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-6 md:px-12 border-b border-transparent transition-all duration-300">
        <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-lg ${isDarkMode ? 'bg-white text-black' : 'bg-black text-white'}`}>
                <Command size={16} strokeWidth={3} />
            </div>
            <span className="text-lg font-bold tracking-tight">YappText</span>
        </div>
        <div className="ml-auto flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-slate-100 text-slate-600'}`}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className={`px-5 py-2 text-sm font-bold rounded-full transition-transform active:scale-95 ${
              isDarkMode ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-slate-800'
            }`}>
                Get Started
            </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-12 px-6 relative z-10 flex flex-col items-center justify-start min-h-screen max-w-5xl mx-auto">
        
        {/* Typography Section */}
        <div className="text-center mb-10 animate-fade-in">
            <h1 className={`text-5xl md:text-7xl font-bold tracking-tighter mb-4 leading-[1.1] ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Your voice, <br className="md:hidden" />
                <span className="text-brand-500">perfectly typed.</span>
            </h1>
            <p className={`text-lg md:text-xl font-normal max-w-2xl mx-auto ${isDarkMode ? 'text-gray-400' : 'text-slate-500'}`}>
                Enterprise-grade AI transcription. 99% accuracy. No setup.
            </p>
        </div>

        {/* Interactive Widget */}
        <div className="w-full max-w-4xl h-[600px] relative perspective-1000">
             <DemoWidget isDarkMode={isDarkMode} />
        </div>

      </main>
    </div>
  );
}

export default App;