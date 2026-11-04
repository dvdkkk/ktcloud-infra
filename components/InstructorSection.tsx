import React, { useRef, useState, useEffect } from 'react';
import { Briefcase, Award, GraduationCap, Building2, School, Star, Users } from 'lucide-react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const Reveal: React.FC<RevealProps> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export const InstructorSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const instructorImgUrl = "https://postfiles.pstatic.net/MjAyNjExMDRfMjY5/MDAxNzkzNzc5Mjc2OTQ3.MuwfYeZHqUVquWbTvZbKnDiYzBZ-mBkpj6Dqpqg7bzog.hZ-Jv7Zq0kX_3f2zNsrOP4BTzWOwr2_7rikik4uuStsg.PNG/kbt_teacher1.png?type=w966";

  const satisfactionScores = [
    { label: '전반적 만족도', score: '4.9', highlight: false },
    { label: '훈련내용', score: '4.9', highlight: false },
    { label: '훈련교사', score: '5', highlight: true, note: '5.0 만점' },
    { label: '훈련방법', score: '4.8', highlight: false },
    { label: '시설장비', score: '4.6', highlight: false },
    { label: '행정서비스', score: '4.9', highlight: false },
    { label: '취업지원', score: '4.7', highlight: false },
  ];

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      <div className="container mx-auto px-4 relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-red-600 mb-4">
              <GraduationCap size={14} />
              <span className="text-xs font-bold tracking-wide uppercase">Instructor</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              탄탄한 기술과<br />
              <span className="text-red-600">경험을 지닌 전문 강사</span>
            </h2>
          </div>
        </Reveal>

        <div className="max-w-5xl mx-auto bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl">
          {/* 강사 기본 정보 */}
          <div className="text-center mb-10">
            {!imgError ? (
              <img 
                src={instructorImgUrl} 
                alt="김범택 강사" 
                className="w-36 h-36 rounded-full mx-auto mb-4 object-cover border-2 border-red-600/50 shadow-xl" 
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-36 h-36 rounded-full mx-auto mb-4 bg-zinc-800 border-2 border-red-600/50 shadow-xl flex items-center justify-center">
                <GraduationCap size={54} className="text-red-500" />
              </div>
            )}
            <h3 className="text-2xl md:text-3xl font-black text-white">
              김범택 <span className="text-red-500 text-lg md:text-xl font-bold">| 강사</span>
            </h3>
            <p className="text-zinc-300 font-semibold text-sm sm:text-base mt-1.5">
              클라우드 구축 및 컨설팅 전문가
            </p>
          </div>
          
          {/* 전문 기술 태그 */}
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-10">
            {['클라우드 엔지니어링', '보안', '가상화', '인공지능'].map(skill => (
              <span key={skill} className="bg-zinc-800/90 border border-zinc-700/60 text-zinc-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide shadow-sm">
                {skill}
              </span>
            ))}
          </div>

          {/* 수강생 만족도 평가 결과 섹션 */}
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-5 sm:p-7 mb-10 shadow-lg">
            {/* 요약 헤더 */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-red-600/10 border border-red-600/30 text-red-500 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                  <span>수강생 만족도 평가 결과</span>
                </div>
                <div className="text-sm sm:text-base text-zinc-300 font-medium">
                  총 수강 인원은 <strong className="text-white font-bold">26명</strong>이며, 평균만족도는 <strong className="text-yellow-400 font-black">4.9점</strong>입니다.
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-zinc-500" />
                  <span>총 평가인원은 <strong>23명</strong>이며 평가참여율은 <strong>88.5%</strong>입니다.</span>
                </p>
              </div>

              <div className="flex items-center gap-3 bg-zinc-900/90 px-4 py-3 rounded-xl border border-zinc-700/50 self-start md:self-auto shrink-0 shadow-inner">
                <div className="text-right">
                  <p className="text-[11px] font-bold text-zinc-400">평균 만족도</p>
                  <p className="text-xs text-zinc-500">5.0 만점 기준</p>
                </div>
                <div className="flex items-baseline gap-1 pl-3 border-l border-zinc-800">
                  <span className="text-2xl sm:text-3xl font-black text-yellow-400">4.9</span>
                  <span className="text-zinc-500 text-xs font-bold">/ 5.0</span>
                </div>
              </div>
            </div>

            {/* 항목별 만족도 평가 테이블/그리드 */}
            <div className="pt-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
                {satisfactionScores.map((item) => (
                  <div
                    key={item.label}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      item.highlight
                        ? 'bg-red-950/20 border-red-500/40 shadow-sm shadow-red-500/10'
                        : 'bg-zinc-900/60 border-zinc-800/80 hover:border-zinc-700'
                    }`}
                  >
                    <span className="block text-[11px] sm:text-xs text-zinc-400 font-medium mb-1 truncate" title={item.label}>
                      {item.label}
                    </span>
                    <div className="flex items-center justify-center gap-1">
                      <span className={`text-lg sm:text-xl font-black ${item.highlight ? 'text-red-400' : 'text-white'}`}>
                        {item.score}
                      </span>
                    </div>
                    {item.note && (
                      <span className="inline-block mt-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-600 text-white">
                        {item.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 경력 및 강의 이력 그리드 */}
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 border-t border-zinc-800 pt-8 sm:pt-10">
            {/* 주요경력 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80">
              <div className="flex items-center gap-2 mb-4 text-white">
                <Briefcase size={20} className="text-red-500" />
                <h4 className="text-lg font-bold">주요경력</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-red-500 font-bold text-xs uppercase tracking-wider mb-2">현재 (現)</p>
                  <ul className="text-zinc-300 text-sm space-y-1.5">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">·</span>
                      <span>(現) kt Cloud 클라우드 인프라 전임강의</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">·</span>
                      <span>(現) 클라우드분야 컨설팅 및 구축강의 프리랜서</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-zinc-800/60">
                  <p className="text-zinc-400 font-bold text-xs uppercase tracking-wider mb-2">이전 (前)</p>
                  <ul className="text-zinc-400 text-sm space-y-1.5">
                    <li className="flex items-start gap-2">
                      <span className="text-zinc-500 font-bold">·</span>
                      <span>(前) kt Cloud 클라우드 인프라 전임강의 (1회차,4회차)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-zinc-500 font-bold">·</span>
                      <span>(前) 하니웰 코리아 네트워크 보안 구축 및 운영</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-zinc-500 font-bold">·</span>
                      <span>(前) 시스코코리아 무선라우터 개발 및 최적화</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-zinc-500 font-bold">·</span>
                      <span>(前) 글로벌널리지 네트워크㈜ 네트워크, 서버, 가상화</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 강의 경력 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80">
              <div className="flex items-center gap-2 mb-4 text-white">
                <Award size={20} className="text-red-500" />
                <h4 className="text-lg font-bold">강의 경력</h4>
              </div>
              <ul className="text-zinc-300 text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>[IITP 혁신성장 인재 양성사업] 클라우드 강의</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>[한국폴리텍대학] 하이테크 프로젝트 진행</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>K-Software Empowerment BootCamp(KSEB)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>AWS 클라우드엔지니어링</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span>SK텔레콤, 신한 등 기업 재직자 강의</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">·</span>
                  <span className="text-zinc-400 text-xs">이외 다수 클라우드, 보안 관련 강의</span>
                </li>
              </ul>
            </div>

            {/* 기업 강의 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80">
              <div className="flex items-center gap-2 mb-4 text-white">
                <Building2 size={20} className="text-red-500" />
                <h4 className="text-lg font-bold">기업 강의</h4>
              </div>
              <div className="space-y-2 text-zinc-300 text-sm">
                <ul className="space-y-1.5">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">·</span>
                    <span>[KaKao] Kakao 클라우드 엔지니어링 과정</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">·</span>
                    <span>[신세계아이엔씨] 클라우드 강의</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">·</span>
                    <span>[CJ올리브네트웍스] 클라우드 강의</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">·</span>
                    <span>aws, 컨테이너, 쿠버네티스 강의</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 대학 강의 */}
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800/80">
              <div className="flex items-center gap-2 mb-4 text-white">
                <School size={20} className="text-red-500" />
                <h4 className="text-lg font-bold">대학 강의</h4>
              </div>
              <div className="space-y-2 text-zinc-300 text-sm">
                <p className="leading-relaxed">
                  · 강원대, 계명대, 전남대, 경기대, 아주대, 성균관대 등
                </p>
                <p className="text-zinc-400 text-xs mt-1">
                  · 클라우드 강의
                </p>
              </div>
            </div>
          </div>

          <p className="text-zinc-500 text-xs mt-8 text-center">
            ※ 운영상의 이유로 강사가 변경될 수 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
};
