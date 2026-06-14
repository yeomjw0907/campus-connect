import React from 'react';
import { Home, Search, Users, User } from 'lucide-react';
import type { PageType } from '../App';

interface BottomNavBarProps {
  current: string;
  onNavigate?: (page: PageType) => void;
}

export function BottomNavBar({ current, onNavigate }: BottomNavBarProps) {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-safe h-20 bg-surface shadow-[0px_-8px_24px_rgba(15,23,42,0.06)] rounded-t-2xl border-t border-surface-container-high/30 max-w-max-width-content mx-auto right-0">
      <NavItem 
        icon={<Home size={24} className={current === 'home' ? 'fill-primary-container' : ''} />} 
        label="홈" 
        active={current === 'home'} 
        onClick={() => onNavigate?.('home')}
      />
      <NavItem 
        icon={<Search size={24} className={current === 'search' ? 'text-primary' : ''} />} 
        label="검색" 
        active={current === 'search'} 
        onClick={() => onNavigate?.('search')}
      />
      <NavItem 
        icon={<Users size={24} className={current === 'clubs' ? 'fill-primary' : ''} />} 
        label="내 동아리" 
        active={current === 'clubs'} 
        onClick={() => onNavigate?.('clubs')}
      />
      <NavItem 
        icon={<User size={24} className={current === 'mypage' ? 'fill-primary' : ''} />} 
        label="마이페이지" 
        active={current === 'mypage'} 
        onClick={() => onNavigate?.('mypage')}
      />
    </nav>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center px-4 py-2 rounded-xl transition-all active:scale-90 outline-none ${
        active 
          ? 'bg-secondary-container/30 text-primary font-bold' 
          : 'text-on-surface-variant hover:bg-surface-container-low font-medium'
      }`}
    >
      {icon}
      <span className="text-[11px] mt-1 tracking-wide">{label}</span>
    </button>
  );
}
