import React, { useState } from 'react';
import { ApplicationForm } from './components/ApplicationForm';
import { Home } from './components/Home';
import { Search } from './components/Search';
import { MyClubs } from './components/MyClubs';
import { MyPage } from './components/MyPage';

export type PageType = 'home' | 'application' | 'search' | 'clubs' | 'mypage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const navigateTo = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <>
      {currentPage === 'home' && <Home onNavigate={navigateTo} />}
      {currentPage === 'application' && <ApplicationForm onBack={() => navigateTo('home')} />}
      {currentPage === 'search' && <Search onNavigate={navigateTo} />}
      {currentPage === 'clubs' && <MyClubs onNavigate={navigateTo} />}
      {currentPage === 'mypage' && <MyPage onNavigate={navigateTo} />}
    </>
  );
}
