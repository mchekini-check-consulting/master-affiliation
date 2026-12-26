// Contenu des conventions de formation professionnelle, par formation.
// Chaque entrée alimente le générateur src/lib/conventionPdf.js (articles 1, 2,
// 5, 6 et 7 de la convention). Les articles juridiques communs (RGPD, qualité,
// réclamations, dédit…) vivent dans le générateur : ici, uniquement ce qui
// change d'une formation à l'autre.
//
// Pour ajouter une formation : copier la structure ci-dessous. Tant qu'une
// formation n'a pas d'entrée ici, l'admin ne propose pas de convention pour elle.

export const CONVENTION_DATA = {
  'essentiel-ia': {
    // Article 1 — objet
    categorieAction:
      "En l'espèce, l'action de formation prévue par la présente convention s'inscrit selon l'article " +
      "L.6313-1 du Code du travail dans le champ de l'acquisition, de l'entretien ou du perfectionnement des compétences.",
    objectifs: [
      "S'acculturer aux IA génératives : expliquer le fonctionnement et les limites des modèles (LLM, tokens, contexte, hallucinations, vie privée) et choisir l'outil adapté à chaque usage.",
      'Pratiquer le prompt engineering et les usages GenAI : méthode structurée, projets et instructions personnalisées, bibliothèque de prompts réutilisables.',
      "Appliquer l'IA à ses tâches professionnelles quotidiennes : rédaction, analyse de documents, RAG, Deep Research, mode vocal.",
      "Créer des contenus professionnels avec l'IA : images, présentations, sites web et applications web et mobiles sans code.",
      "Identifier et déployer des cas d'usage IA propres à son métier, automatiser ses premières tâches avec agents et connecteurs, et accompagner leur adoption dans son équipe.",
      'Inscrire ses usages dans le cadre réglementaire : RGPD, AI Act, protection des données sensibles et vérification des contenus générés.',
    ],
    contenu:
      "Cette formation permet d'acquérir l'essentiel de l'intelligence artificielle générative pour un usage " +
      'professionnel quotidien : fondamentaux des modèles (LLM), méthode de prompt engineering, application aux ' +
      "tâches courantes (rédaction, analyse de documents, recherche approfondie), création de contenus (images, " +
      "présentations, sites et applications sans code) et déploiement de cas d'usage propres à chaque métier, " +
      'dans le respect du cadre réglementaire (RGPD, AI Act). Le module « cas d’usage métiers » est animé par ' +
      'profil (commercial/marketing, RH/administratif, gestion/finance, support client).',
    nature: 'Action réalisée en distanciel (classe virtuelle synchrone Google Meet)',
    dureeLabel: '21 heures, réparties en séances à distance',
    prerequis: [
      'Aucun prérequis technique : formation non technique, accessible à tous.',
      'Pratique numérique régulière : ordinateur, navigateur web, messagerie et bureautique.',
    ],
    // Article 2 — effectif formé
    publicVise:
      "Entrepreneurs, indépendants, salariés et particuliers souhaitant acquérir l'essentiel de l'IA " +
      'générative pour leur quotidien professionnel.',
    // Article 5 — moyens pédagogiques et techniques
    moyensPedagogiques: [
      "Approche 100 % pratique ancrée dans les usages professionnels : démonstrations en direct, ateliers guidés, réalisations individuelles.",
      "Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).",
      "Manipulation des outils d'IA par chaque participant sur son propre poste, avec accompagnement individualisé.",
      'Support de cours, bibliothèque de prompts, fiches cas d’usage métiers et plan d’action personnel téléchargeables.',
    ],
    // Article 6 — suivi de l'exécution
    suiviExecution: [
      "Feuille d'émargement signée par demi-journée",
      'Rapport de connexion Google Meet pour suivi de présence',
      'Questionnaire de satisfaction à chaud en fin de formation',
      "Attestation de fin de formation (objectifs, nature, durée, résultats de l'évaluation)",
    ],
    // Article 7 — appréciation des résultats
    appreciationResultats: [
      "Positionnement initial via test de positionnement et questionnaire d'analyse du besoin",
      'Évaluation finale des acquis par QCM et atelier « boîte à outils IA métier » en fin de formation',
      'Évaluation à froid via questionnaire de satisfaction post-formation',
    ],
  },
  'essentiel-agents-ia': {
    // Article 1 — objet
    categorieAction:
      "En l'espèce, l'action de formation prévue par la présente convention s'inscrit selon l'article " +
      "L.6313-1 du Code du travail dans le champ de l'acquisition, de l'entretien ou du perfectionnement des compétences.",
    objectifs: [
      "Expliquer le fonctionnement d'un LLM et d'un agent IA (tokens, contexte, limites) et distinguer un agent d'un simple assistant conversationnel.",
      "Définir l'identité d'un agent : rédiger un prompt système efficace et structurer les rôles (system, user, assistant) pour optimiser le contexte.",
      "Concevoir l'architecture d'un agent de bout en bout : outils, connexions MCP, AI gateway et routeur de modèles pour maîtriser les coûts.",
      'Sécuriser un agent contre les usages malveillants, notamment la prompt injection, avec des garde-fous adaptés.',
      'Évaluer et monitorer un agent : mettre en place des evals simples et suivre qualité, coûts et dérives en exploitation.',
      'Créer, sur une plateforme no-code, un premier agent complet : conçu, sécurisé, testé et monitoré.',
    ],
    contenu:
      "Cette formation intensive de 7 heures permet de comprendre et de créer un agent IA de bout en bout : " +
      "fondamentaux des modèles (LLM, tokens, contexte), identité de l'agent (prompt système, gestion des rôles), " +
      'architecture (outils, MCP, AI gateway, routeur de modèles et optimisation des coûts), sécurité (prompt ' +
      'injection, garde-fous), évaluation (evals) et monitoring. Un atelier fil rouge de 2 h 30 sur plateforme ' +
      "no-code applique l'ensemble sur un cas d'usage concret (l'assistant interne de l'ESN Novalis), suivi " +
      "d'une évaluation finale corrigée en séance.",
    nature: 'Action réalisée en distanciel (classe virtuelle synchrone Google Meet)',
    dureeLabel: '7 heures, réparties en séances à distance',
    prerequis: [
      'Pratique numérique régulière : ordinateur, navigateur web, messagerie et bureautique.',
      'Avoir déjà utilisé une IA générative (ChatGPT, Claude, Gemini…), même occasionnellement.',
      "Aucun code requis : l'atelier se fait sur des plateformes no-code.",
    ],
    // Article 2 — effectif formé
    publicVise:
      "Toute personne à l'aise avec le numérique et utilisant déjà une IA générative (entrepreneurs, " +
      'indépendants, salariés), souhaitant créer son premier agent IA sans écrire de code.',
    // Article 5 — moyens pédagogiques et techniques
    moyensPedagogiques: [
      'Concepts illustrés de démonstrations en direct sur de vrais outils (3 h 30), puis atelier fil rouge guidé (2 h 30) : chaque participant construit son agent sur son propre poste.',
      'Atelier sur plateformes no-code : aucun environnement technique à installer.',
      "Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).",
      "Support de cours, pas-à-pas de l'atelier et grille de contrôle (sécurité, evals, monitoring) téléchargeables.",
    ],
    // Article 6 — suivi de l'exécution
    suiviExecution: [
      "Feuille d'émargement signée par demi-journée",
      'Rapport de connexion Google Meet pour suivi de présence',
      'Questionnaire de satisfaction à chaud en fin de formation',
      "Attestation de fin de formation (objectifs, nature, durée, résultats de l'évaluation)",
    ],
    // Article 7 — appréciation des résultats
    appreciationResultats: [
      "Positionnement initial via test de positionnement et questionnaire d'analyse du besoin",
      'Évaluation finale des acquis par QCM corrigé en séance et atelier fil rouge noté par le formateur',
      'Évaluation à froid via questionnaire de satisfaction post-formation',
    ],
  },
  'ia-for-tech': {
    categorieAction:
      "En l'espèce, l'action de formation prévue par la présente convention s'inscrit selon l'article " +
      "L.6313-1 du Code du travail dans le champ de l'acquisition, de l'entretien ou du perfectionnement des compétences.",
    objectifs: [
      "Maîtriser les fondamentaux LLM côté ingénierie : architecture, tokens, embeddings, fenêtres de contexte, paramètres d'inférence, modèles open-source et déploiement local, context engineering.",
      "Intégrer les LLM proprement en production : APIs (Anthropic, OpenAI, Gemini), gestion d'erreurs, retries, rate limits et coûts, tool use, multimodal, sorties structurées validées.",
      'Concevoir des pipelines RAG du premier prototype au RAG agentique, et arbitrer RAG vs fine-tuning vs long contexte.',
      'Construire des agents et systèmes multi-agents de production : LangGraph, Agent SDKs, MCP (consommer et publier un serveur), sandboxing.',
      "Superviser et monitorer les agents IA en production : evals, observabilité (traces, métriques, coûts), sécurité LLM et guardrails, conformité réglementaire (RGPD, AI Act).",
      "Travailler en équipe augmentée et accompagner l'adoption des pratiques IA par les équipes de développement : Claude Code, spec-driven development, CI/CD, revues assistées.",
    ],
    contenu:
      "Formation d'ingénierie IA pour développeurs : fondamentaux LLM, intégration des APIs en production, " +
      'pipelines RAG, agents et systèmes multi-agents (LangGraph, MCP), supervision et sécurité en production, ' +
      "travail en équipe augmentée. Projet final construit tout au long de la formation : une application " +
      'agentique complète (RAG + MCP + evals), déployée et évaluée.',
    nature: 'Action réalisée en distanciel (classe virtuelle synchrone Google Meet)',
    dureeLabel: '45 heures, réparties en séances à distance',
    prerequis: [
      "Pratique courante d'un langage de programmation (Python, JavaScript/TypeScript, Java…).",
      'Notions de base des APIs et de Git.',
    ],
    publicVise:
      'Développeurs, ingénieurs logiciel, data engineers et architectes souhaitant intégrer les LLM, le RAG ' +
      'et les agents IA dans des applications de production.',
    moyensPedagogiques: [
      'Environnements de développement pré-configurés : chaque participant code sur son poste, TP à chaque notion.',
      'Projet final construit tout au long de la formation : une application agentique complète (RAG + MCP + evals), déployée et évaluée.',
      "Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).",
      "Support de cours avec extraits de code, dépôts d'exemples, énoncés et corrigés des TP.",
    ],
    suiviExecution: [
      "Feuille d'émargement signée par demi-journée",
      'Rapport de connexion Google Meet pour suivi de présence',
      'Questionnaire de satisfaction à chaud en fin de formation',
      "Attestation de fin de formation (objectifs, nature, durée, résultats de l'évaluation)",
    ],
    appreciationResultats: [
      "Positionnement initial via test de positionnement et questionnaire d'analyse du besoin",
      'Évaluation finale des acquis par QCM et projet final évalué en fin de formation',
      'Évaluation à froid via questionnaire de satisfaction post-formation',
    ],
  },
};

/** Contenu de convention d'une formation, ou null si non couvert. */
export function getConventionData(formationId) {
  return CONVENTION_DATA[formationId] ?? null;
}
