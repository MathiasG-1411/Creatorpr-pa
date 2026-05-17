'use client';

import React, { useRef } from 'react';
import { Mode } from './PrepForm';

interface SheetDisplayProps {
  markdown: string;
  mode: Mode;
  domaine: string;
  niveau: string;
}

function markdownToHtml(md: string): string {
  const lines = md.split('\n');
  const output: string[] = [];
  let inList = false;
  let listType = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    const h2 = line.match(/^## (.+)$/);
    const h3 = line.match(/^### (.+)$/);
    const h4 = line.match(/^#### (.+)$/);
    const h1 = line.match(/^# (.+)$/);
    const ul = line.match(/^[-*] (.+)$/);
    const ol = line.match(/^\d+\. (.+)$/);
    const hr = line.match(/^---+$/);

    const closeList = () => {
      if (inList) {
        output.push(`</${listType}>`);
        inList = false;
        listType = '';
      }
    };

    const inlineFormat = (text: string) =>
      text
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`(.+?)`/g, '<code>$1</code>');

    if (h1) {
      closeList();
      output.push(`<h1>${inlineFormat(h1[1])}</h1>`);
    } else if (h2) {
      closeList();
      output.push(`<h2>${inlineFormat(h2[1])}</h2>`);
    } else if (h3) {
      closeList();
      output.push(`<h3>${inlineFormat(h3[1])}</h3>`);
    } else if (h4) {
      closeList();
      output.push(`<h4>${inlineFormat(h4[1])}</h4>`);
    } else if (hr) {
      closeList();
      output.push('<hr />');
    } else if (ul) {
      if (!inList || listType !== 'ul') {
        closeList();
        output.push('<ul>');
        inList = true;
        listType = 'ul';
      }
      output.push(`<li>${inlineFormat(ul[1])}</li>`);
    } else if (ol) {
      if (!inList || listType !== 'ol') {
        closeList();
        output.push('<ol>');
        inList = true;
        listType = 'ol';
      }
      output.push(`<li>${inlineFormat(ol[1])}</li>`);
    } else if (line.trim() === '') {
      closeList();
    } else {
      closeList();
      output.push(`<p>${inlineFormat(line)}</p>`);
    }
  }

  if (inList) output.push(`</${listType}>`);

  return output.join('\n');
}

export default function SheetDisplay({ markdown, mode, domaine, niveau }: SheetDisplayProps) {
  const sheetRef = useRef<HTMLDivElement>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      alert('Fiche copiée dans le presse-papiers !');
    } catch {
      alert('Impossible de copier automatiquement — sélectionnez le texte manuellement.');
    }
  };

  const handlePrint = () => window.print();

  const html = markdownToHtml(markdown);

  const modeLabel = mode === 'manuel' ? 'Mode Manuel' : 'Mode Automatique';

  return (
    <div className="flex flex-col gap-3">
      {/* Toolbar */}
      <div className="no-print flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
            Fiche générée
          </span>
          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-600">
            {domaine} — {niveau}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-500">
            {modeLabel}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm transition hover:bg-slate-50"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
            </svg>
            Copier
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm transition hover:bg-slate-50"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-1.913-.247M6.34 18H5.25A2.25 2.25 0 013 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 011.913-.247m10.5 0a48.536 48.536 0 00-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5zm-3 0h.008v.008H15V10.5z" />
            </svg>
            Imprimer
          </button>
        </div>
      </div>

      {/* Sheet */}
      <div
        ref={sheetRef}
        className="sheet-content rounded-2xl border border-slate-200 bg-white p-8 shadow-sm print:shadow-none print:border-none print:rounded-none print:p-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
