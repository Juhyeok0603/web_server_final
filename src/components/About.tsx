'use client';

import { User, Heart, Code, Award } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="min-h-screen h-screen flex items-center justify-center px-4 snap-start snap-always">
      <div className="max-w-5xl w-full">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-yellow-400">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-green-500 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* 왼쪽: 프로필 사진 */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-red-600 via-yellow-500 to-green-600 p-1 shadow-2xl shadow-yellow-500/20">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1a2642] to-[#0f1b2e] flex items-center justify-center">
                  <User size={100} className="text-gray-400" />
                </div>
              </div>
              {/* 장식 요소 */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-red-600 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-green-600 rounded-full opacity-60 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute top-1/2 -right-8 w-12 h-12 bg-yellow-400 rounded-full opacity-40 animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
          
          {/* 오른쪽: 설명 카드 */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-yellow-500/50 transition-all duration-300 shadow-xl">
            <h3 className="mb-6 text-yellow-400">안녕하세요!</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              저는 사용자 중심의 아름다운 웹 애플리케이션을 만드는 것을 좋아하는 개발자입니다. 
              새로운 기술을 배우고 적용하는 것에 열정을 가지고 있으며, 항상 더 나은 코드를 작성하기 위해 노력합니다.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-red-600/20 rounded-lg mt-1">
                  <Heart className="text-red-400" size={20} />
                </div>
                <div>
                  <h4 className="text-red-400 mb-1">열정</h4>
                  <p className="text-gray-400 text-sm">새로운 기술 학습과 도전을 즐깁니다</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-600/20 rounded-lg mt-1">
                  <Code className="text-green-400" size={20} />
                </div>
                <div>
                  <h4 className="text-green-400 mb-1">문제 해결</h4>
                  <p className="text-gray-400 text-sm">효율적인 솔루션 제시에 강점이 있습니다</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-600/20 rounded-lg mt-1">
                  <Award className="text-yellow-400" size={20} />
                </div>
                <div>
                  <h4 className="text-yellow-400 mb-1">협업</h4>
                  <p className="text-gray-400 text-sm">팀워크와 소통을 중요하게 생각합니다</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}