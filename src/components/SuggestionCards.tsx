"use client";

import { useState, useEffect, useCallback, useRef } from "react";

const CARD_DATA = [
  {
    id: "mandi",
    image: "/card-mandi.png",
    label: "Mandi Bhav",
    subLabel: "Vegetable Prices",
    questions: [
      "Aaj ka sabji mandi bhav kya hai?",
      "Aaloo aur pyaaz ka thok rate batao.",
      "Kya aaj tamatar sasta hua hai?",
    ],
    bgColor: "bg-green-50 dark:bg-green-900/20",
    borderColor: "border-green-200 dark:border-green-800",
  },
  {
    id: "schemes",
    image: "/card-schemes.png",
    label: "Govt Schemes",
    subLabel: "Sarkari Yojna",
    questions: [
      "Vyapariyon ke liye nayi sarkari yojana batao.",
      "Mudra loan kaise le sakte hain?",
      "PM SVANidhi yojana ki jankari chahiye.",
    ],
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
    borderColor: "border-amber-200 dark:border-amber-800",
  },
  {
    id: "business",
    image: "/card-business.png",
    label: "Business Tips",
    subLabel: "Vyapar Badhayein",
    questions: [
      "Kirana dukaan ki bikri kaise badhayein?",
      "Udhaari wapas lene ka tareeka batao.",
      "Grahak ko wapas kaise layein?",
    ],
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    borderColor: "border-blue-200 dark:border-blue-800",
  },
  {
    id: "weather",
    image: "/card-weather.png",
    label: "Weather Update",
    subLabel: "Mausam Jankari",
    questions: [
      "Vidisha mein aaj ka mausam kaisa rahega?",
      "Kya aaj barish hone wali hai?",
      "Kal ka mausam kaisa rahega?",
    ],
    bgColor: "bg-sky-50 dark:bg-sky-900/20",
    borderColor: "border-sky-200 dark:border-sky-800",
  },
];

export function SuggestionCards() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isAnimating, setIsAnimating] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Hide suggestions if the user starts typing manually
  useEffect(() => {
    const handleInteraction = () => setIsVisible(false);
    const textarea = document.querySelector("textarea");
    if (textarea) textarea.addEventListener("focus", handleInteraction);
    return () => {
      if (textarea) textarea.removeEventListener("focus", handleInteraction);
    };
  }, []);

  const handleQuestionClick = (text: string) => {
    if (Math.abs(dragOffset.x) > 10) return; // Prevent click if dragging
    
    setIsVisible(false);
    const textarea = document.querySelector("textarea");
    if (textarea) {
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype,
        "value"
      )?.set;
      if (nativeInputValueSetter) {
        nativeInputValueSetter.call(textarea, text);
        textarea.dispatchEvent(new Event("input", { bubbles: true }));
        setTimeout(() => {
          const button = textarea.parentElement?.querySelector("button");
          if (button) button.click();
        }, 50);
      }
    }
  };

  const handleSwipe = useCallback((direction: "left" | "right") => {
    setIsAnimating(true);
    setDragOffset({ x: direction === "right" ? 1000 : -1000, y: 0 });
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % CARD_DATA.length);
      setDragOffset({ x: 0, y: 0 });
      setIsAnimating(false);
    }, 300);
  }, []);

  const onMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    if (isAnimating) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    setDragStart({ x: clientX, y: clientY });
  };

  const onMouseMove = (e: MouseEvent | TouchEvent) => {
    if (!dragStart) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
    setDragOffset({
      x: clientX - dragStart.x,
      y: clientY - dragStart.y
    });
  };

  const onMouseUp = () => {
    if (!dragStart) return;
    
    if (dragOffset.x > 100) {
      handleSwipe("right");
    } else if (dragOffset.x < -100) {
      handleSwipe("left");
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
    setDragStart(null);
  };

  useEffect(() => {
    if (dragStart) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onMouseMove);
      window.addEventListener('touchend', onMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onMouseMove);
      window.removeEventListener('touchend', onMouseUp);
    };
  }, [dragStart, dragOffset, handleSwipe]);

  if (!isVisible) return null;

  const currentCard = CARD_DATA[currentIndex];
  const nextCardIndex = (currentIndex + 1) % CARD_DATA.length;
  const nextCardData = CARD_DATA[nextCardIndex];

  const rotation = dragOffset.x * 0.05;
  const likeOpacity = Math.min(1, Math.max(0, dragOffset.x / 100));
  const nopeOpacity = Math.min(1, Math.max(0, -dragOffset.x / 100));

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col items-center justify-center overflow-hidden bg-black/10 backdrop-blur-[2px]">
      
      {/* Brand Logo Header */}
      <div className="absolute top-6 z-20 flex flex-col items-center gap-2 pointer-events-auto animate-fade-in">
         <div className="bg-white p-3 rounded-full shadow-lg">
           <img src="/logo.png" alt="IndPulse" className="w-16 h-16 object-contain" />
         </div>
         <h1 className="text-2xl font-bold text-gray-900 drop-shadow-sm bg-white/80 px-4 py-1 rounded-full">IndPulse</h1>
      </div>

      <div className="relative w-[90%] max-w-md h-[600px] flex items-center justify-center mt-16">
        
        {/* Background Card */}
        <div className={`
          absolute w-full h-full pointer-events-none transform scale-95 translate-y-3 opacity-80
          bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700
          rounded-3xl shadow-xl overflow-hidden flex flex-col
        `}>
          <div className="h-[45%] bg-gray-100 relative overflow-hidden">
            <img 
              src={nextCardData.image} 
              alt={nextCardData.label}
              className="w-full h-full object-cover opacity-80"
            />
          </div>
          <div className="flex-1 p-6 opacity-50">
             <h3 className="font-bold text-xl text-gray-900 dark:text-gray-100 mb-1">{nextCardData.label}</h3>
             <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{nextCardData.subLabel}</p>
             <div className="space-y-3">
                <div className="h-12 w-full bg-gray-100 rounded-xl"></div>
                <div className="h-12 w-full bg-gray-100 rounded-xl"></div>
                <div className="h-12 w-full bg-gray-100 rounded-xl"></div>
             </div>
          </div>
        </div>

        {/* Active Card */}
        <div
          ref={cardRef}
          onMouseDown={onMouseDown}
          onTouchStart={onMouseDown}
          style={{
            transform: `translateX(${dragOffset.x}px) translateY(${dragOffset.y}px) rotate(${rotation}deg)`,
            transition: isAnimating ? 'transform 0.3s ease-out' : 'none',
            cursor: dragStart ? 'grabbing' : 'grab',
          }}
          className={`
            absolute w-full h-full pointer-events-auto 
            bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700
            rounded-3xl shadow-2xl overflow-hidden select-none flex flex-col
          `}
        >
          {/* Image Section */}
          <div className="h-[45%] bg-gray-100 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 z-10"></div>
             <img 
              src={currentCard.image} 
              alt={currentCard.label}
              className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
            />
            <button 
              onMouseDown={(e) => e.stopPropagation()} 
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 z-20 bg-black/40 text-white rounded-full p-2 hover:bg-black/60 backdrop-blur-sm transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            {/* Stamps */}
            <div 
                className="absolute top-8 left-8 border-4 border-green-400 text-green-400 rounded-lg px-4 py-2 text-3xl font-black uppercase tracking-widest opacity-0 transform -rotate-12 z-20 bg-black/20 backdrop-blur-sm"
                style={{ opacity: likeOpacity }}
            >
                LIKE
            </div>
            <div 
                className="absolute top-8 right-8 border-4 border-red-500 text-red-500 rounded-lg px-4 py-2 text-3xl font-black uppercase tracking-widest opacity-0 transform rotate-12 z-20 bg-black/20 backdrop-blur-sm"
                style={{ opacity: nopeOpacity }}
            >
                NOPE
            </div>

            <div className="absolute bottom-4 left-6 right-6 z-20 text-white">
               <h3 className="font-bold text-2xl drop-shadow-md">{currentCard.label}</h3>
               <p className="text-sm text-white/90 font-medium drop-shadow-sm">{currentCard.subLabel}</p>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 p-6 flex flex-col justify-center bg-white dark:bg-gray-900">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-3">Ask about this:</p>
            <div className="space-y-3">
              {currentCard.questions.map((q, i) => (
                <button
                  key={i}
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                  onClick={() => handleQuestionClick(q)}
                  className="w-full text-left p-4 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 hover:border-blue-200 dark:hover:border-gray-600 transition-all text-sm text-gray-700 dark:text-gray-200 shadow-sm hover:shadow-md active:scale-[0.98] font-medium"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute -bottom-24 left-0 right-0 flex justify-center gap-8 z-20">
          <button
            onClick={() => handleSwipe("left")}
            className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-100 dark:border-gray-700 text-red-500 flex items-center justify-center hover:scale-110 transition-transform active:scale-95 hover:shadow-xl hover:bg-red-50"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          <button
            onClick={() => handleSwipe("right")}
            className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-100 dark:border-gray-700 text-green-500 flex items-center justify-center hover:scale-110 transition-transform active:scale-95 hover:shadow-xl hover:bg-green-50"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          </button>
        </div>

      </div>
    </div>
  );
}

