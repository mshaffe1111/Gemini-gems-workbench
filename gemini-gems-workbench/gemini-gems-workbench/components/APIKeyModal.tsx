'use client';

import React, { useState } from 'react';

interface APIKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (key: string) => void;
  initialKey: string;
}

export default function APIKeyModal({
  isOpen,
  onClose,
  onSave,
  initialKey,
}: APIKeyModalProps) {
  const [key, setKey] = useState(initialKey);

  if (!isOpen) return null;

  const handleSave = () => {
    if (key.trim()) {
      onSave(key.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 w-96">
        <h2 className="text-xl font-semibold text-slate-50 mb-4">Anthropic API Key</h2>
        <p className="text-sm text-slate-400 mb-4">
          Your API key is stored locally and never sent to our servers.
        </p>
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="sk-ant-..."
          className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded text-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
        />
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!key.trim()}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white rounded font-medium"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
