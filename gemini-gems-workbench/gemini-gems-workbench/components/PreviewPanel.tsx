'use client';

import React from 'react';
import type { TestResult } from '@/lib/types';

interface PreviewPanelProps {
  testPrompt: string;
  onTestPromptChange: (prompt: string) => void;
  testResult: TestResult | null;
  isLoading: boolean;
  onRunTest: () => void;
}

export default function PreviewPanel({
  testPrompt,
  onTestPromptChange,
  testResult,
  isLoading,
  onRunTest,
}: PreviewPanelProps) {
  return (
    <div className="lg:col-span-1 space-y-4">
      {/* Test Prompt */}
      <div className="bg-slate-900 rounded-lg border border-slate-800 p-4">
        <h2 className="text-lg font-semibold text-slate-50 mb-4">Test Prompt</h2>
        <textarea
          value={testPrompt}
          onChange={(e) => onTestPromptChange(e.target.value)}
          className="w-full h-32 bg-slate-950 border border-slate-700 rounded font-mono text-sm text-slate-50 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder="Enter a test prompt to evaluate how your instructions work..."
        />
        <button
          onClick={onRunTest}
          disabled={isLoading}
          className="w-full mt-4 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-700 disabled:text-slate-400 text-white rounded font-medium transition"
        >
          {isLoading ? 'Testing...' : 'Run Test'}
        </button>
      </div>

      {/* Test Result */}
      {testResult && (
        <div className="bg-slate-900 rounded-lg border border-slate-800 p-4">
          <h2 className="text-lg font-semibold text-slate-50 mb-4">
            {testResult.success ? '✓ Response' : '✗ Error'}
          </h2>
          
          {testResult.success ? (
            <>
              <div className="bg-slate-950 rounded p-3 mb-4 max-h-64 overflow-y-auto">
                <p className="text-slate-200 text-sm whitespace-pre-wrap">{testResult.response}</p>
              </div>
              <div className="text-xs text-slate-400">
                Tokens used: {testResult.tokensUsed}
              </div>
            </>
          ) : (
            <div className="bg-red-950 border border-red-800 rounded p-3">
              <p className="text-red-200 text-sm">{testResult.error || 'Unknown error'}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
