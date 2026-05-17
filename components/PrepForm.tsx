'use client';

import React from 'react';

export type Mode = 'manuel' | 'automatique';

export interface PrepFormData {
  mode: Mode;
  domaine: string;
  competence: string;
  attendus: string;
  duree: string;
  difficulte: string;
  pedagogie: string;
  niveau: string;
  materiel: string;
  etapes: string;
}

interface PrepFormProps {
  formData: PrepFormData;
  onChange: (data: PrepFormData) => void;
  onSubmit: () => void;
  loading: boolean;
}

const DUREE_OPTIONS = ['30 min', '45 min', '1h', '1h30', '2h', 'Personnalisé'];
const DIFFICULTE_OPTIONS = ['Débutant', 'Intermédiaire', 'Avancé', 'Expert'];
const PEDAGOGIE_OPTIONS = [
  'Explicite',
  'Découverte',
  'Par projet',
  'Différenciée',
  'Classe inversée',
  'Coopérative',
];
const NIVEAU_OPTIONS = [
  'CP', 'CE1', 'CE2', 'CM1', 'CM2',
  '6ème', '5ème', '4ème', '3ème',
  '2nde', '1ère', 'Terminale',
];

export default function PrepForm({ formData, onChange, onSubmit, loading }: PrepFormProps) {
  const set = (key: keyof PrepFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => onChange({ ...formData, [key]: e.target.value });

  const isAuto = formData.mode === 'automatique';

  const labelClass = 'block text-sm font-medium text-slate-700 mb-1';
  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 shadow-sm transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 disabled:opacity-50';
  const selectClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 disabled:opacity-50';
  const textareaClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 shadow-sm transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 resize-y disabled:opacity-50';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="space-y-5"
    >
      {/* ── Mode toggle ── */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          Mode de génération
        </p>
        <div className="flex rounded-xl overflow-hidden border border-slate-200 shadow-sm">
          {(['manuel', 'automatique'] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => onChange({ ...formData, mode: m })}
              className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
                formData.mode === m
                  ? 'bg-indigo-600 text-white shadow-inner'
                  : 'bg-white text-slate-600 hover:bg-indigo-50'
              }`}
            >
              {m === 'manuel' ? '✏️  Mode Manuel' : '⚡ Mode Automatique'}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-xs text-slate-500 leading-snug">
          {isAuto
            ? 'Remplissez le minimum — l\'IA génère tout (étapes, activités, différenciation…).'
            : 'Vous remplissez tous les champs, l\'IA reformule et enrichit votre contenu.'}
        </p>
      </div>

      {/* ── Domaine ── */}
      <div>
        <label className={labelClass}>
          Domaine <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={formData.domaine}
          onChange={set('domaine')}
          placeholder="ex. Mathématiques, Français, Sciences…"
          className={inputClass}
          required
          disabled={loading}
        />
      </div>

      {/* ── Compétence ── */}
      <div>
        <label className={labelClass}>
          Compétence <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={formData.competence}
          onChange={set('competence')}
          placeholder="ex. Résoudre des problèmes de proportionnalité"
          className={inputClass}
          required
          disabled={loading}
        />
      </div>

      {/* ── Attendus ── */}
      <div>
        <label className={labelClass}>
          Attendus / Objectifs <span className="text-red-400">*</span>
        </label>
        <textarea
          value={formData.attendus}
          onChange={set('attendus')}
          placeholder="Ce que les élèves doivent savoir ou savoir-faire à la fin de la séance…"
          className={textareaClass}
          rows={3}
          required
          disabled={loading}
        />
      </div>

      {/* ── Row: Durée + Difficulté ── */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Durée</label>
          <select
            value={formData.duree}
            onChange={set('duree')}
            className={selectClass}
            disabled={loading}
          >
            {DUREE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Difficulté</label>
          <select
            value={formData.difficulte}
            onChange={set('difficulte')}
            className={selectClass}
            disabled={loading}
          >
            {DIFFICULTE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Row: Pédagogie + Niveau ── */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Type de pédagogie</label>
          <select
            value={formData.pedagogie}
            onChange={set('pedagogie')}
            className={selectClass}
            disabled={loading}
          >
            {PEDAGOGIE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Niveau de classe</label>
          <select
            value={formData.niveau}
            onChange={set('niveau')}
            className={selectClass}
            disabled={loading}
          >
            {NIVEAU_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Matériel ── */}
      <div>
        <label className={labelClass}>Matériel</label>
        <textarea
          value={formData.materiel}
          onChange={set('materiel')}
          placeholder="Tableau, cahiers, fiches imprimées, ordinateurs…"
          className={textareaClass}
          rows={2}
          disabled={loading}
        />
      </div>

      {/* ── Étapes (Manuel) / Mots-clés (Auto) ── */}
      <div>
        <label className={labelClass}>
          {isAuto ? 'Mots-clés / Idées (optionnel)' : 'Étapes prévues'}
          {!isAuto && <span className="text-red-400"> *</span>}
        </label>
        <textarea
          value={formData.etapes}
          onChange={set('etapes')}
          placeholder={
            isAuto
              ? 'Quelques mots-clés ou idées pour guider l\'IA (optionnel)…'
              : 'Décrivez les étapes de votre séance (introduction, activité principale, bilan…)'
          }
          className={textareaClass}
          rows={isAuto ? 2 : 4}
          required={!isAuto}
          disabled={loading}
        />
      </div>

      {/* ── Submit ── */}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <svg
              className="spinner h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            Génération en cours…
          </>
        ) : (
          <>
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
              />
            </svg>
            Générer la fiche
          </>
        )}
      </button>
    </form>
  );
}
