'use client';

import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

const projects = [
  {
    title: 'Web-CRUD',
    description: '웹서버 보안프로그래밍-CRUD',
    tags: ['Node.js', 'MongoDB','Vercel'],
    color: 'red',
    githubUrl: 'https://github.com/Juhyeok0603/crud', 
    demoUrl: 'https://crud-six-ruby.vercel.app/',
    demoImageUrl: '/img/crud.png'
  },
  {
    title: 'Ably Mall',
    description: '웹서버 보안프로그래밍-온라인 쇼핑몰',
    tags: ['Next.js', 'MongoDB','Vercel'],
    color: 'green',
    githubUrl: 'https://github.com/Juhyeok0603/ably_mall', 
    demoUrl: 'https://ably-mall-three.vercel.app/',
    demoImageUrl: '/img/ably.png'
  },
  {
    title: 'SECURITY_NEWS',
    description: '웹서버 보안프로그래밍 팀 프로젝트',
    tags: ['Next.js','Vercel'],
    color: 'blue',
    githubUrl: 'https://github.com/Juhyeok0603/web_server_team', 
    demoUrl: 'https://security-news-258137341860.asia-northeast1.run.app/', 
    demoImageUrl: '/img/team_news.png'
  },
  {
    title: 'GreTel',
    description: '온라인 쇼핑몰',
    tags: ['HTML', 'FastAPI', 'MySQL', 'Oracle Cloud'],
    color: 'yellow',
    githubUrl: 'https://github.com/Juhyeok0603/gretel', 
    demoUrl: 'https://gret.site/',
    demoImageUrl: '/img/gretel.png'
  },
];

const colorClasses = {
  red: {
    border: 'border-red-500/30',
    hover: 'hover:border-red-500',
    shadow: 'hover:shadow-red-500/20',
    tag: 'bg-red-600/20 text-red-300'
  },
  green: {
    border: 'border-green-500/30',
    hover: 'hover:border-green-500',
    shadow: 'hover:shadow-green-500/20',
    tag: 'bg-green-600/20 text-green-300'
  },
  yellow: {
    border: 'border-yellow-500/30',
    hover: 'hover:border-yellow-500',
    shadow: 'hover:shadow-yellow-500/20',
    tag: 'bg-yellow-600/20 text-yellow-300'
  },
  blue: {
    border: 'border-blue-500/30',
    hover: 'hover:border-blue-500',
    shadow: 'hover:shadow-blue-500/20',
    tag: 'bg-blue-600/20 text-blue-300'
  }
};

export function Projects() {
  const [imageUrls, setImageUrls] = useState<Record<number, string>>({});

  return (
    <section id="projects" className="min-h-screen h-screen flex items-center justify-center px-4 snap-start snap-always">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-10">
          <h2 className="mb-4 text-yellow-400">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-green-500 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, index) => {
            const colors = colorClasses[project.color as keyof typeof colorClasses];
            
            return (
  <div
    key={index}
    className={`bg-white/5 backdrop-blur-sm rounded-xl border ${colors.border} ${colors.hover} ${colors.shadow} hover:shadow-xl transition-all duration-300 overflow-hidden group relative`} // 💡 relative 추가
  >
    {/* ======================================================= */}
    {/* 1. 이미지/배경 레이어: z-0 */}
    <div className="relative h-24 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden z-0"> 
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-yellow-600/20 to-green-600/20"></div>
        
        {project.demoImageUrl && (
            <Image
                src={project.demoImageUrl} 
                alt={`${project.title} Preview`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`object-cover opacity-20 group-hover:scale-110 transition-transform duration-300`}
            />
        )}
        
        {/* 이미지가 없을 경우 대체 아이콘 유지 */}
        {!project.demoImageUrl && (
            <div className="absolute inset-0 flex items-center justify-center text-gray-600 group-hover:scale-110 transition-transform duration-300">
                <Code2 size={50} className="opacity-20" />
            </div>
        )}
    </div>
    {/* ======================================================= */}
    
    {/* 2. 내용물 레이어: z-10 (이미지 위에 표시) */}
    {/* 이 div 안에 카드 제목, 설명, 태그, 버튼을 모두 넣어야 합니다. */}
    <div className="p-4 relative z-10">
        <h3 className="mb-2 text-lg">{project.title}</h3>
        <p className="text-gray-300 text-sm mb-3">
            {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-3">
            {project.tags.map((tag, tagIndex) => (
                <span
                    key={tagIndex}
                    className={`px-2.5 py-0.5 rounded-full text-xs ${colors.tag}`}
                >
                    {tag}
                </span>
            ))}
        </div>
        
        <div className="flex gap-2">
            <a href={project.githubUrl} target='_blank' className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-xs">
                <Github size={14} />
                Code
            </a>
            <a href={project.demoUrl} target='_blank' className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-xs">
                <ExternalLink size={14} />
                Demo
            </a>
        </div>
    </div>
  </div> // <-- 카드 div 끝
);
          })}
        </div>
      </div>
    </section>
  );
}

function Code2({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </svg>
  );
}
