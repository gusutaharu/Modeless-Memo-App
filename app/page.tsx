'use client';

import { useState } from 'react';

import { MobileStep } from '@/lib/definitions';

import { Applayout } from './components/layout/AppLayout';
import { DesktopHeader } from './components/layout/DesktopHeader';
import { MobileHeader } from './components/layout/MobileHeader';
import { Sidebar } from './components/layout/Sidebar';
import { MemoEditor } from './components/memo/MemoEditor';
import { MemoList } from './components/memo/MemoList';

export default function Home() {
  const [activeStep, setActiveStep] = useState<MobileStep>('folders');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSelectFolder = () => {
    setActiveStep('list');
  };

  const handleOpenEditor = () => {
    setActiveStep('editor');
  };

  const handleBack = () => {
    if (activeStep === 'editor') {
      setActiveStep('list');
    } else if (activeStep === 'list') {
      setActiveStep('folders');
    }
  };
  return (
    <Applayout
      activeStep={activeStep}
      isSidebarOpen={isSidebarOpen}
      sidebar={<Sidebar onSelectFolder={handleSelectFolder} />}
      desktopHeader={
        <DesktopHeader
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={handleSidebarToggle}
        />
      }
      mobileHeader={
        <MobileHeader
          activeStep={activeStep}
          onBack={handleBack}
          onCreateMemo={handleOpenEditor}
        />
      }
      memoList={<MemoList onSelectMemo={handleOpenEditor} />}
      memoEditor={<MemoEditor />}
    />
  );
}
