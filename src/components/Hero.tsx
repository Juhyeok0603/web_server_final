'use client';

import { Sparkles, ChevronDown } from 'lucide-react';

export function Hero() {
  const scrollToNext = () => {
    const aboutSection = document.getElementById('about');
    aboutSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen h-screen flex items-center justify-center relative px-4 snap-start snap-always">
      {/* Christmas ornaments decoration */}
      <div className="absolute top-20 left-10 w-16 h-16 rounded-full bg-red-600 opacity-20 blur-xl animate-pulse"></div>
      <div className="absolute top-40 right-20 w-20 h-20 rounded-full bg-green-600 opacity-20 blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-40 left-20 w-12 h-12 rounded-full bg-yellow-400 opacity-20 blur-xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      
      <div className="text-center max-w-xl">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Sparkles className="text-yellow-400 animate-pulse" size={55} />
          <span className="text-yellow-400 tracking-widest text-5xl">PORTFOLIO</span>
          <Sparkles className="text-yellow-400 animate-pulse" size={55} />
        </div>
        
        <h1 className="mb-6 bg-gradient-to-r from-red-400 via-yellow-200 to-green-400 bg-clip-text text-transparent">
          안녕하세요.
          <br />
          저는 윤주혁입니다.
        </h1>
        
        <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          중부대학교 정보보호학전공 2학년이에요.
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <a 
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-red-600 to-green-600 rounded-full hover:shadow-lg hover:shadow-red-500/50 transition-all duration-300 hover:scale-105"
          >
            프로젝트 보기
          </a>
          <a 
            href="#contact"
            className="px-8 py-3 border-2 border-yellow-400 rounded-full hover:bg-yellow-400 hover:text-gray-900 transition-all duration-300 hover:scale-105"
          >
            연락하기
          </a>
        </div>
      </div>
      
      <button 
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer bg-transparent border-none"
        aria-label="Scroll to next section"
      >
        <ChevronDown size={32} className="text-gray-400" />
      </button>
    </section>
  );
}
