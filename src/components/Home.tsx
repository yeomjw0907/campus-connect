import React, { useState } from 'react';
import { Bell, MoreHorizontal, Heart, Bookmark, Component } from 'lucide-react';
import { BottomNavBar } from './BottomNavBar';
import type { PageType } from '../App';

interface HomeProps {
  onNavigate: (page: PageType) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const [activeFilter, setActiveFilter] = useState('전체 학교');
  const [activeCategory, setActiveCategory] = useState('인기');

  const categories = [
    { id: '인기', icon: '🔥', label: '인기' },
    { id: 'IT/창업', icon: '🚀', label: 'IT/창업' },
    { id: '소셜/친목', icon: '🤝', label: '소셜/친목' },
    { id: '투자/경제', icon: '📈', label: '투자/경제' },
    { id: '디자인/예술', icon: '🎨', label: '디자인/예술' },
    { id: '스포츠', icon: '⚽', label: '스포츠' },
    { id: '스터디', icon: '📚', label: '스터디' },
    { id: '어학/글로벌', icon: '🌎', label: '어학/글로벌' },
  ];

  return (
    <div className="bg-background min-h-screen font-sans text-on-surface pb-[100px]">
      <header className="flex justify-between items-center px-4 md:px-max-width-content h-16 w-full fixed top-0 z-50 bg-surface shadow-sm border-b border-surface-container-high/50 max-w-max-width-content mx-auto left-0 right-0">
        <div className="flex items-center gap-2">
          <Component className="text-primary w-7 h-7" />
          <h1 className="text-2xl font-bold text-primary tracking-tight">Campus Connect</h1>
        </div>
        <button className="relative hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200 outline-none p-1 rounded-full">
          <Bell className="text-on-surface-variant" size={24} />
          <span className="absolute top-1 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
        </button>
      </header>

      <main className="pt-20 pb-24 max-w-max-width-content mx-auto">
        {/* University Filter Section */}
        <section className="px-4 mb-6">
          <div className="flex gap-2 p-1 bg-surface-container-low rounded-xl w-fit">
            <button 
              onClick={() => setActiveFilter('전체 학교')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 outline-none ${activeFilter === '전체 학교' ? 'bg-surface text-primary shadow-sm' : 'text-text-secondary hover:bg-surface-container/50'}`}
            >
              전체 학교
            </button>
            <button 
              onClick={() => setActiveFilter('내 학교')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 outline-none ${activeFilter === '내 학교' ? 'bg-surface text-primary shadow-sm' : 'text-text-secondary hover:bg-surface-container/50'}`}
            >
              내 학교
            </button>
          </div>
        </section>

        {/* Category Horizontal Scrolling */}
        <section className="mb-8 overflow-hidden">
          <div className="flex overflow-x-auto hide-scrollbar gap-3 px-4 pb-2 -mx-4 sm:mx-0">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-primary-container ${
                  activeCategory === cat.id 
                    ? 'bg-primary-container text-white border border-primary-container' 
                    : 'bg-surface text-text-secondary border border-outline-variant hover:bg-surface-container/50'
                }`}
              >
                <span>{cat.icon}</span> {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Feed Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          <FeedCard 
            clubName="데브루프 대학교"
            time="2시간 전"
            category="🚀 IT/창업"
            title="2024 윈터 해커톤: 내일을 만들다"
            desc="개발자와 디자이너가 협력하여 실제 캠퍼스 문제를 해결하는 대표 행사에 참여하세요. 총 상금 500만원."
            likes={124}
            image="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800"
            logoBg="bg-secondary-container"
            onApply={() => onNavigate('application')}
          />
          <FeedCard 
            clubName="캔버스 & 커피"
            time="5시간 전"
            category="🎨 디자인/예술"
            title="전시회: 디지털 수평선"
            desc="전통적 매체와 디지털 유물의 교차점을 탐구하는 학생 작품 전시회입니다. 누구나 관람 가능합니다."
            likes={89}
            image="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=800"
            logoBg="bg-tertiary-fixed-dim"
          />
          <FeedCard 
            clubName="글로벌 커넥트 클럽"
            time="어제"
            category="🤝 소셜/친목"
            title="네트워킹 나이트: 격차 해소"
            desc="전공 선배와 전문 동문을 만나보세요. 모든 참가자에게 피자와 음료가 무료로 제공됩니다."
            likes={256}
            image="https://images.unsplash.com/photo-1523580494112-071dCb92a11d?auto=format&fit=crop&q=80&w=800"
            logoBg="bg-secondary-fixed"
          />
        </section>
      </main>

      <BottomNavBar current="home" onNavigate={onNavigate} />
    </div>
  );
}

interface FeedCardProps {
  clubName: string;
  time: string;
  category: string;
  title: string;
  desc: string;
  likes: number;
  image: string;
  logoBg: string;
  onApply?: () => void;
}

function FeedCard({ clubName, time, category, title, desc, likes, image, logoBg, onApply }: FeedCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <article className="bg-surface rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 flex flex-col hover:-translate-y-1 hover:shadow-md transition-all duration-300">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full ${logoBg} flex items-center justify-center overflow-hidden border border-outline-variant/20`}>
            {/* Generic placeholder for logo */}
            <span className="font-bold text-lg opacity-60">{clubName[0]}</span>
          </div>
          <div>
            <h3 className="text-sm text-primary font-bold">{clubName}</h3>
            <p className="text-xs text-text-secondary">{time}</p>
          </div>
        </div>
        <button className="text-outline-variant hover:text-text-secondary transition-colors outline-none p-1 rounded-full">
          <MoreHorizontal size={20} />
        </button>
      </div>
      
      <div className="aspect-square sm:aspect-[4/3] md:aspect-square relative group overflow-hidden bg-surface-container">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute top-4 right-4">
          <span className="bg-surface/90 backdrop-blur-md text-primary text-[11px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm border border-outline-variant/20">
            {category}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h4 className="text-xl font-bold text-on-surface mb-2">{title}</h4>
        <p className="text-sm text-text-secondary line-clamp-2 mb-5 leading-relaxed">{desc}</p>
        
        <div className="flex items-center justify-between pt-4 border-t border-surface-container mt-auto">
          <div className="flex gap-4">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`flex items-center gap-1.5 transition-colors outline-none p-1 -m-1 rounded-full ${isLiked ? 'text-error' : 'text-text-secondary hover:text-primary'}`}
            >
              <Heart size={20} className={isLiked ? "fill-error" : ""} />
              <span className="text-sm font-semibold">{isLiked ? likes + 1 : likes}</span>
            </button>
            <button 
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`flex items-center gap-1.5 transition-colors outline-none p-1 -m-1 rounded-full ${isBookmarked ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}
            >
              <Bookmark size={20} className={isBookmarked ? "fill-primary" : ""} />
            </button>
          </div>
          <button 
            onClick={onApply}
            className="bg-primary-container hover:bg-primary text-white px-6 py-2 rounded-xl text-sm font-bold shadow-sm transition-all active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            지원하기
          </button>
        </div>
      </div>
    </article>
  );
}
