import { useState } from 'react';
import {
  buildReceiptCardSvg,
  buildReceiptMarkdown,
  exportReceiptCardPng,
  type ReceiptCardInput,
} from '../lib/receipt-card';

export interface ReceiptShareStrings {
  downloadPng: string;
  downloading: string;
  downloaded: string;
  copyMd: string;
  copied: string;
}

export interface ReceiptShareButtonProps {
  input: ReceiptCardInput;
  strings: ReceiptShareStrings;
}

async function copyClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below.
    }
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '-9999px';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } finally {
    area.remove();
  }
  return ok;
}

export default function ReceiptShareButton({ input, strings }: ReceiptShareButtonProps) {
  const [pngState, setPngState] = useState<'idle' | 'busy' | 'done'>('idle');
  const [mdCopied, setMdCopied] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const handleDownload = async () => {
    if (pngState === 'busy') return;
    setPngState('busy');
    const svg = buildReceiptCardSvg(input);
    const ok = await exportReceiptCardPng(svg, input.slug ?? input.title);
    setPngState(ok ? 'done' : 'idle');
    if (ok) {
      setAnnouncement(strings.downloaded);
      window.setTimeout(() => setPngState('idle'), 2000);
    }
  };

  const handleCopyMd = async () => {
    const md = buildReceiptMarkdown(input);
    const ok = await copyClipboard(md);
    if (!ok) return;
    setMdCopied(true);
    setAnnouncement(strings.copied);
    window.setTimeout(() => setMdCopied(false), 1800);
  };

  return (
    <div className="receipt-share" data-pagefind-ignore>
      <div className="receipt-share-actions">
        <button
          type="button"
          className={`badge-btn badge-btn-primary${pngState === 'done' ? ' is-copied' : ''}`}
          onClick={handleDownload}
        >
          {pngState === 'busy'
            ? strings.downloading
            : pngState === 'done'
              ? strings.downloaded
              : strings.downloadPng}
        </button>
        <button
          type="button"
          className={`badge-btn${mdCopied ? ' is-copied' : ''}`}
          onClick={handleCopyMd}
        >
          {mdCopied ? strings.copied : strings.copyMd}
        </button>
      </div>
      <span className="visually-hidden" aria-live="polite">
        {announcement}
      </span>
    </div>
  );
}
