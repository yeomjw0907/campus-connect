import React from 'react';
import { Component, Bell, Settings, Filter, Check, ChevronRight } from 'lucide-react';
import { BottomNavBar } from './BottomNavBar';
import type { PageType } from '../App';

interface MyClubsProps {
  onNavigate: (page: PageType) => void;
}

export function MyClubs({ onNavigate }: MyClubsProps) {
  return (
    <div className="bg-background min-h-screen font-sans text-on-surface pb-[100px]">
      <header className="flex justify-between items-center px-4 md:px-max-width-content h-16 w-full fixed top-0 z-50 bg-surface shadow-sm border-b border-surface-container-high/50 max-w-max-width-content mx-auto left-0 right-0">
        <div className="flex items-center gap-2">
          <Component className="text-primary w-7 h-7" />
          <h1 className="text-2xl font-bold text-primary tracking-tight">Campus Connect</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="relative hover:opacity-80 transition-opacity active:scale-95 transition-transform duration-200 outline-none p-1 rounded-full">
            <Bell className="text-on-surface-variant" size={24} />
          </button>
          <div className="w-8 h-8 rounded-full bg-primary-container text-white flex items-center justify-center font-bold shadow-sm">
            M
          </div>
        </div>
      </header>

      <main className="pt-20 pb-24 max-w-5xl mx-auto px-4">
        <section className="mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-primary tracking-tight">NexGen Startup Club</h2>
              <p className="text-sm text-text-secondary mt-1 font-medium">관리자 대시보드 • 모집 주기: 2024년 가을 학기</p>
            </div>
            <div className="flex items-center gap-2">
               <span className="text-xs font-semibold text-text-secondary">알림</span>
               <div className="w-10 h-6 bg-primary-container rounded-full relative cursor-pointer shadow-inner">
                 <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm"></div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-8">
            <StatCard label="전체" value="128" color="text-primary" />
            <StatCard label="대기중" value="42" color="text-warning" />
            <StatCard label="면접 예정" value="15" color="text-secondary" />
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-primary">최근 지원자</h3>
            <button className="flex items-center gap-1 text-primary font-semibold text-sm hover:underline outline-none">
              <Filter size={16} />
              필터
            </button>
          </div>

          <div className="space-y-4">
            <ApplicantCard 
              name="김민준" 
              time="2시간 전"
              status="검토 대기"
              statusColors="bg-warning/10 text-warning border-l-warning"
              question="NexGen에 지원하게 된 동기는 무엇인가요?"
              answer='"AI와 핀테크의 접점에 깊은 관심이 있습니다. 이미 세 개의 프로토타입을 제작해 보았고, 열정적인 팀과 함께 이를 확장시켜 나가고 싶습니다..."'
              actions={
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-success text-white py-2 rounded-xl text-sm font-bold shadow-sm active:scale-95 transition-transform hover:opacity-90 outline-none">승인</button>
                  <button className="flex-1 border border-error text-error py-2 rounded-xl text-sm font-bold active:scale-95 transition-transform hover:bg-error/5 outline-none">거절</button>
                </div>
              }
            />

            <ApplicantCard 
              name="박사라" 
              time="5시간 전"
              status="면접 예약됨"
              statusColors="bg-secondary/10 text-secondary border-l-secondary"
              question="본인의 가장 큰 성취는 무엇인가요?"
              answer='"300명 이상이 참여한 교내 해커톤을 기획하고 운영했으며, Google Cloud로부터 스폰서십을 유치하는 성과를 거두었습니다..."'
              actions={
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-success text-white py-2 rounded-xl text-sm font-bold shadow-sm active:scale-95 transition-transform hover:opacity-90 outline-none">확정</button>
                  <button className="px-6 border border-outline-variant text-text-secondary py-2 rounded-xl text-sm font-bold active:scale-95 transition-transform hover:bg-surface-container outline-none">상세보기</button>
                </div>
              }
            />

            <ApplicantCard 
              name="이지훈" 
              time="1일 전"
              status="최종 합격"
              statusColors="bg-success/10 text-success border-l-success"
              question="보유 기술 요약"
              answer="React • Product Design • Python"
              actions={
                 <div className="flex gap-2 mt-4">
                  <button className="flex-1 bg-surface-container-high text-on-surface-variant py-2.5 rounded-xl text-sm font-bold cursor-not-allowed outline-none flex items-center justify-center gap-2">
                    <Check size={16} /> 최종 처리 완료
                  </button>
                </div>
              }
            />
          </div>
        </section>
      </main>

      <BottomNavBar current="clubs" onNavigate={onNavigate} />
    </div>
  );
}

function StatCard({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <div className="bg-surface p-4 rounded-2xl shadow-sm border border-outline-variant/30 text-center flex flex-col justify-center">
      <p className="text-xs font-bold text-text-secondary uppercase mb-1">{label}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

interface ApplicantCardProps {
  name: string;
  time: string;
  status: string;
  statusColors: string;
  question: string;
  answer: string;
  actions: React.ReactNode;
}

function ApplicantCard({ name, time, status, statusColors, question, answer, actions }: ApplicantCardProps) {
  return (
    <div className={`bg-surface p-5 rounded-2xl shadow-sm border border-outline-variant/30 border-l-4 ${statusColors.split(' ').find(c => c.startsWith('border-l-'))}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-on-surface-variant">
            {name[0]}
          </div>
          <div>
            <h4 className="font-bold text-primary">{name}</h4>
            <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mt-1 ${statusColors.replace(/border-l-\S+/, '')}`}>
              {status}
            </span>
          </div>
        </div>
        <p className="text-xs font-semibold text-text-secondary">{time}</p>
      </div>
      
      <div className="bg-surface-container-low p-4 rounded-xl">
        <p className="text-xs font-bold text-on-primary-fixed-variant mb-1.5">{question}</p>
        <p className="text-sm text-on-surface-variant italic leading-relaxed">{answer}</p>
      </div>
      
      {actions}
    </div>
  );
}
