'use client';

import { useState } from 'react';

import { ALL_MEMOS_ID, useMemoState } from '@/hooks/useMemoState';
import { MobileStep } from '@/lib/definitions';

import { Applayout } from './components/layout/AppLayout';
import { DesktopHeader } from './components/layout/DesktopHeader';
import { MobileHeader } from './components/layout/MobileHeader';
import { Sidebar } from './components/layout/Sidebar';
import { MemoEditor } from './components/memo/MemoEditor';
import { MemoList } from './components/memo/MemoList';

export default function Home() {
  const {
    allMemoCount,
    defaultMemoFolder,
    customFolders,
    folders,
    folderCounts,
    selectedFolderId,
    memos,
    setSelectedFolderId,
    selectedMemo,
    selectedMemoId,
    setSelectedMemoId,
    handleCreateFolder,
    handleCreateMemo,
    handleUpdateMemo,
    handleDeleteMemo,
    handleDeleteFolder,
    handleRenameFolder,
    handleMoveMemo,
    searchQuery,
    handleSearchChange,
    handleClearSearch,
  } = useMemoState();

  const selectedFolder =
    selectedFolderId === ALL_MEMOS_ID
      ? null
      : (folders.find((folder) => folder.id === selectedFolderId) ?? null);

  const folderName =
    selectedFolderId === ALL_MEMOS_ID
      ? 'すべてのメモ'
      : (selectedFolder?.name ?? '');

  const [activeStep, setActiveStep] = useState<MobileStep>('folders');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  const handleSidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSelectFolder = (folderId: string) => {
    setSelectedFolderId(folderId);
    setSelectedMemoId(null);
    setActiveStep('list');
  };

  const handleOpenEditor = (memoId: string) => {
    setSelectedMemoId(memoId);
    setActiveStep('editor');
  };

  const handleCreateMemoAndOpenEditor = async () => {
    await handleCreateMemo();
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
      sidebar={
        <Sidebar
          defaultMemoFolder={defaultMemoFolder}
          customFolders={customFolders}
          allMemoCount={allMemoCount}
          folderCounts={folderCounts}
          selectedFolderId={selectedFolderId}
          onSelectFolder={handleSelectFolder}
          onCreateFolder={handleCreateFolder}
          onDeleteFolder={(id) => {
            void handleDeleteFolder(id);
          }}
          onRenameFolder={(id, nextName) => {
            void handleRenameFolder(id, nextName);
          }}
        />
      }
      desktopHeader={
        <DesktopHeader
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={handleSidebarToggle}
          onCreateMemo={handleCreateMemo}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          onClearSearch={handleClearSearch}
        />
      }
      mobileHeader={
        <MobileHeader
          activeStep={activeStep}
          onBack={handleBack}
          onCreateMemo={handleCreateMemoAndOpenEditor}
          onCreateFolder={handleCreateFolder}
        />
      }
      memoList={
        <MemoList
          folderName={folderName}
          memos={memos}
          folders={folders}
          selectedMemoId={selectedMemoId}
          onSelectMemo={handleOpenEditor}
          onCreateMemo={handleCreateMemoAndOpenEditor}
          onDeleteMemo={(id) => {
            void handleDeleteMemo(id);
          }}
          onMoveMemo={(memoId, targetFolderId) => {
            void handleMoveMemo(memoId, targetFolderId);
          }}
          searchQuery={searchQuery}
        />
      }
      memoEditor={<MemoEditor memo={selectedMemo} onSave={handleUpdateMemo} />}
    />
  );
}
