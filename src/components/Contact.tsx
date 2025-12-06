'use client';

import { Mail, Github, Linkedin, Send, User, MessageSquare } from 'lucide-react';
import { useState, useEffect } from 'react';

// 방명록 항목의 타입 정의
type GuestbookEntry = {
    _id: string; // MongoDB ID
    name: string;
    email: string;
    message: string;
    createdAt: string;
};

// 방명록 카드 컴포넌트
const GuestbookCard = ({ name, message, createdAt }: GuestbookEntry) => {
    // 날짜 포맷팅 (예: 2025. 12. 7. 02:30)
    const date = new Date(createdAt).toLocaleString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    }).replace('. ', '.').replace('. ', '. ').replace('. ', '. ');

    return (
        <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex flex-col space-y-2">
            <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2 text-yellow-400">
                    <User size={16} />
                    <span className="font-semibold">{name}</span>
                </div>
                <span className="text-gray-400 text-xs">{date}</span>
            </div>
            <p className="text-gray-300 text-sm break-words">
                {message}
            </p>
        </div>
    );
};

export function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    // 방명록 목록 상태 관리
    const [guestbookEntries, setGuestbookEntries] = useState<GuestbookEntry[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // 폼 제출 핸들러
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);
        
        try {
            const response = await fetch('/api/guestbook', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            // 🚨 수정된 안전 로직: 응답 본문을 단 한 번만 읽고(텍스트) JSON 파싱을 시도합니다.
            const responseText = await response.text();
            let result = null;

            if (responseText) {
                try {
                    result = JSON.parse(responseText);
                } catch (e) {
                    // JSON 파싱 실패 시, result는 null로 유지하고 responseText만 사용
                    console.error("Failed to parse JSON response:", responseText);
                }
            }

            if (response.ok) {
                alert('방명록이 등록되었습니다!');
                
                // 새로운 항목이 JSON으로 반환되었을 경우 상태에 추가
                if (result && result._id) { 
                    setGuestbookEntries(prevEntries => [result as GuestbookEntry, ...prevEntries]);
                } else {
                    // JSON 반환에 실패했거나 (204 No Content 등), 목록 전체를 다시 가져옵니다.
                    fetchGuestbook(); 
                }

                // 폼 초기화
                setFormData({ name: '', email: '', message: '' }); 
            } else {
                // 서버에서 오류를 보냈을 경우 (4xx, 5xx)
                let errorMessage = '알 수 없는 서버 오류';
                if (result && result.error) {
                    errorMessage = result.error;
                } else if (responseText) {
                    errorMessage = responseText.substring(0, 100);
                }
                
                console.error('서버 POST 요청 실패:', response.status, errorMessage);
                alert(`등록 실패: ${errorMessage}`);
            }
        } catch (error) {
            console.error('Form submission network error:', error);
            alert('네트워크 오류 또는 서버 응답 처리 중 문제가 발생했습니다.');
        } finally {
            setIsSubmitting(false);
        }
    };
    
    // 목록 불러오기 함수
    const fetchGuestbook = async () => {
        try {
            const response = await fetch('/api/guestbook');
            if (response.ok) {
                const data = await response.json();
                setGuestbookEntries(data as GuestbookEntry[]);
            } else {
                console.error('Failed to fetch guestbook entries');
                // GET 요청 실패 시에도 JSON 파싱을 시도하여 서버 오류를 확인하는 것이 좋습니다.
                const errorText = await response.text();
                console.error('GET 오류 응답:', errorText);
            }
        } catch (error) {
            console.error('Fetch guestbook error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // 컴포넌트 마운트 시 목록 로드
    useEffect(() => {
        fetchGuestbook();
    }, []);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section id="contact" className="min-h-screen h-auto py-16 flex items-center justify-center px-4 snap-start snap-always">
            <div className="max-w-6xl w-full">
                <div className="text-center mb-12">
                    <h2 className="mb-4 text-yellow-400">Contact & Guestbook</h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-red-500 to-green-500 mx-auto"></div>
                </div>
                
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Contact Info (기존 좌측 정보) */}
                    <div className="space-y-4">
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:border-red-500/50 transition-all duration-300">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-red-600/20 rounded-lg">
                                    <Mail className="text-red-400" size={20} />
                                </div>
                                <div>
                                    <h3 className="text-red-400 mb-1">Email</h3>
                                    <p className="text-gray-300 text-sm">your.email@example.com</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:border-green-500/50 transition-all duration-300">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-600/20 rounded-lg">
                                    <Github className="text-green-400" size={20} />
                                </div>
                                <div>
                                    <h3 className="text-green-400 mb-1">Github</h3>
                                    <p className="text-gray-300 text-sm">github.com/yourusername</p>
                                </div>
                            </div>
                        </div>
                        
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:border-yellow-500/50 transition-all duration-300">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-yellow-600/20 rounded-lg">
                                    <Linkedin className="text-yellow-400" size={20} />
                                </div>
                                <div>
                                    <h3 className="text-yellow-400 mb-1">LinkedIn</h3>
                                    <p className="text-gray-300 text-sm">linkedin.com/in/yourprofile</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Contact Form (방명록 남기기) */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                        <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                            <MessageSquare size={20}/> 방명록 남기기
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm mb-2 text-gray-300">
                                    이름 <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white text-sm"
                                    placeholder="홍길동"
                                />
                            </div>
                            
                            <div>
                                <label htmlFor="email" className="block text-sm mb-2 text-gray-300">
                                    이메일 (선택)
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white text-sm"
                                    placeholder="email@example.com"
                                />
                            </div>
                            
                            <div>
                                <label htmlFor="message" className="block text-sm mb-2 text-gray-300">
                                    메시지 <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={3}
                                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white resize-none text-sm"
                                    placeholder="방명록을 남겨주세요..."
                                />
                            </div>
                            
                            <button
                                type="submit"
                                disabled={isSubmitting} // 제출 중일 때 버튼 비활성화
                                className="w-full px-6 py-2.5 bg-gradient-to-r from-red-600 to-green-600 rounded-lg hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300 flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send size={16} />
                                {isSubmitting ? '등록 중...' : '방명록 남기기'}
                            </button>
                        </form>
                    </div>
                    
                    {/* Guestbook List (방명록 목록 표시 카드) */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                        <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                            <MessageSquare size={20}/> 방명록 목록
                        </h3>
                        <div className="h-[400px] overflow-y-auto space-y-4 pr-2 custom-scrollbar"> {/* 목록을 스크롤 가능하게 처리 */}
                            {isLoading ? (
                                <p className="text-gray-400 text-center">목록을 불러오는 중...</p>
                            ) : guestbookEntries.length > 0 ? (
                                guestbookEntries.map(entry => (
                                    <GuestbookCard 
                                        key={entry._id} 
                                        _id={entry._id} 
                                        name={entry.name} 
                                        message={entry.message} 
                                        createdAt={entry.createdAt} 
                                        email={entry.email} 
                                    />
                                ))
                            ) : (
                                <p className="text-gray-400 text-center">아직 방명록이 없습니다.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            
        </section>
        
    );
}