import React, { useState, useEffect, useRef } from 'react';
import { Hero } from './components/Hero';
import { MemoryStack, INITIAL_MESSAGES, Message } from './components/MemoryStack';
import { MessageModal } from './components/MessageModal';
import { PreMessageModal } from './components/PreMessageModal';
import { motion } from 'motion/react';
import imgNewBg1 from "figma:asset/3e67d248dfee3b2f7372e5fbabf8600a5542031d.png";
import imgMobileBg1 from "figma:asset/d589fca4da54de033f20dea24f9e3327b366aa50.png";
import svgPaths from "./imports/svg-o77sf45vtk";

import { projectId, publicAnonKey } from './utils/supabase/info';
import { toast, Toaster } from "sonner@2.0.3";

const API_URL = `https://${projectId}.supabase.co/functions/v1/make-server-f52474f8`;

// Volume icon components
function VolumeIcon() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <path d={svgPaths.p2aa72b00} stroke="#5B5B5B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p3fc16300} stroke="#5B5B5B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function VolumeMuteIcon() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <path d={svgPaths.p2aa72b00} stroke="#5B5B5B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M15.8333 7.5L17.5 9.16667M17.5 9.16667L15.8333 10.8333M17.5 9.16667L19.1667 10.8333M17.5 9.16667L19.1667 7.5" stroke="#5B5B5B" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

export default function App() {
  const [isPreModalOpen, setIsPreModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isLoading, setIsLoading] = useState(false);
  const [memoryBookScrolled, setMemoryBookScrolled] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const widgetRef = useRef<any>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const pageFlipVolumeRef = useRef<number>(0.35); // 35% volume for page flip

  useEffect(() => {
    fetchMessages();
  }, []);

  // Load SoundCloud Widget API
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://w.soundcloud.com/player/api.js';
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (iframeRef.current && (window as any).SC) {
        widgetRef.current = (window as any).SC.Widget(iframeRef.current);
        
        // Auto-play music when widget is ready
        widgetRef.current.bind((window as any).SC.Widget.Events.READY, () => {
          widgetRef.current.setVolume(50); // Set to 50% volume
          widgetRef.current.play();
          setMusicStarted(true);
        });
      }
    };

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  // Track scroll position to determine if memory book should be on top
  useEffect(() => {
    const handleScroll = () => {
      // On mobile, if scrolled more than 10vh, memory book should be on top
      const scrollThreshold = window.innerHeight * 0.1;
      setMemoryBookScrolled(window.scrollY > scrollThreshold);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await fetch(`${API_URL}/messages`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch messages');
      
      const data = await response.json();
      
      // Always keep the cover as the first item
      const cover = INITIAL_MESSAGES[0];
      
      if (data && data.length > 0) {
        setMessages([cover, ...data]);
      } else {
        // Fallback to initial messages if no data (keep mocks)
        setMessages(INITIAL_MESSAGES);
      }
    } catch (error) {
      console.error('Error fetching messages:', error);
      // Fallback to initial messages on error
      setMessages(INITIAL_MESSAGES);
    }
  };

  const handleWriteMessage = () => {
    setIsPreModalOpen(true);
  };

  const handleContinueToMessage = () => {
    setIsPreModalOpen(false);
    setIsModalOpen(true);
  };

  const handleToggleMusic = () => {
    if (widgetRef.current) {
      if (isMusicMuted) {
        widgetRef.current.setVolume(50); // Set to 50% volume
        // If music hasn't started yet, start it
        if (!musicStarted) {
          widgetRef.current.play();
          setMusicStarted(true);
        }
      } else {
        widgetRef.current.setVolume(0);
      }
      setIsMusicMuted(!isMusicMuted);
    }
  };

  const handleSubmitMessage = async (data: { name: string; message: string }) => {
    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) throw new Error('Failed to post message');

      const newMessage = await response.json();
      
      // Optimistic update or refetch
      // Since we sort by newest in backend, we should put it after cover
      const [cover, ...rest] = messages;
      // If we were using mocks (identified by having IDs '1', '2' etc from INITIAL), 
      // we might want to clear them if this is the first real message? 
      // For simplicity, just prepend the new message.
      
      setMessages([cover, newMessage, ...rest]);
      toast.success("Message sent successfully!");
    } catch (error) {
      console.error('Error submitting message:', error);
      toast.error("Failed to send message. Please try again.");
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f4] font-sans text-[#3a3a3a] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap');
        
        .font-serif { font-family: 'Instrument Serif', serif; }
        .font-sans { font-family: 'General Sans', 'Inter', sans-serif; }
      `}</style>
      <Toaster position="top-center" />

      {/* Hidden SoundCloud Player */}
      <div className="fixed top-[-9999px] left-[-9999px] pointer-events-none">
        <iframe
          ref={iframeRef}
          width="100%"
          height="166"
          scrolling="no"
          frameBorder="no"
          allow="autoplay"
          src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/347829564&color=%23e0115f&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
          title="Happy Birthday to You - Stevie Wonder"
        />
      </div>

      {/* Main Background - Desktop */}
      <div className="hidden md:block fixed inset-0 z-0 pointer-events-none">
        <img src={imgNewBg1} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Main Background - Mobile */}
      <div className="block md:hidden fixed inset-0 z-0 pointer-events-none">
        <img src={imgMobileBg1} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Global Volume Control Button - Top Right, Above All */}
      <motion.button
        onClick={handleToggleMusic}
        className="fixed top-[24px] right-[24px] z-40 bg-white p-[16px] rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95 pointer-events-auto cursor-pointer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {!isMusicMuted ? <VolumeIcon /> : <VolumeMuteIcon />}
      </motion.button>

      <main className="relative z-10 flex flex-col md:flex-row min-h-screen md:h-screen md:overflow-hidden">
        {/* Left Column - Fixed on Mobile, Sticky on Desktop */}
        <section className="w-full md:w-1/2 h-[100dvh] md:h-full shrink-0 fixed md:sticky top-0 left-0 z-[5] md:z-10 overflow-hidden">
          <Hero onWriteMessage={handleWriteMessage} onToggleMusic={handleToggleMusic} isMusicPlaying={!isMusicMuted} />
        </section>

        {/* Right Column - Scrollable Memory Stack on Mobile */}
        <section className={`w-full md:w-1/2 min-h-screen md:h-full relative bg-transparent overflow-auto md:overflow-hidden flex flex-col justify-start md:justify-center pt-[100dvh] md:pt-0 transition-all duration-300 ${memoryBookScrolled ? 'z-20' : 'z-0'} md:z-auto`}>
          <MemoryStack messages={messages} isSoundMuted={isMusicMuted} />
        </section>
      </main>

      <PreMessageModal 
        isOpen={isPreModalOpen} 
        onClose={() => setIsPreModalOpen(false)} 
        onContinue={handleContinueToMessage} 
      />
      <MessageModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleSubmitMessage} 
      />
    </div>
  );
}