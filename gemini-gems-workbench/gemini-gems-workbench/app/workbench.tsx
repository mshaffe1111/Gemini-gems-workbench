'use client';

import React, { useState, useEffect } from 'react';
import { estimateTokens, validateInstructions } from '@/lib/utils';
import type { InstructionDraft, TestResult } from '@/lib/types';
import InstructionEditor from '@/components/InstructionEditor';
import PreviewPanel from '@/components/PreviewPanel';
import ChecklistPanel from '@/components/ChecklistPanel';
import APIKeyModal from '@/components/APIKeyModal';

export default function Workbench() {
  const [apiKey, setApiKey] = useState('');
  const [instructions, setInstructions] = useState(`<instructions>
<phase>requirement_gathering</phase>
<description>First, ask clarifying questions about what the Gem needs to do.</description>

<phase>instruction_writing</phase>
<description>Then, write precise, token-efficient XML system instructions.</description>

<hard_boundaries>
  <boundary>Never skip the requirement gathering phase</boundary>
  <boundary>Never output artifacts; use markdown only</boundary>
  <boundary>Never exceed token budget without explicit approval</boundary>
</hard_boundaries>

<compliance>
  <checklist>
    <item>Requirements clearly documented</item>
    <item>All hard boundaries acknowledged</item>
    <item>Token count verified</item>
    <item>Output format confirmed</item>
  </checklist>
</compliance>
</instructions>`);
  
  const [testPrompt, setTestPrompt] = useState('');
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAPIModal, setShowAPIModal] = useState(!apiKey);
  const [drafts, setDrafts] = useState<InstructionDraft[]>([]);
  const [currentDraftId, setCurrentDraftId] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('gemini-gems-workbench');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setApiKey(data.apiKey || '');
        setInstructions(data.instructions || instructions);
        setDrafts(data.drafts || []);
        setCurrentDraftId(data.currentDraftId || null);
      } catch (e) {
        console.error('Failed to load saved data:', e);
      }
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(
      'gemini-gems-workbench',
      JSON.stringify({
        apiKey,
        instructions,
        drafts,
        currentDraftId,
      })
    );
  }, [apiKey, instructions, drafts, currentDraftId]);

  const handleRunTest = async () => {
    if (!apiKey) {
      setShowAPIModal(true);
      return;
    }

    if (!testPrompt.trim()) {
      alert('Please enter a test prompt');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey,
          instructions,
          prompt: testPrompt,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        setTestResult({
          prompt: testPrompt,
          response: '',
          tokensUsed: 0,
          timestamp: Date.now(),
          success: false,
          error: error.message || 'Test failed',
        });
        return;
      }

      const data = await response.json();
      setTestResult({
        prompt: testPrompt,
        response: data.response,
        tokensUsed: data.tokensUsed || 0,
        timestamp: Date.now(),
        success: true,
      });
    } catch (error) {
      setTestResult({
        prompt: testPrompt,
        response: '',
        tokensUsed: 0,
        timestamp: Date.now(),
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const saveDraft = () => {
    const newDraft: InstructionDraft = {
      id: currentDraftId || Date.now().toString(),
      name: `Draft ${new Date().toLocaleString()}`,
      instructions,
      createdAt: currentDraftId ? (drafts.find(d => d.id === currentDraftId)?.createdAt || Date.now()) : Date.now(),
      updatedAt: Date.now(),
      tags: [],
    };

    if (currentDraftId) {
      setDrafts(drafts.map(d => (d.id === currentDraftId ? newDraft : d)));
    } else {
      setDrafts([...drafts, newDraft]);
      setCurrentDraftId(newDraft.id);
    }
  };

  const loadDraft = (draft: InstructionDraft) => {
    setInstructions(draft.instructions);
    setCurrentDraftId(draft.id);
  };

  const deleteDraft = (id: string) => {
    setDrafts(drafts.filter(d => d.id !== id));
    if (currentDraftId === id) {
      setCurrentDraftId(null);
      setInstructions('');
    }
  };

  const validation = validateInstructions(instructions);
  const tokenCount = estimateTokens(instructions);

  return (
    <div className="min-h-screen bg-slate-950">
      <APIKeyModal
        isOpen={showAPIModal}
        onClose={() => setShowAPIModal(false)}
        onSave={(key) => {
          setApiKey(key);
          setShowAPIModal(false);
        }}
        initialKey={apiKey}
      />

      <header className="border-b border-slate-800 bg-slate-900 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-50">Gemini Gems Workbench</h1>
            <p className="text-sm text-slate-400 mt-1">Craft and test system instructions</p>
          </div>
          <button
            onClick={() => setShowAPIModal(true)}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded text-slate-200 text-sm font-medium"
          >
            API Key: {apiKey ? '✓ Set' : 'Not Set'}
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Instruction Editor */}
          <InstructionEditor
            instructions={instructions}
            onInstructionsChange={setInstructions}
            tokenCount={tokenCount}
            onSaveDraft={saveDraft}
            drafts={drafts}
            onLoadDraft={loadDraft}
            onDeleteDraft={deleteDraft}
            currentDraftId={currentDraftId}
          />

          {/* Preview & Testing Panel */}
          <PreviewPanel
            testPrompt={testPrompt}
            onTestPromptChange={setTestPrompt}
            testResult={testResult}
            isLoading={isLoading}
            onRunTest={handleRunTest}
          />

          {/* Validation Checklist */}
          <ChecklistPanel validation={validation} tokenCount={tokenCount} />
        </div>
      </div>
    </div>
  );
}
