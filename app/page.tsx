'use client';

import { useState } from 'react';

import { Applayout, MobileStep } from './components/layout/AppLayout';
import { DesktopHeader } from './components/layout/DesktopHeader';
import { MobileHeader } from './components/layout/MobileHeader';
import { Sidebar } from './components/layout/Sidebar';
import { MemoEditor } from './components/memo/MemoEditor';
import { MemoList } from './components/memo/MemoList';

export default function Home() {
  const [activeStep, setActiveStep] = useState<MobileStep>('folders');
  return (
    <Applayout
      activeStep={activeStep}
      sidebar={<Sidebar />}
      desktopHeader={<DesktopHeader />}
      mobileHeader={<MobileHeader />}
      memoList={<MemoList />}
      memoEditor={<MemoEditor />}
    />
  );
}
