import React, { useState } from 'react';
import { ArrowLeft, Info, User, ShieldCheck, FileQuestion, Link as LinkIcon, Plus, ChevronDown, Clock, Send } from 'lucide-react';

interface ApplicationFormProps {
  onBack: () => void;
}

export function ApplicationForm({ onBack }: ApplicationFormProps) {
  return (
    <div className="bg-background min-h-screen font-sans text-on-surface pb-[100px]">
      <TopAppBar onBack={onBack} />
      <main className="w-full max-w-5xl mx-auto mt-16 px-4 py-4 md:py-8">
        <ClubHeader />
        <ProgressIndicator />
        <form className="grid grid-cols-1 md:grid-cols-12 gap-6" onSubmit={(e) => e.preventDefault()}>
          <PersonalInfo />
          <AdditionalQuestions />
        </form>
      </main>
      <StickyFooter />
    </div>
  );
}

function TopAppBar({ onBack }: { onBack: () => void }) {
  return (
    <header className="flex justify-between items-center px-4 md:px-margin-mobile h-16 w-full fixed top-0 z-50 bg-surface shadow-sm border-b border-surface-container-high/50">
      <div className="flex items-center gap-3">
        <button 
          type="button"
          onClick={onBack}
          className="text-on-surface-variant hover:opacity-80 active:scale-95 transition-all outline-none p-1 rounded-full"
        >
          <ArrowLeft size={24} />
        </button>
        <span className="text-xl font-bold text-primary">동아리 가입 신청서</span>
      </div>
      <button className="text-primary hover:opacity-80 active:scale-95 transition-all outline-none p-1 rounded-full">
        <Info size={24} />
      </button>
    </header>
  );
}

function ClubHeader() {
  return (
    <section className="py-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
      <div className="relative w-24 h-24 rounded-2xl overflow-hidden shadow-sm shrink-0 bg-surface border border-outline-variant/30 flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?q=80&w=200&auto=format&fit=crop" 
          alt="Club Logo" 
          className="w-full h-full object-cover" 
        />
      </div>
      <div className="flex-grow">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-primary-container text-white px-2.5 py-0.5 rounded-full text-xs font-semibold shadow-sm">🚀 IT / 스타트업</span>
          <span className="text-text-secondary text-xs font-semibold">2024년 1학기</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1 tracking-tight">Nexus Innovation Hub</h1>
        <p className="text-text-secondary text-sm md:text-base">차세대 학생 창업가와 개발자를 육성하는 커뮤니티입니다.</p>
      </div>
    </section>
  );
}

function ProgressIndicator() {
  return (
    <div className="flex gap-2 mb-8">
      <div className="h-1.5 w-8 bg-primary-container rounded-full transition-all duration-500 shadow-sm"></div>
      <div className="h-1.5 w-8 bg-surface-container-high rounded-full"></div>
      <div className="h-1.5 w-8 bg-surface-container-high rounded-full"></div>
    </div>
  );
}

function PersonalInfo() {
  return (
    <div className="md:col-span-5 space-y-6">
      <div className="bg-surface p-6 rounded-2xl shadow-sm border border-outline-variant/50">
        <h2 className="text-lg font-semibold text-primary mb-6 flex items-center gap-2">
          <User size={20} className="text-primary" />
          개인 정보
        </h2>
        <div className="space-y-4">
          <div className="group">
            <label className="block text-sm font-medium text-on-primary-container mb-1.5 ml-1">성명</label>
            <input type="text" placeholder="이름을 입력하세요" className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all placeholder-outline" required />
          </div>
          <div className="group">
            <label className="block text-sm font-medium text-on-primary-container mb-1.5 ml-1">학과 / 전공</label>
            <input type="text" placeholder="예: 컴퓨터공학과" className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all placeholder-outline" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="group">
               <label className="block text-sm font-medium text-on-primary-container mb-1.5 ml-1">학번</label>
               <input type="text" placeholder="2024XXXX" className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all placeholder-outline" required />
            </div>
            <div className="group">
               <label className="block text-sm font-medium text-on-primary-container mb-1.5 ml-1">학년</label>
               <div className="relative">
                 <select className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all appearance-none cursor-pointer text-on-surface">
                   <option>1학년</option>
                   <option>2학년</option>
                   <option>3학년</option>
                   <option>4학년</option>
                 </select>
                 <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none" size={16} />
               </div>
            </div>
          </div>
          <div className="group">
            <label className="block text-sm font-medium text-on-primary-container mb-1.5 ml-1">연락처</label>
            <input type="tel" placeholder="010-0000-0000" className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all placeholder-outline" required />
          </div>
        </div>
      </div>
      
      {/* Privacy Notice Info Box */}
      <div className="bg-[#E0F7FA] p-4 rounded-xl border border-[#B2EBF2] flex gap-3 items-start">
        <ShieldCheck className="text-secondary shrink-0 mt-0.5" size={18} />
        <p className="text-xs font-semibold text-secondary leading-relaxed">
          작성하신 정보는 모집 목적으로만 운영진과 공유되며, 선발 과정이 끝난 후 삭제됩니다.
        </p>
      </div>
    </div>
  );
}

function AdditionalQuestions() {
  const [motivationText, setMotivationText] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  
  const skills = ["개발", "디자인", "마케팅", "기획"];
  
  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  return (
    <div className="md:col-span-7 space-y-6">
      <div className="bg-surface p-6 rounded-2xl shadow-sm border border-outline-variant/50">
        <h2 className="text-lg font-semibold text-primary mb-6 flex items-center gap-2">
          <FileQuestion size={20} className="text-primary" />
          추가 질문
        </h2>
        <div className="space-y-6">
          <div className="group">
            <label className="block text-sm font-medium text-on-primary-container mb-1.5 ml-1">지원 동기가 무엇인가요? (최대 500자)</label>
            <textarea 
              rows={4}
              maxLength={500}
              placeholder="지원 동기와 본 동아리를 통해 이루고 싶은 목표를 작성해 주세요..." 
              value={motivationText}
              onChange={(e) => setMotivationText(e.target.value)}
              className="w-full p-4 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all resize-none placeholder-outline"
            />
            <div className={`text-right mt-1.5 text-xs font-semibold ${motivationText.length >= 500 ? 'text-error' : 'text-outline'}`}>
              {motivationText.length} / 500
            </div>
          </div>
          
          <div className="group">
            <label className="block text-sm font-medium text-on-primary-container mb-1.5 ml-1">관련 경험 또는 포트폴리오 링크</label>
            <div className="relative">
              <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline" size={18} />
              <input type="url" placeholder="https://github.com/사용자이름 또는 LinkedIn" className="w-full h-12 pl-11 pr-4 rounded-xl border border-outline-variant bg-surface text-sm focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all placeholder-outline" />
            </div>
          </div>
          
          <div className="group">
            <label className="block text-sm font-medium text-on-primary-container mb-2 ml-1">팀에 기여할 수 있는 보유 기술은 무엇인가요?</label>
            <div className="flex flex-wrap gap-2.5 mt-2">
              {skills.map(skill => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary-container ${
                    selectedSkills.includes(skill)
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-surface border border-outline-variant text-text-secondary hover:border-primary hover:text-primary'
                  }`}
                >
                  {skill}
                </button>
              ))}
              <button type="button" className="px-4 py-2 rounded-full border border-dashed border-outline-variant bg-surface text-text-secondary text-sm font-medium flex items-center gap-1 hover:border-primary hover:text-primary transition-all outline-none focus-visible:ring-2 focus-visible:ring-primary-container">
                <Plus size={16} /> 기타 추가
              </button>
            </div>
          </div>

          <div className="group">
            <label className="block text-sm font-medium text-on-primary-container mb-3 ml-1">3월 15일-16일 면접 참여가 가능하신가요?</label>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-2 ml-1">
              <label className="flex items-center gap-2.5 cursor-pointer group/radio">
                <input type="radio" name="availability" className="w-5 h-5 text-primary-container border-outline-variant focus:ring-primary-container cursor-pointer" />
                <span className="text-sm font-medium text-on-surface group-hover/radio:text-primary-container transition-colors">네, 가능합니다</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer group/radio">
                <input type="radio" name="availability" className="w-5 h-5 text-primary-container border-outline-variant focus:ring-primary-container cursor-pointer" />
                <span className="text-sm font-medium text-on-surface group-hover/radio:text-primary-container transition-colors">일정 조율 필요</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Almost Done Bento Block */}
      <div className="relative overflow-hidden rounded-2xl bg-primary text-white p-7 flex flex-col justify-between min-h-[160px] shadow-lg">
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <h3 className="text-lg font-bold mb-2">거의 다 됐어요!</h3>
          <p className="text-sm text-white/90 max-w-[85%] leading-relaxed font-medium">
            제출 후 확인 메일이 발송되며, '내 동아리'에서 상태를 확인할 수 있습니다.
          </p>
        </div>
        <div className="flex items-center gap-2 relative z-10 mt-5 opacity-90">
          <Clock size={16} />
          <span className="text-xs font-semibold">지원 마감일: 2024년 3월 10일</span>
        </div>
      </div>
    </div>
  );
}

function StickyFooter() {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-surface/95 backdrop-blur-md px-4 py-4 z-50 shadow-[0px_-8px_24px_rgba(15,23,42,0.08)] border-t border-outline-variant/30">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-6 pb-safe">
        <div className="hidden md:block">
          <p className="text-sm font-bold text-text-secondary">Nexus Innovation Hub 지원서</p>
          <p className="text-xs font-bold text-primary-container mt-1">모든 필수 항목을 확인해 주세요</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-[1] md:flex-initial px-6 h-12 rounded-xl border border-outline-variant text-on-surface font-semibold text-sm hover:bg-surface-container transition-colors active:scale-95 bg-surface outline-none focus-visible:ring-2 focus-visible:ring-primary-container">
            임시 저장
          </button>
          <button className="flex-[2] md:flex-initial px-8 h-12 rounded-xl bg-primary text-white font-bold text-sm shadow-md shadow-primary/20 hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-primary-container">
            지원서 제출
            <Send size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
