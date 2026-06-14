import React, { useState } from 'react';
import { Component, Bell, Search as SearchIcon, X, ChevronRight, Heart, MessageSquare } from 'lucide-react';
import { BottomNavBar } from './BottomNavBar';
import type { PageType } from '../App';

interface SearchProps {
  onNavigate: (page: PageType) => void;
}

export function Search({ onNavigate }: SearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const recentSearches = ['앱 개발 프로젝트', '경영학회', '기타 연주', '수도권 연합'];

  return (
    <div className="bg-background min-h-screen font-sans text-on-surface pb-[100px]">
      <header className="flex justify-between items-center px-4 md:px-max-width-content h-16 w-full fixed top-0 z-50 bg-surface shadow-sm border-b border-surface-container-high/50 max-w-max-width-content mx-auto left-0 right-0">
        <div className="flex items-center gap-2">
          <Component className="text-primary w-7 h-7" />
          <h1 className="text-2xl font-bold text-primary tracking-tight">Campus Connect</h1>
        </div>
        <button className="relative hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200 outline-none p-1 rounded-full">
          <Bell className="text-on-surface-variant" size={24} />
        </button>
      </header>

      <main className="pt-20 pb-24 max-w-max-width-content mx-auto px-4">
        {/* Search Input */}
        <section className="mt-4 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">검색</h2>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <SearchIcon className="text-outline group-focus-within:text-primary transition-colors" size={20} />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="동아리명, 활동 내용, 해시태그 검색" 
              className="w-full pl-12 pr-4 py-4 bg-surface border-2 border-outline-variant rounded-xl focus:ring-2 focus:ring-primary-container focus:border-primary transition-all text-sm outline-none shadow-sm placeholder:text-outline"
            />
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Recent Searches */}
          <div className="md:col-span-4 bg-surface p-5 rounded-2xl shadow-sm border border-outline-variant/30 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-on-surface">최근 검색어</h3>
              <button className="text-xs font-semibold text-text-secondary hover:text-primary transition-colors">모두 지우기</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term, i) => (
                <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container rounded-full group cursor-pointer hover:bg-surface-variant transition-colors">
                  <span className="text-sm font-medium text-on-surface-variant">{term}</span>
                  <X size={14} className="text-outline group-hover:text-error transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Categories */}
          <div className="md:col-span-8">
            <h3 className="text-lg font-semibold text-on-surface mb-4 px-1">추천 카테고리</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: '🚀', label: 'IT/창업' },
                { icon: '🎨', label: '디자인' },
                { icon: '🤝', label: '사회공헌' },
                { icon: '📈', label: '경영/투자' },
                { icon: '🗣️', label: '언어/토론' },
                { icon: '📸', label: '예술/미디어' },
                { icon: '⚽', label: '스포츠' },
                { icon: '⛺', label: '여행/취미' }
              ].map((cat, i) => (
                <button key={i} className="flex flex-col items-center justify-center p-6 bg-surface rounded-2xl border border-outline-variant/30 shadow-sm hover:border-primary hover:shadow-md transition-all active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-primary-container">
                  <span className="text-2xl mb-2">{cat.icon}</span>
                  <span className="text-sm font-semibold text-on-surface">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Trending Posts */}
        <section className="mt-10">
          <h3 className="text-lg font-semibold text-on-surface mb-4 px-1">지금 뜨는 게시글</h3>
          <div className="space-y-3">
            <TrendingPost 
              tag="#경험담"
              title="비전공자 개발 동아리 합격 꿀팁 공유합니다 (포트폴리오 포함)"
              likes={128}
              comments={45}
            />
            <TrendingPost 
              tag="#질문"
              title="이번주 강남역 근처에서 모각코 하실 분 계신가요?"
              likes={32}
              comments={12}
            />
          </div>
        </section>
      </main>

      <BottomNavBar current="search" onNavigate={onNavigate} />
    </div>
  );
}

function TrendingPost({ tag, title, likes, comments }: { tag: string, title: string, likes: number, comments: number }) {
  return (
    <div className="p-4 bg-surface rounded-2xl border border-outline-variant/30 flex flex-col md:flex-row md:items-center justify-between hover:bg-surface-container transition-colors cursor-pointer group">
      <div className="flex flex-col mb-3 md:mb-0">
        <span className="text-xs font-bold text-primary mb-1">{tag}</span>
        <h5 className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors">{title}</h5>
      </div>
      <div className="flex items-center gap-4 text-text-secondary">
        <div className="flex items-center gap-1.5">
          <Heart size={16} />
          <span className="text-xs font-semibold">{likes}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <MessageSquare size={16} />
          <span className="text-xs font-semibold">{comments}</span>
        </div>
      </div>
    </div>
  );
}
