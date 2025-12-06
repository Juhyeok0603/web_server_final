'use client';

import { User, Heart, Code, Award } from 'lucide-react';
import Image from 'next/image';
import profileImage from '../img/me.jpg';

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
            {/* 🚨 수정: overflow-hidden 클래스 추가 */}
            <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1a2642] to-[#0f1b2e] flex items-center justify-center overflow-hidden">
                <Image 
                    src={profileImage} // 임포트된 변수 사용
                    alt="Profile Picture" 
                    width={256}        // 💡 필수: 부모 크기 (w-64 = 256px)에 맞춥니다.
                    height={256}       // 💡 필수: 부모 크기 (h-64 = 256px)에 맞춥니다.
                    // Image가 부모 div를 가득 채우고 원형 안에 맞게 잘리도록 합니다.
                    className="w-full h-full object-cover" 
                />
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
    <h3 className="mb-6 text-yellow-400">It's Me!</h3>
    
    {/* 🌟 1. 개인 정보 (이름, 나이, 학력, 동아리) 섹션 */}
    <div className="mb-8 border-b border-white/10 pb-4">
        <h4 className="text-lg font-bold text-gray-200 mb-3">| 윤주혁</h4>
        
        <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
            {/* 이름 */}
            <div className="flex items-center">
                <span className="text-red-400 font-semibold mr-2">이름:</span>
                <span className="text-gray-300">윤주혁</span>
            </div>
            {/* 나이/생년월일 */}
            <div className="flex items-center">
                <span className="text-red-400 font-semibold mr-2">나이:</span>
                <span className="text-gray-300"> 21세</span>
            </div>
            {/* 학력 */}
            <div className="flex items-center">
                <span className="text-red-400 font-semibold mr-2">학력:</span>
                <span className="text-gray-300">중부대학교 정보보호학전공
                  </span>
            </div>
            {/* 동아리 */}
            <div className="flex items-center">
                <span className="text-red-400 font-semibold mr-2">동아리:</span>
                <span className="text-gray-300">멋쟁이사자처럼 13기</span>
            </div>
        </div>
    </div>
    
    {/* 2. 핵심 역량/강점 (기존 코드 유지 및 재구성) */}
    <h4 className="text-lg font-bold text-gray-200 mb-4 mt-6">| 기타사항 </h4>

    <div className="space-y-4">
        <div className="flex items-start gap-3">
            <div className="p-2 bg-red-600/20 rounded-lg mt-1">
                <Heart className="text-red-400" size={20} />
            </div>
            <div>
                <h4 className="text-red-400 mb-1">생일</h4>
                <p className="text-gray-400 text-sm">2005년 12월 05일</p>
            </div>
        </div>
        
        <div className="flex items-start gap-3">
            <div className="p-2 bg-green-600/20 rounded-lg mt-1">
                <Code className="text-green-400" size={20} />
            </div>
            <div>
                <h4 className="text-green-400 mb-1">대회 참가</h4>
                <p className="text-gray-400 text-sm">2024 멋쟁이사자처럼 해커톤 참가</p>
                <p className="text-gray-400 text-sm">2025 멋쟁이사자처럼 해커톤 참가</p>
                <p className="text-gray-400 text-sm">2025 JBUCTF 참가</p>
                <p className="text-gray-400 text-sm">수상 이력 0...</p>
            </div>
        </div>
        
        <div className="flex items-start gap-3">
            <div className="p-2 bg-yellow-600/20 rounded-lg mt-1">
                <Award className="text-yellow-400" size={20} />
            </div>
            <div>
                <h4 className="text-yellow-400 mb-1">관심분야</h4>
                <p className="text-gray-400 text-sm">웹 개발 및 보안</p>
            </div>
        </div>
    </div>
</div>
        </div>
      </div>
    </section>
  );
}