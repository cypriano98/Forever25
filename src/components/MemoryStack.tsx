import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookFrame, NavigationHeader } from "./BookFrame";
import coverImage from "figma:asset/f90b6573ea8cc017dd2c166aba47a77d4f3a0ac0.png";

// Types
export interface Message {
  id: string;
  type: 'cover' | 'message';
  name?: string;
  text?: string;
}

// Mock Data
export const INITIAL_MESSAGES: Message[] = [
  { id: 'cover', type: 'cover' },
  { id: 'empty', type: 'message', name: undefined, text: undefined }, // Empty state page
];

function CoverContent({ onNext }: { onNext: () => void }) {
  return (
    <div className="relative w-full h-full overflow-hidden">
        {/* Cover Image */}
        <img 
          src={coverImage} 
          alt="#Forever25" 
          className="w-full h-full object-cover object-center"
        />
        
        {/* Scroll to Read Button */}
        <motion.button
          onClick={onNext}
          className="absolute bg-[rgba(255,255,255,0.5)] backdrop-blur-sm flex items-center px-[16px] py-[8px] rounded-[24px] left-1/2 -translate-x-1/2 bottom-[100px] md:bottom-[220px] hover:bg-[rgba(255,255,255,0.7)] transition-colors z-10 cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <p className="font-sans font-medium text-[#3a3a3a] text-[14px] md:text-[16px] whitespace-nowrap">
            <span className="md:hidden">Swipe to read</span>
            <span className="hidden md:inline">Scroll to read</span>
          </p>
        </motion.button>
    </div>
  );
}

function MessageContent({ name, text }: { name?: string, text?: string }) {
    // Calculate font size based on text length
    const textLength = text?.length || 0;
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    
    // Adjust font sizes based on text length
    let mobileFontSize = 'text-[14px]';
    let desktopFontSize = 'md:text-[20px]';
    let lineHeight = 'leading-[1.6]';
    
    if (textLength > 500) {
        // Very long text
        mobileFontSize = 'text-[12px]';
        desktopFontSize = 'md:text-[16px]';
        lineHeight = 'leading-[1.5]';
    } else if (textLength > 300) {
        // Long text
        mobileFontSize = 'text-[13px]';
        desktopFontSize = 'md:text-[18px]';
        lineHeight = 'leading-[1.55]';
    }
    
    return (
        <div 
            ref={scrollContainerRef}
            data-scroll-container="true"
            className={`w-full h-full bg-[#f4f4f4] p-6 md:p-8 flex flex-col ${!text ? 'items-center justify-center' : 'items-start pt-12 md:pt-16'} overflow-y-auto`}
        >
            {!text ? (
                <p className="font-sans text-[16px] md:text-[20px] leading-[1.6] text-[#3a3a3a] text-center">
                    There are currently no messages. Be the first to add one.
                </p>
            ) : (
                <>
                    <div className={`font-sans ${desktopFontSize} ${lineHeight} text-[#3a3a3a] w-full whitespace-pre-wrap mb-8 ${mobileFontSize}`}>
                        {text}
                    </div>
                    
                    <div className="mt-auto md:mt-0 w-full">
                        <p className="font-serif italic text-[#e0115f] md:text-[32px] leading-normal text-[20px]">
                            - {name}
                        </p>
                    </div>
                </>
            )}
        </div>
    );
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 0 : '-120%', // Next: Start at 0 (underneath). Prev: Start at Left.
    rotate: direction > 0 ? 0 : 30,
    opacity: 1, 
    zIndex: direction > 0 ? 0 : 10, // Next: Underneath. Prev: On top.
    scale: direction > 0 ? 0.95 : 1, 
  }),
  center: {
    x: 0,
    rotate: 0,
    opacity: 1,
    zIndex: 5,
    scale: 1,
    transition: { duration: 0.5 }
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-120%' : 0, // Next: Fly Left. Prev: Stay.
    rotate: direction > 0 ? 30 : 0,
    opacity: direction > 0 ? 1 : 0, // Fade out if going to back of stack
    zIndex: direction > 0 ? 10 : 0, 
    scale: direction > 0 ? 1 : 0.95,
    transition: { duration: 0.5 }
  })
};

export function MemoryStack({ messages = INITIAL_MESSAGES, isSoundMuted = false }: { messages?: Message[], isSoundMuted?: boolean }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const isScrollingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const pageFlipAudioRef = useRef<HTMLAudioElement>(null);
  const isInitialMount = useRef(true);

  // Set page flip volume to 35%
  useEffect(() => {
    if (pageFlipAudioRef.current) {
      pageFlipAudioRef.current.volume = 0.35;
    }
  }, []);

  // Play page flip sound
  const playPageFlipSound = () => {
    if (pageFlipAudioRef.current && !isInitialMount.current && !isSoundMuted) {
      pageFlipAudioRef.current.currentTime = 0; // Reset to start
      pageFlipAudioRef.current.play().catch(err => {
        // Silently handle autoplay restrictions
        console.log('Audio play failed:', err);
      });
    }
  };

  // Track when component first mounts to avoid playing sound on initial load
  useEffect(() => {
    isInitialMount.current = false;
  }, []);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % messages.length);
    playPageFlipSound();
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + messages.length) % messages.length);
    playPageFlipSound();
  };

  const handleHome = () => {
    setDirection(currentIndex > 0 ? -1 : 0);
    setCurrentIndex(0); // Go to the cover page (index 0)
    playPageFlipSound();
  };

  const currentMessage = messages[currentIndex] || messages[0];

  // Touch event handlers for swipe navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const deltaX = touchEndX - touchStartX.current;
    const deltaY = touchEndY - touchStartY.current;
    
    // Only trigger swipe if horizontal movement is greater than vertical
    // and the swipe distance is significant (at least 50px)
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        // Swiped right - go to previous page
        handlePrev();
      } else {
        // Swiped left - go to next page
        handleNext();
      }
    }

    // Reset touch positions
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // Scroll event handler scoped to the component
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // Check if the scroll target is within a message content area
      const target = e.target as HTMLElement;
      const scrollContainer = target.closest('[data-scroll-container="true"]') as HTMLElement;
      
      // If we're scrolling within a message content area, check scroll position
      if (scrollContainer) {
        const { scrollTop, scrollHeight, clientHeight } = scrollContainer;
        const isScrollable = scrollHeight > clientHeight;
        
        if (isScrollable) {
          const isAtTop = scrollTop <= 1; // Small threshold for floating point precision
          const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;
          
          // If scrolling down and not at bottom, allow normal scroll
          if (e.deltaY > 0 && !isAtBottom) {
            return; // Allow normal scrolling within content
          }
          
          // If scrolling up and not at top, allow normal scroll
          if (e.deltaY < 0 && !isAtTop) {
            return; // Allow normal scrolling within content
          }
        }
      }
      
      // Prevent scrolling if already processing a scroll
      if (isScrollingRef.current) return;

      e.preventDefault();
      
      isScrollingRef.current = true;

      if (e.deltaY > 0) {
        // Scrolling down - next page
        handleNext();
      } else if (e.deltaY < 0) {
        // Scrolling up - previous page
        handlePrev();
      }

      // Increase debounce to prevent inertia from triggering multiple pages
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 1500); 
    };

    // Attach event to the container instead of window
    container.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, [currentIndex, messages.length]);

  if (!currentMessage) return null;

  return (
    <motion.div 
        ref={containerRef}
        className="w-full h-full flex flex-col items-center justify-start md:justify-start p-4 md:p-0 overflow-hidden relative min-h-[600px] pt-16 md:pt-0"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ 
          duration: 1, 
          delay: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94] // Smooth easing
        }}
    >
        {/* Card Stack Area */}
        <div className="relative w-[85%] aspect-[626/877] perspective-1000 rotate-[-10deg] scale-[1.2] md:scale-100 md:translate-y-[7vh] md:translate-x-4 transition-transform duration-500">
            <BookFrame
                pageIndex={currentIndex}
                totalPages={messages.length}
                onNext={handleNext}
                onPrev={handlePrev}
                showNavigation={false} // Disable internal navigation to render it manually inside animation
            >
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                    <motion.div
                        key={currentIndex}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="absolute inset-0 w-full h-full shadow-md bg-white flex flex-col"
                        style={{ backfaceVisibility: 'hidden' }}
                    >
                        {/* Padding container that slides with content */}
                        <div className="w-full h-full p-[8px] flex flex-col bg-white">
                            <div className="w-full h-full bg-[#f4f4f4] flex flex-col overflow-hidden">
                                {/* Navigation Header inside the animated card */}
                                {currentMessage.type !== 'cover' && (
                                    <NavigationHeader
                                        pageIndex={currentIndex}
                                        totalPages={messages.length}
                                        onNext={handleNext}
                                        onPrev={handlePrev}
                                        onHome={handleHome}
                                    />
                                )}

                                {/* Content Area */}
                                <div className="flex-1 w-full relative overflow-hidden">
                                    {currentMessage.type === 'cover' ? (
                                        <CoverContent onNext={handleNext} />
                                    ) : (
                                        <MessageContent name={currentMessage.name} text={currentMessage.text} />
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </BookFrame>
        </div>
        
        {/* Counter/Pagination for Mobile only if needed, but BookFrame has it now */}
        <div className="absolute bottom-8 md:bottom-12 flex gap-2 z-30 md:hidden">
            {messages.map((_, idx) => (
                <button
                    key={idx}
                    onClick={() => {
                        setDirection(idx > currentIndex ? 1 : -1);
                        setCurrentIndex(idx);
                        playPageFlipSound();
                    }}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === currentIndex ? 'w-8 bg-[#e0115f]' : 'w-2 bg-gray-300'}`}
                />
            ))}
        </div>
        {/* Page flip sound */}
        <audio ref={pageFlipAudioRef} preload="auto">
          <source src="https://www.myinstants.com/media/sounds/page-flip-01a.mp3" type="audio/mpeg" />
        </audio>
    </motion.div>
  );
}