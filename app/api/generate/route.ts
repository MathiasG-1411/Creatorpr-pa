import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

export interface FormData {
  mode: 'manuel' | 'automatique';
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

function buildManuelPrompt(data: FormData): string {
  return `Tu es un expert en ingénierie pédagogique. L'enseignant t'a fourni les informations suivantes pour préparer sa fiche de préparation. Reformule, structure et enrichis ce contenu pour créer une fiche prépa professionnelle et complète. Garde l'intention pédagogique de l'enseignant mais améliore la formulation et assure la cohérence.

Informations fournies :
- Domaine : ${data.domaine}
- Compétence : ${data.competence}
- Attendus : ${data.attendus}
- Durée : ${data.duree}
- Niveau de difficulté : ${data.difficulte}
- Type de pédagogie : ${data.pedagogie}
- Niveau de classe : ${data.niveau}
- Matériel : ${data.materiel}
- Étapes prévues : ${data.etapes}

Génère une fiche prépa complète et professionnelle avec les sections suivantes (utilise le markdown avec des titres ## pour chaque section) :

## En-tête
## Objectifs pédagogiques
## Déroulement détaillé
## Matériel
## Différenciation pédagogique
## Évaluation

Dans le déroulement, indique clairement le minutage pour chaque étape, le rôle de l'enseignant et des élèves. La fiche doit être immédiatement utilisable par l'enseignant.`;
}

function buildAutoPrompt(data: FormData): string {
  return `Tu es un expert en ingénierie pédagogique. À partir des quelques informations ci-dessous, crée une fiche de préparation de cours complète et détaillée. Imagine et structure toutes les étapes, activités et modalités pédagogiques de manière cohérente et professionnelle.

Informations de base :
- Domaine : ${data.domaine}
- Compétence : ${data.competence}
- Attendus : ${data.attendus}
- Durée : ${data.duree}
- Niveau de difficulté : ${data.difficulte}
- Type de pédagogie : ${data.pedagogie}
- Niveau de classe : ${data.niveau}
- Matériel disponible : ${data.materiel || 'Standard (tableau, cahiers, manuels)'}
- Mots-clés / idées : ${data.etapes || 'Aucun mot-clé fourni — génère librement'}

Génère une fiche prépa complète et très détaillée avec les sections suivantes (utilise le markdown avec des titres ## pour chaque section) :

## En-tête
## Objectifs pédagogiques
## Déroulement complet
## Matériel
## Différenciation pédagogique
## Évaluation

Instructions pour chaque section :
- **En-tête** : tableau récapitulatif de toutes les métadonnées (domaine, compétence, durée, niveau, pédagogie, classe)
- **Objectifs pédagogiques** : liste précise des savoirs, savoir-faire et savoir-être visés
- **Déroulement complet** : toutes les étapes avec minutage précis (ex: 0-5 min : Mise en route), description des activités, rôle du professeur et rôle des élèves, modalités (individuel/groupe/classe entière), consignes suggérées
- **Matériel** : liste organisée de tout le matériel nécessaire, par catégorie si besoin
- **Différenciation pédagogique** : stratégies concrètes pour élèves en difficulté ET pour élèves avancés
- **Évaluation** : modalités d'évaluation formative pendant la séance ET pistes d'évaluation sommative

La fiche doit être immédiatement utilisable en classe, professionnelle et adaptée au niveau ${data.niveau}.`;
}

export async function POST(req: NextRequest) {
  try {
    const body: FormData = await req.json();

    if (!body.domaine || !body.competence || !body.attendus) {
      return NextResponse.json(
        { error: 'Les champs Domaine, Compétence et Attendus sont obligatoires.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Clé API Anthropic manquante. Veuillez configurer ANTHROPIC_API_KEY dans .env.local.' },
        { status: 500 }
      );
    }

    const client = new Anthropic({ apiKey });

    const prompt =
      body.mode === 'manuel' ? buildManuelPrompt(body) : buildAutoPrompt(body);

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      return NextResponse.json(
        { error: 'Réponse inattendue du modèle.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ sheet: content.text });
  } catch (err: unknown) {
    console.error('Erreur API generate:', err);

    if (err instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: `Erreur Anthropic (${err.status}): ${err.message}` },
        { status: err.status ?? 500 }
      );
    }

    const message = err instanceof Error ? err.message : 'Erreur inconnue';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
