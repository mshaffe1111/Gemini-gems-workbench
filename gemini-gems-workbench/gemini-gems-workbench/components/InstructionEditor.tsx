'use client';

import React from 'react';
import type { InstructionDraft } from '@/lib/types';

interface InstructionEditorProps {
  instructions: string;
  onInstructionsChange: (instructions: string) => void;
  tokenCount: number;
  onSaveDraft: () => void;
  drafts: InstructionDraft[];
  onLoadDraft: (draft: InstructionDraft) => void;
  onDeleteDraft: (id: string) => void;
  currentDraftId: string | null;
}

export default function InstructionEditor({
  instructions,
  onInstructionsChange,
  tokenCount,
  onSaveDraft,
  drafts,
  onLoadDraft,
  onDeleteDraft,
  currentDraftId,
}: InstructionEditorProps) {
  return (
    <div className="lg:col-span-1 space-y-4">
      <div className="bg-slate-900 rounded-lg border border-slate-800 p-4">
        <h2 className="text-lg font-semibold text-slate-50 mb-4">Instructions Editor</h2>

        <textarea
          value={instructions}
          onChange={(e) => onInstructionsChange(e.target.value)}
          className="w-full h-96 bg-slate-950 border border-slate-700 rounded font-mono text-sm text-slate-50 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder="Enter your XML system instructions here..."
        />

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-slate-400">
            Tokens: <span className="font-semibold text-slate-200">{tokenCount}</span>
          </span>
          <button
            onClick={onSaveDraft}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium"
          >
            Save Draft
          </button>
        </div>
      </div>

      {/* Draft History */}
      {drafts.length > 0 && (
        <div className="bg-slate-900 rounded-lg border border-slate-800 p-4">
          <h3 className="text-sm font-semibold text-slate-50 mb-3">Saved Drafts</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {drafts.map((draft) => (
              <div
                key={draft.id}
                className={`p-2 rounded text-sm cursor-pointer border ${
                  currentDraftId === draft.id
                    ? 'bg-blue-900 border-blue-700'
                    : 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => onLoadDraft(draft)}
                    className="flex-1 text-left"
                  >
                    <div className="text-slate-50 font-medium truncate">{draft.name}</div>
                    <div className="text-xs text-slate-400">
                      {new Date(draft.updatedAt).toLocaleString()}
                    </div>
                  </button>
                  <button
                    onClick={() => onDeleteDraft(draft.id)}
                    className="px-2 py-1 text-xs text-red-400 hover:text-red-300 ml-2"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
