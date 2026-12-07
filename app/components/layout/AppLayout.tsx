import { ReactNode } from 'react';

import styles from './AppLayout.module.scss';

export type MobileStep = 'folders' | 'list' | 'editor';

type AppLayoutProps = {
  isSidebarOpen: boolean;
  sidebar: ReactNode;
  desktopHeader: ReactNode;
  mobileHeader: ReactNode;
  memoList: ReactNode;
  memoEditor: ReactNode;
  activeStep: MobileStep;
};

export function Applayout({
  isSidebarOpen,
  sidebar,
  desktopHeader,
  mobileHeader,
  memoList,
  memoEditor,
  activeStep,
}: AppLayoutProps) {
  const showRightArea = activeStep === 'list' || activeStep === 'editor';
  return (
    <div className={styles.layout}>
      <div className={styles.mobileHeader}>{mobileHeader}</div>
      <aside
        className={styles.sidebarPane}
        data-active={activeStep === 'folders'}
        data-open={isSidebarOpen}
      >
        {sidebar}
      </aside>
      <div className={styles.rightArea} data-active={showRightArea}>
        <div className={styles.desktopHeader}>{desktopHeader}</div>
        <div className={styles.content}>
          <div
            className={styles.memoListPane}
            data-active={activeStep === 'list'}
          >
            {memoList}
          </div>
          <main
            className={styles.editorPane}
            data-active={activeStep === 'editor'}
          >
            {memoEditor}
          </main>
        </div>
      </div>
    </div>
  );
}
