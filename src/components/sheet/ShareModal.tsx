'use client';

import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Link2, Share2, X } from 'lucide-react';
import type { Character } from '@/rules/core/types';
import { buildInstantShareUrl, createCloudShareLink } from '@/lib/share';
import { exportCharacterJson } from '@/lib/storage';
import { downloadCharacterPdf } from '@/lib/pdfExport';

export function ShareModal({
  character,
  onClose,
}: {
  character: Character;
  onClose: () => void;
}) {
  const [shareUrl, setShareUrl] = useState(() =>
    typeof window !== 'undefined'
      ? buildInstantShareUrl(character, window.location.origin)
      : ''
  );
  const [mode, setMode] = useState<'instant' | 'cloud'>('instant');
  const [copied, setCopied] = useState(false);
  const [creatingCloud, setCreatingCloud] = useState(true);

  useEffect(() => {
    let active = true;
    const origin = window.location.origin;
    void createCloudShareLink(character, origin).then((res) => {
      if (!active) return;
      setShareUrl(res.url);
      setMode(res.mode);
      setCreatingCloud(false);
    });
    return () => {
      active = false;
    };
  }, [character]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog stack-md" style={{ maxWidth: 560 }}>
        <div className="flex-between">
          <div className="flex-row">
            <Share2 size={19} className="text-brass" />
            <h2 id="share-modal-title" style={{ fontSize: '1.2rem' }}>
              Share {character.name || 'Character Sheet'}
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-icon btn-sm"
            onClick={onClose}
            aria-label="Close share dialog"
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-sm text-secondary">
          Send this read-only link to your GM or party — they can inspect your full character sheet,
          roll dice, export a PDF, or clone a copy with zero login required!
        </p>

        <div className="panel-recessed stack-xs">
          <div className="flex-between">
            <span className="field-label" style={{ marginBottom: 0 }}>
              <Link2 size={12} style={{ display: 'inline', marginRight: 4 }} />
              {mode === 'cloud'
                ? 'Short Cloud Share Link (Neon Postgres)'
                : 'Instant Share Link (No Account Needed)'}
            </span>
            {creatingCloud && <span className="text-xs text-muted">Checking cloud…</span>}
          </div>

          <div className="flex-row" style={{ marginTop: '0.25rem' }}>
            <input
              type="text"
              readOnly
              className="input font-mono text-xs"
              style={{ flex: 1 }}
              value={shareUrl}
              onFocus={(e) => e.target.select()}
            />
            <button
              type="button"
              id="btn-copy-share-link"
              className="btn btn-primary btn-sm"
              onClick={() => void handleCopy()}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
          </div>
        </div>

        <div className="flex-row" style={{ gap: '0.5rem' }}>
          {shareUrl && (
            <a
              href={shareUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm"
            >
              <ExternalLink size={14} /> Preview Shared View
            </a>
          )}
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => downloadCharacterPdf(character)}
          >
            <Download size={14} /> Download PDF
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => exportCharacterJson(character)}
          >
            <Download size={14} /> Export JSON Backup
          </button>
        </div>
      </div>
    </div>
  );
}
