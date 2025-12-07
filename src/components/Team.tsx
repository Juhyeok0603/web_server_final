import { User, Users, Github, Briefcase } from 'lucide-react'; // Briefcase 아이콘 추가
import React from 'react';

// 팀원 카드의 타입 정의 수정
type TeamMember = {
    id: string;
    name: string;
    role: string;
    school: string;
    description: string;
    // 🌟 링크 필드 추가
    githubUrl: string;
    portfolioUrl?: string; // 포트폴리오가 없을 수도 있으므로 optional 처리
};

// 팀원 카드 컴포넌트
const TeamCard = ({ name, role, school,description, githubUrl, portfolioUrl }: TeamMember) => {
    return (
        <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col space-y-3 hover:border-yellow-500/50 transition-all duration-300">
            
            {/* 상단: 이름 및 역할 */}
            <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2 text-yellow-400">
                    <User size={16} />
                    <span className="font-semibold">{name}</span>
                </div>
                <span className="text-red-400 font-medium text-xs">{role}</span>
            </div>
            
            {/* 설명 */}
            <p className="text-gray-300 text-sm break-words leading-relaxed">
                학력 | {school} <br></br>
                {description}
            </p>

            {/* 🌟 하단: 링크 버튼 추가 🌟 */}
            <div className="flex gap-2 border-t border-white/10 pt-3">
                
                {/* 깃허브 링크 */}
                <a 
                    href={githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600/20 rounded-lg hover:bg-red-600/30 transition-colors text-red-400 text-xs font-medium"
                >
                    <Github size={14} />
                    GitHub
                </a>
                
                {/* 포트폴리오 링크 (있을 경우만 렌더링) */}
                {portfolioUrl && (
                    <a 
                        href={portfolioUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-600/20 rounded-lg hover:bg-yellow-600/30 transition-colors text-yellow-400 text-xs font-medium"
                    >
                        <Briefcase size={14} />
                        Portfolio
                    </a>
                )}
            </div>
        </div>
    );
};

// ----------------------------------------------------------------

// 팀 섹션 컴포넌트
const Team = () => {
    // 🌟 팀원 수를 3명으로 줄이고 링크를 추가했습니다.
    const teamMembers: TeamMember[] = [
        { 
            id: '1', 
            name: '김서진', 
            role: '멋쟁이사자처럼 13기', 
            school: '중부대학교 정보보호학전공 재학 中',
            description: '힉번 | 92212764',
            githubUrl: 'https://github.com/Daru0613',
            portfolioUrl: 'https://webserver-final-portfolio.vercel.app/' 
        },
        { 
            id: '2', 
            name: '박한빈', 
            role: '멋쟁이사자처럼 13기', 
            school: '중부대학교 정보보호학전공 재학 中',
            description: '학번 | 92212867',
            githubUrl: 'https://github.com/han122400',
            portfolioUrl: 'https://2025-2-mypage.vercel.app/'
        },
        { 
            id: '3', 
            name: '이지훈', 
            role: '멋쟁이사자처럼 13기', 
            school: '중부대학교 정보보호학전공 재학 中',
            description: '학번 | 92213031',
            githubUrl: 'https://github.com/LEEJIHUN6844',
            portfolioUrl: 'https://web-final-five-sigma.vercel.app/' 
        },
    ];

    return (
        <section 
            id="team"
            className="min-h-screen py-16 flex flex-col items-center justify-center px-4 snap-start snap-always"
        >
            <div className="max-w-5xl w-full">
                {/* 섹션 제목 */}
                <div className="text-center mb-12">
                    <h2 className="mb-4 text-yellow-400 flex items-center justify-center gap-2">
                        <Users size={32} /> TEAM MEMBERS
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        저희 프로젝트를 함께 만들어나간 팀원들을 소개합니다.
                    </p>
                    <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-green-500 mx-auto mt-4"></div>
                </div>

                {/* 팀원 카드 그리드: 3명이므로 레이아웃을 조정하지 않고 2열로 유지하여 중앙에 배치되도록 합니다. */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {teamMembers.map((member) => (
                        <TeamCard key={member.id} {...member} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;