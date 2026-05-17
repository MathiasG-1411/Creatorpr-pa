'use client';

import { useState } from 'react';
import PrepForm, { PrepFormData } from '@/components/PrepForm';
import SheetDisplay from '@/components/SheetDisplay';

const DEFAULT_FORM: PrepFormData = {
  mode: 'automatique',
  domaine: '',
  competence: '',
  attendus: '',
  duree: '1h',
  difficulte: 'Intermédiaire',
  pedagogie: 'Explicite',
  niveau: 'CM2',
  materiel: '',
  etapes: '',
};

export default function HomePage() {
  const [formData, setFormData] = useState<PrepFormData>(DEFAULT_FORM);
  const [sheet, setSheet] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    setSheet(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || `Erreur serveur (${res.status})`);
      }

      setSheet(json.sheet);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Une erreur est survenue.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      {/* ── Header ── */}
      <header className="no-print border-b border-indigo-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md text-lg">
              ✦
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">
                Générateur de Fiche Prépa
              </h1>
              <p className="text-xs text-slate-500">
                Préparez vos séances avec l&apos;intelligence artificielle
              </p>
            </div>
            <div className="ml-auto hidden sm:flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
              Propulsé par Claude
            </div>
          </div>
        </div>
      </header>

      {/* ── Main layout ── */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* ── Left: Form panel ── */}
          <aside className="no-print w-full lg:w-[420px] lg:flex-shrink-0">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 px-5 py-4">
                <h2 className="text-base font-semibold text-white">Informations de la séance</h2>
                <p className="text-xs text-indigo-100 mt-0.5">
                  Les champs marqués <span className="text-red-300 font-bold">*</span> sont obligatoires
                </p>
              </div>
              <div className="p-5">
                <PrepForm
                  formData={formData}
                  onChange={setFormData}
                  onSubmit={handleGenerate}
                  loading={loading}
                />
              </div>
            </div>
          </aside>

          {/* ── Right: Output panel ── */}
          <section className="flex-1 w-full min-w-0 print-full">
            {!sheet && !loading && !error && (
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white/60 py-20 text-center px-8">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-4xl">
                  📋
                </div>
                <h3 className="text-lg font-semibold text-slate-700">
                  Votre fiche prépa apparaîtra ici
                </h3>
                <p className="mt-2 max-w-sm text-sm text-slate-500 leading-relaxed">
                  Remplissez le formulaire à gauche et cliquez sur{' '}
                  <span className="font-medium text-indigo-600">Générer la fiche</span> pour créer
                  votre fiche de préparation personnalisée.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3 text-left max-w-sm w-full">
                  {[
                    { icon: '✏️', label: 'Mode Manuel', desc: 'Vous guidez, l\'IA enrichit' },
                    { icon: '⚡', label: 'Mode Auto', desc: 'L\'IA génère tout' },
                    { icon: '📐', label: 'Structuré', desc: 'Sections professionnelles' },
                    { icon: '🖨️', label: 'Imprimable', desc: 'Prêt pour la classe' },
                  ].map((f) => (
                    <div key={f.label} className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2">
                      <span className="text-lg">{f.icon}</span>
                      <div>
                        <p className="text-xs font-semibold text-slate-700">{f.label}</p>
                        <p className="text-xs text-slate-500">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white py-20 text-center px-8 shadow-sm">
                <div className="relative mb-6">
                  <div className="h-14 w-14 rounded-full border-4 border-indigo-100"></div>
                  <div className="absolute inset-0 h-14 w-14 rounded-full border-4 border-indigo-600 border-t-transparent spinner"></div>
                </div>
                <p className="text-base font-semibold text-slate-700">Génération en cours…</p>
                <p className="mt-1 text-sm text-slate-500">
                  L&apos;IA prépare votre fiche, cela peut prendre quelques secondes.
                </p>
              </div>
            )}

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <h3 className="font-semibold text-red-800">Une erreur est survenue</h3>
                    <p className="mt-1 text-sm text-red-700">{error}</p>
                    <button
                      onClick={() => setError(null)}
                      className="mt-3 text-xs font-medium text-red-600 underline hover:text-red-800"
                    >
                      Fermer
                    </button>
                  </div>
                </div>
              </div>
            )}

            {sheet && !loading && (
              <div className="fade-in">
                <SheetDisplay
                  markdown={sheet}
                  mode={formData.mode}
                  domaine={formData.domaine}
                  niveau={formData.niveau}
                />
              </div>
            )}
          </section>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="no-print mt-12 border-t border-slate-100 py-6 text-center text-xs text-slate-400">
        Générateur de fiches prépa — Propulsé par l&apos;IA Claude d&apos;Anthropic
      </footer>
    </div>
  );
}
