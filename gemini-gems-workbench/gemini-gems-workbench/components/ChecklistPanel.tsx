'use client';

import React from 'react';
import type { ValidationResult } from '@/lib/utils';

interface ChecklistPanelProps {
  validation: ValidationResult;
  tokenCount: number;
}

export default function ChecklistPanel({
  validation,
  tokenCount,
}: ChecklistPanelProps) {
  const scoreColor =
    validation.score >= 80
      ? 'text-green-400'
      : validation.score >= 60
      ? 'text-yellow-400'
      : 'text-red-400';

  return (
    <div className="lg:col-span-1">
      <div className="bg-slate-900 rounded-lg border border-slate-800 p-4">
        <h2 className="text-lg font-semibold text-slate-50 mb-4">Validation Check</h2>

        {/* Score */}
        <div className="mb-6 p-4 bg-slate-950 rounded border border-slate-700">
          <div className="text-sm text-slate-400 mb-2">Quality Score</div>
          <div className={`text-3xl font-bold ${scoreColor}`}>{validation.score}%</div>
          <div className="w-full bg-slate-800 rounded-full h-2 mt-3">
            <div
              className={`h-2 rounded-full transition-all ${
                validation.score >= 80
                  ? 'bg-green-500'
                  : validation.score >= 60
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${validation.score}%` }}
            />
          </div>
        </div>

        {/* Token Stats */}
        <div className="mb-6 p-3 bg-slate-950 rounded border border-slate-700">
          <div className="text-sm text-slate-400 mb-1">Token Count</div>
          <div className="text-xl font-semibold text-slate-50">{tokenCount}</div>
          <div className="text-xs text-slate-500 mt-2">
            {tokenCount > 1500 ? '⚠️ Relatively long' : '✓ Reasonable length'}
          </div>
        </div>

        {/* Issues */}
        <div>
          <h3 className="text-sm font-semibold text-slate-50 mb-3">Design Issues</h3>
          {validation.issues.length === 0 ? (
            <div className="text-sm text-green-400">✓ No issues found</div>
          ) : (
            <ul className="space-y-2">
              {validation.issues.map((issue, i) => (
                <li
                  key={i}
                  className="text-sm text-slate-300 flex gap-2 p-2 bg-slate-950 rounded"
                >
                  <span className="text-yellow-400 flex-shrink-0">→</span>
                  <span>{issue}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Design Checklist */}
        <div className="mt-6 pt-4 border-t border-slate-700">
          <h3 className="text-sm font-semibold text-slate-50 mb-3">Design Checklist</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <span className={validation.validation.score >= 80 ? '✓' : '○'}>
              </span>
              <span className="text-slate-300">Clear structure & phrasing</span>
            </li>
            <li className="flex items-center gap-2">
              <span>
                {validation.issues.filter(i => i.includes('hard boundaries')).length === 0 ? '✓' : '○'}
              </span>
              <span className="text-slate-300">Hard boundaries defined</span>
            </li>
            <li className="flex items-center gap-2">
              <span>
                {validation.issues.filter(i => i.includes('phase')).length === 0 ? '✓' : '○'}
              </span>
              <span className="text-slate-300">Two-phase workflow clear</span>
            </li>
            <li className="flex items-center gap-2">
              <span>
                {tokenCount <= 1500 ? '✓' : '○'}
              </span>
              <span className="text-slate-300">Token efficient (&lt;1500)</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
