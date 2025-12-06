'use client';

import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: '사용자 친화적인 온라인 쇼핑몰',
    tags: ['React', 'Node.js', 'MongoDB'],
    color: 'red'
  },
  {
    title: 'Task Management',
    description: '팀 협업 작업 관리 앱',
    tags: ['Next.js', 'TypeScript'],
    color: 'green'
  },
  {
    title: 'Weather Dashboard',
    description: '실시간 날씨 정보 대시보드',
    tags: ['React', 'API', 'Charts'],
    color: 'yellow'
  },
  {
    title: 'Social Media App',
    description: '사진 공유 소셜 플랫폼',
    tags: ['React Native', 'Firebase'],
    color: 'blue'
  }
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
                className={`bg-white/5 backdrop-blur-sm rounded-xl border ${colors.border} ${colors.hover} ${colors.shadow} hover:shadow-xl transition-all duration-300 overflow-hidden group`}
              >
                <div className="relative h-24 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-yellow-600/20 to-green-600/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-gray-600 group-hover:scale-110 transition-transform duration-300">
                    <Code2 size={50} className="opacity-20" />
                  </div>
                </div>
                
                <div className="p-4">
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
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-xs">
                      <Github size={14} />
                      Code
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors text-xs">
                      <ExternalLink size={14} />
                      Demo
                    </button>
                  </div>
                </div>
              </div>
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
