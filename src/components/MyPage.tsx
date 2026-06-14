import React from 'react';
import { Component, Bell, Edit2, FileText, Users, Bookmark, ChevronRight, Settings, HelpCircle, Megaphone } from 'lucide-react';
import { BottomNavBar } from './BottomNavBar';
import type { PageType } from '../App';

interface MyPageProps {
  onNavigate: (page: PageType) => void;
}

export function MyPage({ onNavigate }: MyPageProps) {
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

      <main className="pt-20 pb-24 max-w-5xl mx-auto px-4">
        {/* Profile Section */}
        <section className="mb-6">
          <div className="bg-surface p-6 md:p-8 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
            
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface shadow-md bg-surface-container-high">
                <img 
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200" 
                  alt="User Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-0 bg-primary p-2 rounded-full text-white shadow-lg border-2 border-surface hover:opacity-90 active:scale-90 transition-all outline-none">
                <Edit2 size={14} />
              </button>
            </div>
            
            <div className="flex-1 text-center md:text-left z-10 w-full">
              <h2 className="text-2xl font-bold text-text-primary mb-1">김민준</h2>
              <p className="text-sm font-medium text-text-secondary">한국대학교 · 경영학과 3학년</p>
              
              <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1.5 rounded-full text-xs font-bold leading-none">#창업_관심</span>
                <span className="bg-surface-container text-on-surface-variant px-3 py-1.5 rounded-full text-xs font-bold leading-none">#기획자</span>
              </div>
            </div>
          </div>
        </section>

        {/* Activity Summary Bento */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <ActivityCard 
            icon={<FileText size={20} />} 
            label="신청 중인 동아리" 
            value="3" 
            color="text-primary" 
          />
          <ActivityCard 
            icon={<Users size={20} />} 
            label="활동 중인 동아리" 
            value="2" 
            color="text-success" 
          />
          <ActivityCard 
            icon={<Bookmark size={20} />} 
            label="스크랩한 행사" 
            value="12" 
            color="text-warning" 
          />
        </section>

        {/* Menus */}
        <section className="space-y-4">
          <div className="bg-surface rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
            <div className="p-4 border-b border-outline-variant/20 bg-surface-container-lowest">
              <h3 className="text-sm font-bold text-text-primary">활동 및 관리</h3>
            </div>
            
            <MenuLink icon={<FileText size={20} />} label="내 지원 현황" iconBg="bg-primary-container/10 text-primary" />
            <MenuLink icon={<Bookmark size={20} />} label="북마크한 행사" iconBg="bg-secondary-container/30 text-secondary" />
            <MenuLink icon={<Settings size={20} />} label="계정 설정" iconBg="bg-surface-container text-text-secondary" />
          </div>

          <div className="bg-surface rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden">
            <MenuLink icon={<Megaphone size={20} />} label="공지사항" iconBg="bg-surface-container text-text-secondary" />
            <MenuLink icon={<HelpCircle size={20} />} label="고객 센터" iconBg="bg-surface-container text-text-secondary" />
          </div>

          <button className="w-full mt-6 p-4 text-error text-sm font-bold hover:bg-error-container/30 rounded-2xl transition-colors outline-none focus-visible:ring-2 focus-visible:ring-error active:scale-[0.98]">
            로그아웃
          </button>
        </section>
      </main>

      <BottomNavBar current="mypage" onNavigate={onNavigate} />
    </div>
  );
}

function ActivityCard({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) {
  return (
    <div className="bg-surface p-5 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col justify-between">
      <div className={`flex items-center gap-2 mb-4 ${color}`}>
        {icon}
        <span className="text-xs font-bold text-on-surface">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold text-text-primary">{value}</span>
        <span className="text-sm font-medium text-text-secondary">{label.includes('행사') ? '건' : '개'}</span>
      </div>
    </div>
  );
}

function MenuLink({ icon, label, iconBg }: { icon: React.ReactNode, label: string, iconBg: string }) {
  return (
    <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container/50 transition-colors group outline-none focus-visible:bg-surface-container border-b last:border-b-0 border-outline-variant/10 cursor-pointer">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-active:scale-95 ${iconBg}`}>
          {icon}
        </div>
        <span className="text-sm font-semibold text-on-surface">{label}</span>
      </div>
      <ChevronRight size={20} className="text-outline group-hover:translate-x-1 transition-transform" />
    </button>
  );
}
