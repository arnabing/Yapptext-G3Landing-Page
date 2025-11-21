import React, { useState, useRef, useEffect } from 'react';
import { 
  Mic, 
  Upload, 
  ArrowUp,
  FileAudio,
  X,
  Play,
  CheckCircle2,
  Loader2,
  Copy
} from 'lucide-react';
import { useAudioRecorder } from '../hooks/useAudioRecorder';
import { transcribeAudio } from '../services/gemini';
import { TranscriptResult } from '../types';
import { cn, formatTime } from '../utils';
import Visualizer from './Visualizer';

interface DemoWidgetProps {
  isDarkMode: boolean;
}

// Mock Samples
const SAMPLES = [
  { id: 'ted', label: 'TED Talk (2m)', type: 'Lecture' },
  { id: 'meeting', label: 'Q3 Strategy Sync', type: 'Meeting' },
  { id: 'call', label: 'Customer Support', type: 'Call' },
];

const SAMPLE_RESULTS: Record<string, TranscriptResult> = {
    ted: {
        transcript: "To understand the future, we must first look at how we communicate. Language is not just a tool; it is the very fabric of our reality. In this talk, we will explore how AI is reshaping that fabric, knitting together new possibilities for connection that were previously unimaginable...",
        summary: "The speaker discusses the transformative role of AI in communication, arguing that language shapes reality. They explore future possibilities for connection driven by technological advancements.",
        actionItems: ["Explore AI communication tools", "Research language evolution"]
    },
    meeting: {
        transcript: "Okay everyone, let's get started. The main goal for today is to finalize the Q3 roadmap. Sarah, can you give us an update on the mobile app redesign? Yes, so we're about 80% done with the high-fidelity mocks...",
        summary: "Team sync to finalize Q3 roadmap. Sarah reported 80% completion on mobile redesign mocks. The team needs to align on release dates.",
        actionItems: ["Sarah to finish mocks by Friday", "Team to review Q3 roadmap"]
    },
    call: {
        transcript: "Thank you for calling Acme Support. My name is David, how can I help you today? Hi David, I'm having trouble accessing my account. It keeps saying invalid password even though I just reset it...",
        summary: "Customer reporting login issues after password reset. Agent David investigating account status.",
        actionItems: ["Reset user password manually", "Check system logs for auth errors"]
    }
};

const DemoWidget: React.FC<DemoWidgetProps> = ({ isDarkMode }) => {
  const { isRecording, recordingTime, mediaBlob, startRecording, stopRecording, resetRecording } = useAudioRecorder();
  const [hasResult, setHasResult] = useState(false);
  const [result, setResult] = useState<TranscriptResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle File Selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = async (file: File) => {
    setIsLoading(true);
    setFileName(file.name);
    
    // Simulate network delay for effect
    setTimeout(async () => {
      try {
        const res = await transcribeAudio(file);
        setResult(res);
        setHasResult(true);
      } catch (e) {
        // Fallback to mock if API key missing in demo
        setResult(SAMPLE_RESULTS['meeting']);
        setHasResult(true);
      } finally {
        setIsLoading(false);
      }
    }, 2000);
  };

  const loadSample = (id: string) => {
    setIsLoading(true);
    setFileName(SAMPLES.find(s => s.id === id)?.label || "Sample.mp3");
    
    setTimeout(() => {
        setResult(SAMPLE_RESULTS[id]);
        setHasResult(true);
        setIsLoading(false);
    }, 1500);
  };

  const reset = () => {
    setHasResult(false);
    setResult(null);
    setFileName(null);
    resetRecording();
  };

  return (
    <div className={cn(
        "w-full h-full rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 border flex flex-col relative",
        isDarkMode ? "bg-[#0A0A0A] border-white/10" : "bg-white border-slate-200"
    )}>
      
      {/* --- IDLE STATE: The Dotted Aura Surface --- */}
      {!hasResult && !isLoading && (
        <div className="flex-1 flex flex-col items-center justify-center relative group">
            
            {/* Animated Aura Background */}
            <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-1000">
                 <div className="absolute inset-0 dot-mask z-10 bg-white dark:bg-[#0A0A0A]"></div> 
                 {/* The gradient sits BEHIND the mask (via standard stacking context, but here we trick it by making the bg of the mask the container color and the dots transparent? No, mask image makes transparent parts visible. So we need the gradient, then a layer of color with holes.
                 Actually, easier: Gradient Div, Masked by Dots. */}
                 <div className="absolute inset-0 bg-white dark:bg-[#0A0A0A]">
                    <div className="absolute inset-0 aura-bg animate-aurora w-[150%] h-[150%] -top-[25%] -left-[25%]"></div>
                    <div className="absolute inset-0 bg-white dark:bg-[#0A0A0A] dot-mask"></div>
                 </div>
            </div>

            {/* Static Dots for Idle state (faint) */}
            <div className={cn(
                "absolute inset-0 opacity-30 pointer-events-none",
                "bg-[radial-gradient(#888_1px,transparent_1px)] [background-size:20px_20px]"
            )}></div>

            {/* Content Container */}
            <div className="relative z-20 flex flex-col items-center w-full max-w-md p-8">
                
                {/* Icon */}
                <div className={cn(
                    "w-20 h-20 rounded-3xl flex items-center justify-center mb-8 shadow-xl transition-transform group-hover:scale-105 duration-300",
                    "bg-gradient-to-br from-brand-500 to-orange-500 text-white"
                )}>
                    {isRecording ? (
                        <Visualizer isActive={true} className="h-8 gap-1" />
                    ) : (
                        <Upload size={32} strokeWidth={2} />
                    )}
                </div>

                {/* Main Action */}
                <h3 className={cn("text-2xl font-bold mb-2", isDarkMode ? "text-white" : "text-slate-900")}>
                    {isRecording ? "Listening..." : "Drop audio file here"}
                </h3>
                <p className={cn("text-sm mb-8 text-center", isDarkMode ? "text-gray-500" : "text-slate-500")}>
                    {isRecording ? formatTime(recordingTime) : "wav, mp3, m4a supported up to 50MB"}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-3 w-full mb-8">
                     <button 
                        onClick={() => fileInputRef.current?.click()}
                        className={cn(
                            "flex-1 py-3 rounded-xl font-medium text-sm border transition-all shadow-sm",
                            isDarkMode 
                            ? "bg-white text-black hover:bg-gray-200 border-transparent" 
                            : "bg-slate-900 text-white hover:bg-slate-800 border-transparent"
                        )}
                     >
                        Browse Files
                     </button>
                     <button 
                        onClick={isRecording ? stopRecording : startRecording}
                        className={cn(
                            "px-6 py-3 rounded-xl font-medium text-sm border transition-all flex items-center justify-center gap-2",
                            isRecording 
                            ? "bg-red-500/10 text-red-500 border-red-500/20 animate-pulse" 
                            : isDarkMode ? "bg-[#111] text-white border-white/10 hover:bg-[#222]" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                        )}
                     >
                        <Mic size={16} />
                     </button>
                </div>

                <input type="file" ref={fileInputRef} className="hidden" accept="audio/*" onChange={handleFileSelect} />

                {/* Divider */}
                <div className="w-full flex items-center gap-4 mb-6 opacity-50">
                    <div className={cn("h-px flex-1", isDarkMode ? "bg-white/10" : "bg-slate-200")}></div>
                    <span className="text-xs uppercase tracking-widest">Or try a sample</span>
                    <div className={cn("h-px flex-1", isDarkMode ? "bg-white/10" : "bg-slate-200")}></div>
                </div>

                {/* Samples */}
                <div className="flex flex-wrap justify-center gap-2">
                    {SAMPLES.map(s => (
                        <button
                            key={s.id}
                            onClick={() => loadSample(s.id)}
                            className={cn(
                                "px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-2 border",
                                isDarkMode 
                                ? "bg-[#111] border-white/10 hover:border-brand-500/50 hover:text-brand-400 text-gray-400" 
                                : "bg-slate-50 border-slate-200 hover:border-brand-500/50 hover:text-brand-600 text-slate-600"
                            )}
                        >
                            <Play size={10} fill="currentColor" />
                            {s.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
      )}

      {/* --- LOADING STATE --- */}
      {isLoading && (
        <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 dot-mask z-0 opacity-20 bg-gray-500"></div>
             <div className="z-10 flex flex-col items-center">
                 <Loader2 size={48} className="text-brand-500 animate-spin mb-4" />
                 <p className={cn("text-sm font-mono animate-pulse", isDarkMode ? "text-gray-400" : "text-slate-500")}>
                    Processing audio stream...
                 </p>
                 {fileName && (
                    <div className="mt-4 px-3 py-1 rounded-full bg-brand-500/10 text-brand-500 text-xs font-medium">
                        {fileName}
                    </div>
                 )}
             </div>
        </div>
      )}

      {/* --- RESULT STATE --- */}
      {hasResult && result && (
        <div className="flex-1 flex flex-col min-h-0 animate-fade-in">
            {/* Header */}
            <div className={cn(
                "h-14 px-6 flex items-center justify-between border-b shrink-0",
                isDarkMode ? "border-white/10 bg-[#111]" : "border-slate-100 bg-white"
            )}>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-500">
                        <CheckCircle2 size={16} />
                    </div>
                    <span className={cn("text-sm font-medium", isDarkMode ? "text-white" : "text-slate-900")}>
                        Transcription Complete
                    </span>
                </div>
                <button onClick={reset} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors">
                    <X size={18} className={isDarkMode ? "text-gray-400" : "text-slate-400"} />
                </button>
            </div>

            {/* Main Layout: Left Summary, Right Transcript */}
            <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
                
                {/* Sidebar: AI Insights */}
                <div className={cn(
                    "w-full md:w-1/3 p-6 overflow-y-auto border-b md:border-b-0 md:border-r",
                    isDarkMode ? "bg-[#0F0F0F] border-white/10" : "bg-slate-50/50 border-slate-100"
                )}>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-brand-500 mb-4">Summary</h4>
                    <p className={cn("text-sm leading-relaxed mb-8", isDarkMode ? "text-gray-300" : "text-slate-700")}>
                        {result.summary}
                    </p>

                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-500 mb-4">Action Items</h4>
                    <ul className="space-y-3">
                        {result.actionItems.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm">
                                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                                <span className={isDarkMode ? "text-gray-300" : "text-slate-700"}>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Main: Transcript */}
                <div className={cn(
                    "flex-1 p-8 overflow-y-auto custom-scrollbar",
                    isDarkMode ? "bg-[#0A0A0A]" : "bg-white"
                )}>
                    <div className="flex items-center justify-between mb-6">
                         <span className="text-xs font-mono text-gray-400">00:00</span>
                         <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-brand-500 transition-colors">
                            <Copy size={12} /> Copy Text
                         </button>
                    </div>
                    <p className={cn("text-lg leading-relaxed font-light", isDarkMode ? "text-gray-200" : "text-slate-800")}>
                        {result.transcript}
                    </p>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default DemoWidget;