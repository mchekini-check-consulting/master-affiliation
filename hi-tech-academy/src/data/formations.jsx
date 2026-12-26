import React from 'react';
import { Clock, Monitor, CurrencyEur as Euro, Users, CalendarCheck as CalendarClock, Certificate as Award } from '@phosphor-icons/react';

// Catalogue des formations. Pour ajouter une formation : ajouter une entrée
// ici (carte + infos réglementaires Qualiopi + PDF du programme dans
// public/documents/), rien d'autre à modifier. La demande d'inscription se
// fait sur /inscription/<id> (formulaire interne, stocké en base).
export const formations = [
  {
    id: 'kubernetes-fondamentaux',
    tag: 'Infrastructure & Cloud',
    title: 'Kubernetes – Fondamentaux',
    description:
      "Maîtrisez le déploiement d'applications conteneurisées avec Kubernetes en une journée : architecture d'un cluster, Pods et Deployments, Services (survol d'Ingress), ConfigMaps et Secrets, avec travaux pratiques sur un cluster Azure (AKS) réel.",
    image: '/images/kubernetes-fondamentaux.jpg',
    // Visuel d'arrière-plan du héro de la page formation (facultatif) :
    // illustration détourée sur fond clair, alignée à droite. Sans valeur, le
    // héro garde son seul dégradé.
    heroBackground: '/images/hero-kubernetes-fondamentaux.png',
    version: 'Programme V1.0',
    pdf: '/documents/Programme_Kubernetes_Fondamentaux_V1.0.pdf',
    keyFacts: [
      { icon: Clock, label: 'Durée', value: '7 h, 1 journée (9 h–12 h 30 / 13 h 30–17 h)' },
      { icon: Monitor, label: 'Modalité', value: '100 % à distance (classe virtuelle Google Meet)' },
      { icon: Euro, label: 'Tarif', value: '1 000 € HT (1 200 € TTC) / stagiaire, forfait 7 h' },
      { icon: CalendarClock, label: "Délai d'accès", value: '1 jour minimum entre la demande et le début' },
      { icon: Users, label: 'Effectif', value: 'À partir de 1 participant' },
      { icon: Award, label: 'Sanction', value: 'Attestation de fin de formation' },
    ],
    qualiopiSections: [
      {
        id: 'public-prerequis',
        title: 'Public visé et prérequis',
        content: (
          <>
            <p className="mb-2">
              <strong>Public concerné :</strong> développeurs, administrateurs systèmes et réseaux, ingénieurs
              DevOps / Cloud, techniciens et architectes IT souhaitant déployer des applications
              conteneurisées avec Kubernetes.
            </p>
            <p className="mb-1"><strong>Prérequis :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Maîtrise des bases de la ligne de commande Linux (navigation, édition de fichiers, droits).</li>
              <li>Connaissance des fondamentaux des conteneurs et de Docker (images, conteneurs, registre).</li>
            </ul>
            <p className="mt-2">Les prérequis sont vérifiés à l'entrée via un test de positionnement.</p>
          </>
        ),
      },
      {
        id: 'objectifs',
        title: 'Objectifs opérationnels et évaluables',
        content: (
          <>
            <p className="mb-2">À l'issue de la formation, le participant sera capable de :</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Expliquer le rôle de Kubernetes dans le cycle de vie d'une application conteneurisée et décrire l'architecture d'un cluster (control plane, nœuds).</li>
              <li>Déployer une application conteneurisée avec des Pods et des Deployments, via manifestes YAML et kubectl.</li>
              <li>Exposer une application avec un Service et identifier les cas d'usage du routage HTTP avec Ingress.</li>
              <li>Externaliser la configuration et les données sensibles d'une application via ConfigMap et Secrets.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'methodes',
        title: 'Méthodes et moyens mobilisés',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Alternance d'apports théoriques et de mises en pratique ; démonstrations en direct et travaux pratiques guidés sur cluster réel.</li>
            <li>Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).</li>
            <li>Cluster Kubernetes managé Microsoft Azure (AKS), avec un espace de noms dédié par stagiaire ; kubectl et manifestes YAML de travaux pratiques.</li>
            <li>Support de cours, fiches de commandes, énoncés et corrigés des TP téléchargeables sur l'espace de la formation.</li>
          </ul>
        ),
      },
      {
        id: 'evaluation',
        title: "Modalités d'évaluation et de suivi",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Avant :</strong> questionnaire d'analyse du besoin et des attentes ; test de positionnement (prérequis).</li>
            <li><strong>Pendant :</strong> travaux pratiques corrigés, émargement par demi-journée et rapport de connexion Google Meet.</li>
            <li><strong>En fin de formation :</strong> évaluation finale des acquis (QCM + mise en pratique) en fin de journée, questionnaires de satisfaction à chaud puis à froid, attestation de fin de formation.</li>
          </ul>
        ),
      },
      {
        id: 'acces',
        title: "Modalités et délais d'accès",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Inscription par e-mail (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>), téléphone (<a href="tel:+33751474135" className="underline">07 51 47 41 35</a>) ou via le formulaire de contact du site.</li>
            <li>Délai d'accès : 1 jour minimum entre la demande et le début de la formation (hors prise en charge financeur).</li>
            <li>Ouverture de la session à partir de 1 participant.</li>
            <li>
              Avant l'entrée en formation, chaque apprenant reçoit le{' '}
              <a href="/documents/qualiopi/Livret_accueil_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                livret d'accueil (PDF)
              </a>{' '}
              et le{' '}
              <a href="/documents/qualiopi/Reglement_interieur_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                règlement intérieur (PDF)
              </a>.
            </li>
          </ul>
        ),
      },
      {
        id: 'handicap',
        title: 'Accessibilité aux personnes en situation de handicap',
        content: (
          <>
            <p className="mb-2">
              Nos formations à distance peuvent être adaptées aux personnes en situation de handicap. Lors de
              l'inscription, le référent handicap étudie avec le candidat les aménagements nécessaires et mobilise
              si besoin son réseau de partenaires.
            </p>
            <p className="mb-2">
              <strong>Référent handicap :</strong> Mahdi CHEKINI (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>, <a href="tel:+33751474135" className="underline">07 51 47 41 35</a>)
            </p>
            <p>
              <a href="/documents/qualiopi/Accessibilite_handicap_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                Consulter notre politique d'accessibilité (PDF)
              </a>
            </p>
          </>
        ),
      },
      {
        id: 'indicateurs',
        title: 'Indicateurs de résultats',
        content: (
          <p>
            Hi-Tech Academy est nouvel entrant pour cette action de formation. Les indicateurs de résultats
            (taux de satisfaction, atteinte des objectifs, assiduité) sont mis en place dès la première session
            et publiés sur cette page.
          </p>
        ),
      },
    ],
  },
  {
    id: 'facturation-electronique-pennylane',
    tag: 'Gestion & Comptabilité',
    description:
      "Comprenez la réforme de la facturation électronique (e-invoicing, e-reporting, calendrier 2026-2027), mettez votre entreprise en conformité et maîtrisez Pennylane au quotidien (factures conformes, fournisseurs, banque, trésorerie, collaboration avec votre cabinet), avec ateliers pratiques en environnement de démonstration.",
    title: 'Facturation électronique & Pennylane',
    image: '/images/facturation-electronique-pennylane.jpg',
    version: 'Programme V1.0',
    pdf: '/documents/Programme_Facturation_Electronique_Pennylane_V1.0.pdf',
    keyFacts: [
      { icon: Clock, label: 'Durée', value: '14 h, 2 jours (9 h–12 h 30 / 13 h 30–17 h)' },
      { icon: Monitor, label: 'Modalité', value: '100 % à distance (classe virtuelle Google Meet)' },
      { icon: Euro, label: 'Tarif', value: '2 200 € HT (2 640 € TTC) / stagiaire, forfait 14 h' },
      { icon: CalendarClock, label: "Délai d'accès", value: '1 jour minimum entre la demande et le début' },
      { icon: Users, label: 'Effectif', value: 'À partir de 1 participant' },
      { icon: Award, label: 'Sanction', value: 'Attestation de fin de formation' },
    ],
    qualiopiSections: [
      {
        id: 'public-prerequis',
        title: 'Public visé et prérequis',
        content: (
          <>
            <p className="mb-2">
              <strong>Public concerné :</strong> dirigeants de TPE/PME, indépendants et micro-entrepreneurs,
              assistants de gestion (notamment clients de cabinets d'expertise comptable) souhaitant
              se préparer à la réforme de la facturation électronique et utiliser Pennylane au quotidien.
            </p>
            <p className="mb-1"><strong>Prérequis :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Aucun : formation non technique.</li>
              <li>Usage basique d'un ordinateur et d'un navigateur web.</li>
            </ul>
            <p className="mt-2">
              Un test de positionnement est réalisé à l'entrée : il sert d'état des lieux pour adapter
              la session au niveau des participants (il n'est pas éliminatoire).
            </p>
          </>
        ),
      },
      {
        id: 'objectifs',
        title: 'Objectifs opérationnels et évaluables',
        content: (
          <>
            <p className="mb-2">À l'issue de la formation, le participant sera capable de :</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Expliquer les principes de la réforme de la facturation électronique : e-invoicing / e-reporting, formats structurés (Factur-X, UBL, CII), schéma en Y, annuaire central, statuts de facture et calendrier 2026-2027.</li>
              <li>Identifier les obligations applicables à sa propre entreprise (périmètre, e-reporting, sanctions) et établir son plan de mise en conformité : choix de la Plateforme Agréée, checklist, adaptation des processus internes.</li>
              <li>Émettre, recevoir et traiter des factures conformes dans Pennylane : paramétrage du compte, devis → facture, suivi des statuts, factures fournisseurs.</li>
              <li>Piloter sa gestion quotidienne dans Pennylane : rapprochement bancaire, justificatifs, trésorerie et relances, collaboration avec son cabinet, cas particuliers et e-reporting.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'methodes',
        title: 'Méthodes et moyens mobilisés',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Alternance d'apports pratiques et d'ateliers ; démonstrations en direct et cas pratiques par profil (artisan, commerçant, prestataire de services, e-commerçant).</li>
            <li>Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).</li>
            <li>Environnement de démonstration Pennylane par participant : atelier fil rouge d'un cycle complet de facturation (émission, réception, traitement).</li>
            <li>Support de cours, checklist de mise en conformité, plan d'action 30 jours et glossaire de la réforme téléchargeables sur l'espace de la formation.</li>
          </ul>
        ),
      },
      {
        id: 'evaluation',
        title: "Modalités d'évaluation et de suivi",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Avant :</strong> questionnaire d'analyse du besoin et des attentes ; test de positionnement (état des lieux, non éliminatoire).</li>
            <li><strong>Pendant :</strong> ateliers corrigés (diagnostic de conformité, fil rouge Pennylane), émargement par demi-journée et rapport de connexion Google Meet.</li>
            <li><strong>En fin de formation :</strong> évaluation finale des acquis (QCM + atelier fil rouge) en fin de deuxième journée, questionnaires de satisfaction à chaud puis à froid, attestation de fin de formation.</li>
          </ul>
        ),
      },
      {
        id: 'acces',
        title: "Modalités et délais d'accès",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Inscription par e-mail (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>), téléphone (<a href="tel:+33751474135" className="underline">07 51 47 41 35</a>) ou via le formulaire de contact du site.</li>
            <li>Délai d'accès : 1 jour minimum entre la demande et le début de la formation (hors prise en charge financeur).</li>
            <li>Ouverture de la session à partir de 1 participant.</li>
            <li>
              Avant l'entrée en formation, chaque apprenant reçoit le{' '}
              <a href="/documents/qualiopi/Livret_accueil_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                livret d'accueil (PDF)
              </a>{' '}
              et le{' '}
              <a href="/documents/qualiopi/Reglement_interieur_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                règlement intérieur (PDF)
              </a>.
            </li>
          </ul>
        ),
      },
      {
        id: 'handicap',
        title: 'Accessibilité aux personnes en situation de handicap',
        content: (
          <>
            <p className="mb-2">
              Nos formations à distance peuvent être adaptées aux personnes en situation de handicap. Lors de
              l'inscription, le référent handicap étudie avec le candidat les aménagements nécessaires et mobilise
              si besoin son réseau de partenaires.
            </p>
            <p className="mb-2">
              <strong>Référent handicap :</strong> Mahdi CHEKINI (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>, <a href="tel:+33751474135" className="underline">07 51 47 41 35</a>)
            </p>
            <p>
              <a href="/documents/qualiopi/Accessibilite_handicap_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                Consulter notre politique d'accessibilité (PDF)
              </a>
            </p>
          </>
        ),
      },
      {
        id: 'indicateurs',
        title: 'Indicateurs de résultats',
        content: (
          <p>
            Hi-Tech Academy est nouvel entrant pour cette action de formation. Les indicateurs de résultats
            (taux de satisfaction, atteinte des objectifs, assiduité) sont mis en place dès la première session
            et publiés sur cette page.
          </p>
        ),
      },
    ],
  },
  {
    id: 'ia-pour-tous',
    tag: 'Intelligence Artificielle',
    title: 'IA pour tous',
    description:
      "Utilisez l'IA efficacement au quotidien, même en partant de zéro : acculturation aux IA génératives (Claude, Gemini, Mistral…), prompt engineering et usages GenAI, gain de temps sur vos e-mails, documents et recherches, création d'images, de vidéos, de présentations, de sites web et d'applications web et mobiles sans code, automatisation avec les agents, dans un cadre d'usage responsable (RGPD, AI Act). 80 heures 100 % pratiques, sans prérequis.",
    image: '/images/ia-pour-tous.webp',
    version: 'Programme V1.1',
    pdf: '/documents/Programme_IA_Pour_Tous_V1.1.pdf',
    keyFacts: [
      { icon: Clock, label: 'Durée', value: '80 h, séances à distance (planning défini à l’inscription)' },
      { icon: Monitor, label: 'Modalité', value: '100 % à distance (classe virtuelle Google Meet)' },
      { icon: Euro, label: 'Tarif', value: '2 500 € HT (3 000 € TTC) / stagiaire, forfait 80 h' },
      { icon: CalendarClock, label: "Délai d'accès", value: '1 jour minimum entre la demande et le début' },
      { icon: Users, label: 'Effectif', value: 'À partir de 1 participant' },
      { icon: Award, label: 'Sanction', value: 'Attestation de fin de formation' },
    ],
    qualiopiSections: [
      {
        id: 'public-prerequis',
        title: 'Public visé et prérequis',
        content: (
          <>
            <p className="mb-2">
              <strong>Public concerné :</strong> grand public (entrepreneurs, indépendants, salariés,
              particuliers) souhaitant utiliser l'IA efficacement au quotidien, même en partant de zéro.
            </p>
            <p className="mb-1"><strong>Prérequis :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Aucun : formation non technique.</li>
              <li>Usage basique d'un ordinateur et d'un navigateur web.</li>
            </ul>
            <p className="mt-2">
              Un test de positionnement est réalisé à l'entrée : il sert d'état des lieux pour adapter
              la session au niveau des participants (il n'est pas éliminatoire).
            </p>
          </>
        ),
      },
      {
        id: 'objectifs',
        title: 'Objectifs opérationnels et évaluables',
        content: (
          <>
            <p className="mb-2">À l'issue de la formation, le participant sera capable de :</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>S'acculturer aux IA génératives : expliquer le fonctionnement et les limites des modèles (LLM, tokens, contexte, mémoire, hallucinations) et choisir l'outil adapté à chaque usage.</li>
              <li>Pratiquer le prompt engineering et les usages GenAI : méthode structurée, projets et instructions personnalisées, bibliothèque de prompts réutilisables.</li>
              <li>Identifier les cas d'usage IA de son quotidien et les déployer : rédaction, analyse de documents, RAG, Deep Research, apprentissage, organisation, mode vocal.</li>
              <li>Créer des contenus avec l'IA : images, vidéos, voix et musique, présentations, sites web et applications web et mobiles sans code.</li>
              <li>Automatiser ses tâches avec agents, connecteurs et MCP, et accompagner l'adoption de ces usages dans son entourage professionnel.</li>
              <li>Inscrire ses usages dans le cadre réglementaire : RGPD, AI Act, protection des données sensibles et esprit critique face aux contenus générés.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'methodes',
        title: 'Méthodes et moyens mobilisés',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Approche 100 % pratique ancrée dans les usages du quotidien : démonstrations en direct, ateliers guidés, réalisations individuelles.</li>
            <li>Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).</li>
            <li>Chaque participant manipule les outils d'IA sur son propre poste, avec accompagnement individualisé.</li>
            <li>Support de cours, bibliothèque de prompts, fiches outils et plan d'action personnel téléchargeables sur l'espace de la formation.</li>
          </ul>
        ),
      },
      {
        id: 'evaluation',
        title: "Modalités d'évaluation et de suivi",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Avant :</strong> questionnaire d'analyse du besoin et des attentes ; test de positionnement (état des lieux, non éliminatoire).</li>
            <li><strong>Pendant :</strong> ateliers corrigés à chaque module, émargement par demi-journée et rapport de connexion Google Meet.</li>
            <li><strong>En fin de formation :</strong> évaluation finale des acquis (QCM + atelier « boîte à outils IA ») lors de la dernière séance, questionnaires de satisfaction à chaud puis à froid, attestation de fin de formation.</li>
          </ul>
        ),
      },
      {
        id: 'acces',
        title: "Modalités et délais d'accès",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Inscription par e-mail (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>), téléphone (<a href="tel:+33751474135" className="underline">07 51 47 41 35</a>) ou via le formulaire de contact du site.</li>
            <li>Délai d'accès : 1 jour minimum entre la demande et le début de la formation (hors prise en charge financeur).</li>
            <li>Ouverture de la session à partir de 1 participant ; le planning des séances (80 h) est défini avec les participants à l'inscription.</li>
            <li>
              Avant l'entrée en formation, chaque apprenant reçoit le{' '}
              <a href="/documents/qualiopi/Livret_accueil_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                livret d'accueil (PDF)
              </a>{' '}
              et le{' '}
              <a href="/documents/qualiopi/Reglement_interieur_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                règlement intérieur (PDF)
              </a>.
            </li>
          </ul>
        ),
      },
      {
        id: 'handicap',
        title: 'Accessibilité aux personnes en situation de handicap',
        content: (
          <>
            <p className="mb-2">
              Nos formations à distance peuvent être adaptées aux personnes en situation de handicap. Lors de
              l'inscription, le référent handicap étudie avec le candidat les aménagements nécessaires et mobilise
              si besoin son réseau de partenaires.
            </p>
            <p className="mb-2">
              <strong>Référent handicap :</strong> Mahdi CHEKINI (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>, <a href="tel:+33751474135" className="underline">07 51 47 41 35</a>)
            </p>
            <p>
              <a href="/documents/qualiopi/Accessibilite_handicap_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                Consulter notre politique d'accessibilité (PDF)
              </a>
            </p>
          </>
        ),
      },
      {
        id: 'indicateurs',
        title: 'Indicateurs de résultats',
        content: (
          <p>
            Hi-Tech Academy est nouvel entrant pour cette action de formation. Les indicateurs de résultats
            (taux de satisfaction, atteinte des objectifs, assiduité) sont mis en place dès la première session
            et publiés sur cette page.
          </p>
        ),
      },
    ],
  },
  {
    id: 'essentiel-ia',
    tag: 'Intelligence Artificielle',
    title: "L'essentiel de l'IA : fondamentaux, outils et cas d'usage métiers",
    description:
      "Les fondamentaux de l'IA en 21 heures : acculturation aux IA génératives (Claude, Gemini, Mistral…), prompt engineering et usages GenAI, application à vos e-mails, documents et recherches, création d'images, de présentations, de sites web et d'applications web et mobiles sans code, identification et déploiement de cas d'usage propres à votre métier, agents et automatisation, cadre réglementaire (RGPD, AI Act). Format condensé 100 % pratique, accessible sans bagage technique.",
    image: '/images/essentiel-ia.jpg',
    version: 'Programme V1.1',
    pdf: '/documents/Programme_Essentiel_IA_V1.1.pdf',
    keyFacts: [
      { icon: Clock, label: 'Durée', value: '21 h, séances à distance (planning défini à l’inscription)' },
      { icon: Monitor, label: 'Modalité', value: '100 % à distance (classe virtuelle Google Meet)' },
      { icon: Euro, label: 'Tarif', value: '2 400 € HT (2 880 € TTC) / stagiaire, forfait 21 h' },
      { icon: CalendarClock, label: "Délai d'accès", value: '1 jour minimum entre la demande et le début' },
      { icon: Users, label: 'Effectif', value: 'À partir de 1 participant' },
      { icon: Award, label: 'Sanction', value: 'Attestation de fin de formation' },
    ],
    qualiopiSections: [
      {
        id: 'public-prerequis',
        title: 'Public visé et prérequis',
        content: (
          <>
            <p className="mb-2">
              <strong>Public concerné :</strong> grand public (entrepreneurs, indépendants, salariés,
              particuliers) souhaitant acquérir l'essentiel de l'IA et l'appliquer concrètement dans
              son quotidien de travail.
            </p>
            <p className="mb-1"><strong>Prérequis :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Formation non technique : aucune compétence informatique avancée requise.</li>
              <li>Pratique numérique régulière : ordinateur, navigateur web, messagerie et bureautique.</li>
            </ul>
            <p className="mt-2">
              Un test de positionnement est réalisé à l'entrée : il sert d'état des lieux pour adapter
              la session au niveau des participants (il n'est pas éliminatoire).
            </p>
          </>
        ),
      },
      {
        id: 'objectifs',
        title: 'Objectifs opérationnels et évaluables',
        content: (
          <>
            <p className="mb-2">À l'issue de la formation, le participant sera capable de :</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>S'acculturer aux IA génératives : expliquer le fonctionnement et les limites des modèles (LLM, tokens, contexte, hallucinations, vie privée) et choisir l'outil adapté à chaque usage.</li>
              <li>Pratiquer le prompt engineering et les usages GenAI : méthode structurée, projets et instructions personnalisées, bibliothèque de prompts réutilisables.</li>
              <li>Appliquer l'IA à ses tâches professionnelles quotidiennes : rédaction, analyse de documents, RAG, Deep Research, mode vocal.</li>
              <li>Créer des contenus professionnels avec l'IA : images, présentations, sites web et applications web et mobiles sans code.</li>
              <li>Identifier et déployer des cas d'usage IA propres à son métier, automatiser ses premières tâches avec agents et connecteurs, et accompagner leur adoption dans son équipe.</li>
              <li>Inscrire ses usages dans le cadre réglementaire : RGPD, AI Act, protection des données sensibles et vérification des contenus générés.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'methodes',
        title: 'Méthodes et moyens mobilisés',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Approche 100 % pratique ancrée dans les usages professionnels : démonstrations en direct, ateliers guidés, réalisations individuelles.</li>
            <li>Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).</li>
            <li>Chaque participant manipule les outils d'IA sur son propre poste, avec accompagnement individualisé ; le module « cas d'usage métiers » est animé par profil (commercial/marketing, RH/administratif, gestion/finance, support client).</li>
            <li>Support de cours, bibliothèque de prompts, fiches cas d'usage métiers et plan d'action personnel téléchargeables sur l'espace de la formation.</li>
          </ul>
        ),
      },
      {
        id: 'evaluation',
        title: "Modalités d'évaluation et de suivi",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Avant :</strong> questionnaire d'analyse du besoin et des attentes ; test de positionnement (état des lieux, non éliminatoire).</li>
            <li><strong>Pendant :</strong> ateliers corrigés à chaque module, émargement par demi-journée et rapport de connexion Google Meet.</li>
            <li><strong>En fin de formation :</strong> évaluation finale des acquis (QCM + atelier « boîte à outils IA métier ») lors de la dernière séance, questionnaires de satisfaction à chaud puis à froid, attestation de fin de formation.</li>
          </ul>
        ),
      },
      {
        id: 'acces',
        title: "Modalités et délais d'accès",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Inscription par e-mail (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>), téléphone (<a href="tel:+33751474135" className="underline">07 51 47 41 35</a>) ou via le formulaire de contact du site.</li>
            <li>Délai d'accès : 1 jour minimum entre la demande et le début de la formation (hors prise en charge financeur).</li>
            <li>Ouverture de la session à partir de 1 participant ; le planning des séances (21 h) est défini avec les participants à l'inscription.</li>
            <li>
              Avant l'entrée en formation, chaque apprenant reçoit le{' '}
              <a href="/documents/qualiopi/Livret_accueil_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                livret d'accueil (PDF)
              </a>{' '}
              et le{' '}
              <a href="/documents/qualiopi/Reglement_interieur_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                règlement intérieur (PDF)
              </a>.
            </li>
          </ul>
        ),
      },
      {
        id: 'handicap',
        title: 'Accessibilité aux personnes en situation de handicap',
        content: (
          <>
            <p className="mb-2">
              Nos formations à distance peuvent être adaptées aux personnes en situation de handicap. Lors de
              l'inscription, le référent handicap étudie avec le candidat les aménagements nécessaires et mobilise
              si besoin son réseau de partenaires.
            </p>
            <p className="mb-2">
              <strong>Référent handicap :</strong> Mahdi CHEKINI (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>, <a href="tel:+33751474135" className="underline">07 51 47 41 35</a>)
            </p>
            <p>
              <a href="/documents/qualiopi/Accessibilite_handicap_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                Consulter notre politique d'accessibilité (PDF)
              </a>
            </p>
          </>
        ),
      },
      {
        id: 'indicateurs',
        title: 'Indicateurs de résultats',
        content: (
          <p>
            Hi-Tech Academy est nouvel entrant pour cette action de formation. Les indicateurs de résultats
            (taux de satisfaction, atteinte des objectifs, assiduité) sont mis en place dès la première session
            et publiés sur cette page.
          </p>
        ),
      },
    ],
  },
  {
    id: 'essentiel-agents-ia',
    tag: 'Intelligence Artificielle',
    title: "L'essentiel des agents IA : concevoir, sécuriser et déployer son premier agent",
    description:
      "Créez votre premier agent IA de bout en bout en une journée : comprendre les fondamentaux (LLM, prompt système et identité de l'agent, gestion des rôles), concevoir son architecture (outils, MCP, AI gateway, routeur et optimisation des coûts), le sécuriser contre les prompt injections, l'évaluer avec des evals et le monitorer. Format intensif de 7 heures : 3 h 30 de concepts, 2 h 30 de pratique accélérée sur un cas d'usage fil rouge, 1 h d'évaluation corrigée en séance.",
    image: '/images/essentiel-agents-ia.jpg',
    version: 'Programme V1.0',
    pdf: '/documents/Programme_Essentiel_Agents_IA_V1.0.pdf',
    keyFacts: [
      { icon: Clock, label: 'Durée', value: '7 h sur 1 journée, à distance (planning défini à l’inscription)' },
      { icon: Monitor, label: 'Modalité', value: '100 % à distance (classe virtuelle Google Meet)' },
      { icon: Euro, label: 'Tarif', value: '1 000 € HT (1 200 € TTC) / stagiaire, forfait 7 h' },
      { icon: CalendarClock, label: "Délai d'accès", value: '1 jour minimum entre la demande et le début' },
      { icon: Users, label: 'Effectif', value: 'À partir de 1 participant' },
      { icon: Award, label: 'Sanction', value: 'Attestation de fin de formation' },
    ],
    qualiopiSections: [
      {
        id: 'public-prerequis',
        title: 'Public visé et prérequis',
        content: (
          <>
            <p className="mb-2">
              <strong>Public concerné :</strong> toute personne à l'aise avec le numérique et utilisant
              déjà une IA générative (entrepreneurs, indépendants, salariés), souhaitant créer son
              premier agent IA sans écrire de code.
            </p>
            <p className="mb-1"><strong>Prérequis :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Pratique numérique régulière : ordinateur, navigateur web, messagerie et bureautique.</li>
              <li>Avoir déjà utilisé une IA générative (ChatGPT, Claude, Gemini…), même occasionnellement.</li>
              <li>Aucun code requis : l'atelier se fait sur des plateformes no-code.</li>
            </ul>
            <p className="mt-2">
              Un test de positionnement est réalisé à l'entrée : il sert d'état des lieux pour adapter
              la session au niveau des participants (il n'est pas éliminatoire).
            </p>
          </>
        ),
      },
      {
        id: 'objectifs',
        title: 'Objectifs opérationnels et évaluables',
        content: (
          <>
            <p className="mb-2">À l'issue de la formation, le participant sera capable de :</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Expliquer le fonctionnement d'un LLM et d'un agent IA (tokens, contexte, limites) et distinguer un agent d'un simple assistant conversationnel.</li>
              <li>Définir l'identité d'un agent : rédiger un prompt système efficace et structurer les rôles (system, user, assistant) pour optimiser le contexte.</li>
              <li>Concevoir l'architecture d'un agent de bout en bout : outils, connexions MCP, AI gateway et routeur de modèles pour maîtriser les coûts.</li>
              <li>Sécuriser un agent contre les usages malveillants, notamment la prompt injection, avec des garde-fous adaptés.</li>
              <li>Évaluer et monitorer un agent : mettre en place des evals simples et suivre qualité, coûts et dérives en exploitation.</li>
              <li>Créer, sur une plateforme no-code, un premier agent complet : conçu, sécurisé, testé et monitoré.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'methodes',
        title: 'Méthodes et moyens mobilisés',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Concepts illustrés de démonstrations en direct sur de vrais outils (3 h 30), puis atelier fil rouge guidé (2 h 30) : chaque participant construit son agent sur son propre poste.</li>
            <li>Atelier sur plateformes no-code : aucun environnement technique à installer.</li>
            <li>Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).</li>
            <li>Support de cours, pas-à-pas de l'atelier et grille de contrôle (sécurité, evals, monitoring) téléchargeables sur l'espace de la formation.</li>
          </ul>
        ),
      },
      {
        id: 'evaluation',
        title: "Modalités d'évaluation et de suivi",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Avant :</strong> questionnaire d'analyse du besoin et des attentes ; test de positionnement (état des lieux, non éliminatoire).</li>
            <li><strong>Pendant :</strong> atelier fil rouge corrigé en séance, émargement par demi-journée et rapport de connexion Google Meet.</li>
            <li><strong>En fin de formation :</strong> évaluation finale des acquis lors de la dernière heure (QCM /10 corrigé en séance + atelier fil rouge /10 noté par le formateur, seuil indicatif 60 %), questionnaires de satisfaction à chaud puis à froid, attestation de fin de formation.</li>
          </ul>
        ),
      },
      {
        id: 'acces',
        title: "Modalités et délais d'accès",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Inscription par e-mail (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>), téléphone (<a href="tel:+33751474135" className="underline">07 51 47 41 35</a>) ou via le formulaire de contact du site.</li>
            <li>Délai d'accès : 1 jour minimum entre la demande et le début de la formation (hors prise en charge financeur).</li>
            <li>Ouverture de la session à partir de 1 participant ; la journée de formation (7 h) est planifiée avec les participants à l'inscription.</li>
            <li>
              Avant l'entrée en formation, chaque apprenant reçoit le{' '}
              <a href="/documents/qualiopi/Livret_accueil_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                livret d'accueil (PDF)
              </a>{' '}
              et le{' '}
              <a href="/documents/qualiopi/Reglement_interieur_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                règlement intérieur (PDF)
              </a>.
            </li>
          </ul>
        ),
      },
      {
        id: 'handicap',
        title: 'Accessibilité aux personnes en situation de handicap',
        content: (
          <>
            <p className="mb-2">
              Nos formations à distance peuvent être adaptées aux personnes en situation de handicap. Lors de
              l'inscription, le référent handicap étudie avec le candidat les aménagements nécessaires et mobilise
              si besoin son réseau de partenaires.
            </p>
            <p className="mb-2">
              <strong>Référent handicap :</strong> Mahdi CHEKINI (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>, <a href="tel:+33751474135" className="underline">07 51 47 41 35</a>)
            </p>
            <p>
              <a href="/documents/qualiopi/Accessibilite_handicap_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                Consulter notre politique d'accessibilité (PDF)
              </a>
            </p>
          </>
        ),
      },
      {
        id: 'indicateurs',
        title: 'Indicateurs de résultats',
        content: (
          <p>
            Hi-Tech Academy est nouvel entrant pour cette action de formation. Les indicateurs de résultats
            (taux de satisfaction, atteinte des objectifs, assiduité) sont mis en place dès la première session
            et publiés sur cette page.
          </p>
        ),
      },
    ],
  },
  {
    id: 'ia-for-business',
    tag: 'Intelligence Artificielle',
    title: 'IA for Business',
    description:
      "Construisez un business opéré par des Agents IA, de l'idée aux premiers clients : trouver et valider une idée, créer marque, site, offre et CRM sans développeur, vendre avec des agents de prospection et de contenu, automatiser support et administratif, piloter le tout dans le respect du RGPD et de l'AI Act. 100 heures avec un projet fil rouge : un micro-business réel lancé pendant la formation.",
    image: '/images/ia-for-business.webp',
    version: 'Programme V1.1',
    pdf: '/documents/Programme_IA_For_Business_V1.1.pdf',
    keyFacts: [
      { icon: Clock, label: 'Durée', value: '100 h, séances à distance (planning défini à l’inscription)' },
      { icon: Monitor, label: 'Modalité', value: '100 % à distance (classe virtuelle Google Meet)' },
      { icon: Euro, label: 'Tarif', value: '5 000 € HT (6 000 € TTC) / stagiaire, forfait 100 h' },
      { icon: CalendarClock, label: "Délai d'accès", value: '1 jour minimum entre la demande et le début' },
      { icon: Users, label: 'Effectif', value: 'À partir de 1 participant' },
      { icon: Award, label: 'Sanction', value: 'Attestation de fin de formation' },
    ],
    qualiopiSections: [
      {
        id: 'public-prerequis',
        title: 'Public visé et prérequis',
        content: (
          <>
            <p className="mb-2">
              <strong>Public concerné :</strong> entrepreneurs, indépendants, dirigeants de TPE et porteurs
              de projet souhaitant construire un business opéré par des Agents IA, de l'idée aux premiers clients.
            </p>
            <p className="mb-1"><strong>Prérequis :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Aucun : les fondamentaux IA sont couverts au module 1.</li>
              <li>Usage basique d'un ordinateur et d'un navigateur web.</li>
            </ul>
            <p className="mt-2">
              Un test de positionnement est réalisé à l'entrée : il sert d'état des lieux pour adapter
              la session au niveau des participants (il n'est pas éliminatoire).
            </p>
          </>
        ),
      },
      {
        id: 'objectifs',
        title: 'Objectifs opérationnels et évaluables',
        content: (
          <>
            <p className="mb-2">À l'issue de la formation, le participant sera capable de :</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>S'acculturer aux fondamentaux IA orientés business : LLM, prompt engineering et usages GenAI, limites, état d'esprit AI-first, boîte à outils (Claude, MCP, n8n) et connecteurs.</li>
              <li>Identifier et valider les cas d'usage IA à fort potentiel pour son business : recherche d'idées, étude de marché express, analyse concurrentielle, ICP et personas, business plan, test de pricing.</li>
              <li>Construire sa marque, son site web, ses applications web et mobiles, son offre et son CRM avec l'IA, sans développeur.</li>
              <li>Vendre et acquérir avec des agents : prospection, cold outreach dans le cadre légal, machine à contenu, SEO, publicité, agent commercial 24h/24.</li>
              <li>Opérer, superviser et piloter son business : support client RAG, administratif automatisé, tableaux de bord, supervision des agents et boucles de feedback, orchestration, arbitrages ROI, conduite du changement dans son organisation.</li>
              <li>Déployer dans le cadre réglementaire : RGPD, AI Act, protection des données clients et mentions obligatoires.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'methodes',
        title: 'Méthodes et moyens mobilisés',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Projet fil rouge : chaque participant lance un micro-business réel pendant la formation. Chaque module fait avancer son projet.</li>
            <li>Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).</li>
            <li>Chaque participant manipule les outils (Claude, MCP, n8n, outils de création et CRM) sur son propre poste, avec accompagnement individualisé.</li>
            <li>Support de cours, gabarits (prompts business, landing page, séquences de prospection), fiches outils et plan d'action téléchargeables.</li>
          </ul>
        ),
      },
      {
        id: 'evaluation',
        title: "Modalités d'évaluation et de suivi",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Avant :</strong> questionnaire d'analyse du besoin et des attentes ; test de positionnement (état des lieux, non éliminatoire).</li>
            <li><strong>Pendant :</strong> jalons du projet fil rouge validés à chaque module, ateliers corrigés, émargement par demi-journée et rapport de connexion Google Meet.</li>
            <li><strong>En fin de formation :</strong> évaluation finale des acquis (QCM + projet fil rouge : micro-business lancé) lors de la dernière séance, questionnaires de satisfaction à chaud puis à froid, attestation de fin de formation.</li>
          </ul>
        ),
      },
      {
        id: 'acces',
        title: "Modalités et délais d'accès",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Inscription par e-mail (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>), téléphone (<a href="tel:+33751474135" className="underline">07 51 47 41 35</a>) ou via le formulaire de contact du site.</li>
            <li>Délai d'accès : 1 jour minimum entre la demande et le début de la formation (hors prise en charge financeur).</li>
            <li>Ouverture de la session à partir de 1 participant ; le planning des séances (100 h) est défini avec les participants à l'inscription.</li>
            <li>
              Avant l'entrée en formation, chaque apprenant reçoit le{' '}
              <a href="/documents/qualiopi/Livret_accueil_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                livret d'accueil (PDF)
              </a>{' '}
              et le{' '}
              <a href="/documents/qualiopi/Reglement_interieur_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                règlement intérieur (PDF)
              </a>.
            </li>
          </ul>
        ),
      },
      {
        id: 'handicap',
        title: 'Accessibilité aux personnes en situation de handicap',
        content: (
          <>
            <p className="mb-2">
              Nos formations à distance peuvent être adaptées aux personnes en situation de handicap. Lors de
              l'inscription, le référent handicap étudie avec le candidat les aménagements nécessaires et mobilise
              si besoin son réseau de partenaires.
            </p>
            <p className="mb-2">
              <strong>Référent handicap :</strong> Mahdi CHEKINI (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>, <a href="tel:+33751474135" className="underline">07 51 47 41 35</a>)
            </p>
            <p>
              <a href="/documents/qualiopi/Accessibilite_handicap_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                Consulter notre politique d'accessibilité (PDF)
              </a>
            </p>
          </>
        ),
      },
      {
        id: 'indicateurs',
        title: 'Indicateurs de résultats',
        content: (
          <p>
            Hi-Tech Academy est nouvel entrant pour cette action de formation. Les indicateurs de résultats
            (taux de satisfaction, atteinte des objectifs, assiduité) sont mis en place dès la première session
            et publiés sur cette page.
          </p>
        ),
      },
    ],
  },
  {
    id: 'ia-for-tech',
    tag: 'Intelligence Artificielle',
    title: 'IA for Tech',
    description:
      "Concevez, construisez et déployez des applications IA de niveau production : fondamentaux LLM côté ingénierie, intégration d'APIs et SDKs, RAG du premier pipeline au RAG agentique, agents et MCP (consommer et construire), evals, supervision et monitoring des agents, sécurité et conformité (RGPD, AI Act), travail en équipe augmentée (Claude Code, spec-driven development, CI/CD). 45 heures en environnements pré-configurés, avec un projet final déployé et évalué (RAG + MCP + evals).",
    image: '/images/ia-for-tech.webp',
    version: 'Programme V1.1',
    pdf: '/documents/Programme_IA_For_Tech_V1.1.pdf',
    // Variante du programme avec l'emblème « Cofinancé par l'Union
    // européenne » : proposée en second téléchargement sur la fiche.
    pdfFse: '/documents/Programme_IA_For_Tech_FSE_V1.1.pdf',
    keyFacts: [
      { icon: Clock, label: 'Durée', value: '45 h, séances à distance (planning défini à l’inscription)' },
      { icon: Monitor, label: 'Modalité', value: '100 % à distance (classe virtuelle Google Meet)' },
      { icon: Euro, label: 'Tarif', value: '4 800 € HT (5 760 € TTC) / stagiaire, forfait 45 h' },
      { icon: CalendarClock, label: "Délai d'accès", value: '1 jour minimum entre la demande et le début' },
      { icon: Users, label: 'Effectif', value: 'À partir de 1 participant' },
      { icon: Award, label: 'Sanction', value: 'Attestation de fin de formation' },
    ],
    qualiopiSections: [
      {
        id: 'public-prerequis',
        title: 'Public visé et prérequis',
        content: (
          <>
            <p className="mb-2">
              <strong>Public concerné :</strong> développeurs, data engineers, architectes et tech leads
              souhaitant concevoir, construire et déployer des applications IA de niveau production.
            </p>
            <p className="mb-1"><strong>Prérequis :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Pratique courante d'un langage de programmation (Python, JavaScript/TypeScript, Java…).</li>
              <li>Notions de base des APIs et de Git.</li>
            </ul>
            <p className="mt-2">Les prérequis sont vérifiés à l'entrée via un test de positionnement (non éliminatoire, il sert aussi à adapter la session).</p>
          </>
        ),
      },
      {
        id: 'objectifs',
        title: 'Objectifs opérationnels et évaluables',
        content: (
          <>
            <p className="mb-2">À l'issue de la formation, le participant sera capable de :</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Maîtriser les fondamentaux LLM côté ingénierie : architecture, tokens, embeddings, fenêtres de contexte, paramètres d'inférence, modèles open-source et déploiement local, context engineering.</li>
              <li>Intégrer les LLM proprement en production : APIs (Anthropic, OpenAI, Gemini), gestion d'erreurs, retries, rate limits et coûts, tool use, multimodal, sorties structurées validées.</li>
              <li>Concevoir des pipelines RAG du premier prototype au RAG agentique, et arbitrer RAG vs fine-tuning vs long contexte.</li>
              <li>Construire des agents et systèmes multi-agents de production : LangGraph, Agent SDKs, MCP (consommer et publier un serveur), sandboxing.</li>
              <li>Superviser et monitorer les agents IA en production : evals, observabilité (traces, métriques, coûts), sécurité LLM et guardrails, et garantir la conformité réglementaire (RGPD, AI Act) des architectures.</li>
              <li>Travailler en équipe augmentée et accompagner l'adoption des pratiques IA par les équipes de développement : Claude Code, spec-driven development, CI/CD, revues assistées.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'methodes',
        title: 'Méthodes et moyens mobilisés',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Environnements de développement pré-configurés : chaque participant code sur son poste, TP à chaque notion.</li>
            <li>Projet final construit tout au long de la formation : une application agentique complète (RAG + MCP + evals), déployée et évaluée.</li>
            <li>Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).</li>
            <li>Support de cours avec extraits de code, dépôts d'exemples, énoncés et corrigés des TP.</li>
          </ul>
        ),
      },
      {
        id: 'evaluation',
        title: "Modalités d'évaluation et de suivi",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Avant :</strong> questionnaire d'analyse du besoin et des attentes ; test de positionnement (prérequis programmation + notions IA).</li>
            <li><strong>Pendant :</strong> travaux pratiques corrigés à chaque module, avancement du projet final, émargement par demi-journée et rapport de connexion Google Meet.</li>
            <li><strong>En fin de formation :</strong> évaluation finale des acquis (QCM + projet final : application agentique déployée) lors de la dernière séance, questionnaires de satisfaction à chaud puis à froid, attestation de fin de formation.</li>
          </ul>
        ),
      },
      {
        id: 'acces',
        title: "Modalités et délais d'accès",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Inscription par e-mail (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>), téléphone (<a href="tel:+33751474135" className="underline">07 51 47 41 35</a>) ou via le formulaire de contact du site.</li>
            <li>Délai d'accès : 1 jour minimum entre la demande et le début de la formation (hors prise en charge financeur).</li>
            <li>Ouverture de la session à partir de 1 participant ; le planning des séances (45 h) est défini avec les participants à l'inscription.</li>
            <li>
              Avant l'entrée en formation, chaque apprenant reçoit le{' '}
              <a href="/documents/qualiopi/Livret_accueil_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                livret d'accueil (PDF)
              </a>{' '}
              et le{' '}
              <a href="/documents/qualiopi/Reglement_interieur_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                règlement intérieur (PDF)
              </a>.
            </li>
          </ul>
        ),
      },
      {
        id: 'handicap',
        title: 'Accessibilité aux personnes en situation de handicap',
        content: (
          <>
            <p className="mb-2">
              Nos formations à distance peuvent être adaptées aux personnes en situation de handicap. Lors de
              l'inscription, le référent handicap étudie avec le candidat les aménagements nécessaires et mobilise
              si besoin son réseau de partenaires.
            </p>
            <p className="mb-2">
              <strong>Référent handicap :</strong> Mahdi CHEKINI (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>, <a href="tel:+33751474135" className="underline">07 51 47 41 35</a>)
            </p>
            <p>
              <a href="/documents/qualiopi/Accessibilite_handicap_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                Consulter notre politique d'accessibilité (PDF)
              </a>
            </p>
          </>
        ),
      },
      {
        id: 'indicateurs',
        title: 'Indicateurs de résultats',
        content: (
          <p>
            Indicateurs globaux de l'organisme Check Consulting, toutes formations confondues : taux de
            satisfaction 95 %, taux de recommandation 100 %. Indicateurs publiés et mis à jour sur cette page.
          </p>
        ),
      },
    ],
  },
  {
    id: 'management-processus-ia',
    tag: 'Intelligence Artificielle',
    title: "Gérer et transformer les processus de travail des équipes avec l'IA",
    description:
      "Intégrez l'IA dans le management quotidien de votre équipe : stratégie d'intégration responsable (AI Act, RGPD), reconfiguration des processus de travail, prompting avancé et assistants, production de contenus professionnels (textes, tableaux de bord, images, vidéos) et amélioration continue. 18 heures 100 % à distance, avec ateliers sur vos propres processus d'équipe.",
    image: '/images/management-processus-ia.jpg',
    version: 'Programme V1.1',
    pdf: '/documents/Programme_Management_IA_V1.1.pdf',
    keyFacts: [
      { icon: Clock, label: 'Durée', value: '18 h, 3 journées de 6 h (9 h–12 h 30 / 13 h 30–16 h)' },
      { icon: Monitor, label: 'Modalité', value: '100 % à distance (classe virtuelle Google Meet)' },
      { icon: Euro, label: 'Tarif', value: '2 400 € HT (2 880 € TTC) / stagiaire, forfait 18 h' },
      { icon: CalendarClock, label: "Délai d'accès", value: '1 jour minimum entre la demande et le début' },
      { icon: Users, label: 'Effectif', value: 'À partir de 1 participant' },
      { icon: Award, label: 'Sanction', value: 'Attestation de fin de formation' },
    ],
    qualiopiSections: [
      {
        id: 'public-prerequis',
        title: 'Public visé et prérequis',
        content: (
          <>
            <p className="mb-2">
              <strong>Public concerné :</strong> managers de proximité, responsables d'équipe, dirigeants de
              petites structures et entrepreneurs souhaitant intégrer l'IA dans les processus de travail de
              leur équipe.
            </p>
            <p className="mb-1"><strong>Prérequis :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Expérience d'au moins un an en management d'équipe ou en direction de structure.</li>
              <li>Utilisation courante des outils informatiques (bureautique, navigation web, visioconférence).</li>
              <li>Appétence pour les nouvelles technologies numériques.</li>
            </ul>
            <p className="mt-2">Les prérequis sont vérifiés à l'entrée via un test de positionnement.</p>
          </>
        ),
      },
      {
        id: 'objectifs',
        title: 'Objectifs opérationnels et évaluables',
        content: (
          <>
            <p className="mb-2">À l'issue de la formation, le participant sera capable de :</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Élaborer une stratégie d'intégration responsable de l'IA dans les processus de son équipe, en analysant les risques (éthiques, juridiques, sécurité, écologiques) et les opportunités de son contexte (AI Act, RGPD).</li>
              <li>Reconfigurer l'organisation des activités et les processus de travail de l'équipe en combinant capacités de l'IA générative et ressources humaines, en veillant à l'accessibilité et à la réduction de l'impact écologique.</li>
              <li>Élaborer des requêtes et configurations opérationnelles (prompt engineering, assistants personnalisés, RAG) pour maximiser la pertinence des résultats et l'efficacité des processus.</li>
              <li>Créer et améliorer des contenus professionnels (textes, tableaux de bord, images, vidéos) avec l'IA en garantissant qualité, sécurité des données et accessibilité.</li>
              <li>Inscrire les pratiques IA de l'équipe dans une démarche d'amélioration continue : mesure des résultats, veille réglementaire et technologique, ajustement des usages.</li>
            </ol>
          </>
        ),
      },
      {
        id: 'methodes',
        title: 'Méthodes et moyens mobilisés',
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Alternance d'apports théoriques et d'ateliers pratiques menés sur les processus réels des participants (fil rouge sur les 3 journées).</li>
            <li>Classe virtuelle synchrone Google Meet (caméra, partage d'écran, suivi de connexion).</li>
            <li>Accès guidé aux outils d'IA générative du marché (Claude, Gemini, Mistral…) et à des outils de transcription et de création de contenus ; gabarits fournis (charte d'usage IA, matrice de diagnostic des processus, bibliothèque de prompts).</li>
            <li>Support de cours et modèles téléchargeables sur l'espace de la formation.</li>
          </ul>
        ),
      },
      {
        id: 'evaluation',
        title: "Modalités d'évaluation et de suivi",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Avant :</strong> questionnaire d'analyse du besoin et des attentes ; test de positionnement (prérequis).</li>
            <li><strong>Pendant :</strong> ateliers corrigés à chaque journée, émargement par demi-journée et rapport de connexion Google Meet.</li>
            <li><strong>En fin de formation :</strong> évaluation finale des acquis (QCM /10 + atelier fil rouge /10, objectifs atteints à partir de 12/20), questionnaires de satisfaction à chaud puis à froid, attestation de fin de formation.</li>
          </ul>
        ),
      },
      {
        id: 'acces',
        title: "Modalités et délais d'accès",
        content: (
          <ul className="list-disc pl-5 space-y-1">
            <li>Inscription par e-mail (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>), téléphone (<a href="tel:+33751474135" className="underline">07 51 47 41 35</a>) ou via le formulaire de contact du site.</li>
            <li>Délai d'accès : 1 jour minimum entre la demande et le début de la formation (hors prise en charge financeur).</li>
            <li>Ouverture de la session à partir de 1 participant.</li>
            <li>
              Avant l'entrée en formation, chaque apprenant reçoit le{' '}
              <a href="/documents/qualiopi/Livret_accueil_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                livret d'accueil (PDF)
              </a>{' '}
              et le{' '}
              <a href="/documents/qualiopi/Reglement_interieur_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                règlement intérieur (PDF)
              </a>.
            </li>
          </ul>
        ),
      },
      {
        id: 'handicap',
        title: 'Accessibilité aux personnes en situation de handicap',
        content: (
          <>
            <p className="mb-2">
              Nos formations à distance peuvent être adaptées aux personnes en situation de handicap. Lors de
              l'inscription, le référent handicap étudie avec le candidat les aménagements nécessaires et mobilise
              si besoin son réseau de partenaires.
            </p>
            <p className="mb-2">
              <strong>Référent handicap :</strong> Mahdi CHEKINI (<a href="mailto:contact@hi-techacademy.fr" className="underline">contact@hi-techacademy.fr</a>, <a href="tel:+33751474135" className="underline">07 51 47 41 35</a>)
            </p>
            <p>
              <a href="/documents/qualiopi/Accessibilite_handicap_V1.0.pdf" target="_blank" rel="noopener noreferrer" className="underline">
                Consulter notre politique d'accessibilité (PDF)
              </a>
            </p>
          </>
        ),
      },
      {
        id: 'indicateurs',
        title: 'Indicateurs de résultats',
        content: (
          <p>
            Hi-Tech Academy est nouvel entrant pour cette action de formation. Les indicateurs de résultats
            (taux de satisfaction, atteinte des objectifs, assiduité) sont mis en place dès la première session
            et publiés sur cette page.
          </p>
        ),
      },
    ],
  },
];

export function getFormationById(id) {
  return formations.find((f) => f.id === id);
}

// --- Configuration par formation des parcours d'évaluation ---------------
// Les trois domaines d'auto-évaluation de l'analyse du besoin sont stockés
// dans les colonnes historiques level_linux / level_docker / level_kubernetes
// du backend (mêmes colonnes pour toutes les formations, libellés adaptés
// côté interface). Les options doivent rester parmi celles reconnues par la
// note de positionnement du backend (Débutant/Intermédiaire/Confirmé ou
// Aucune notion/Notions/Déjà utilisé).

const defaultNeedsLevels = [
  { key: 'levelLinux', field: 'level_linux', label: 'Linux (ligne de commande)', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelDocker', field: 'level_docker', label: 'Docker / conteneurs', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelKubernetes', field: 'level_kubernetes', label: 'Kubernetes', options: ['Aucune notion', 'Notions', 'Déjà utilisé'] },
];

const pennylaneNeedsLevels = [
  { key: 'levelLinux', field: 'level_linux', label: 'Facturation & devis', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelDocker', field: 'level_docker', label: 'Comptabilité & TVA', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelKubernetes', field: 'level_kubernetes', label: 'Outils numériques de gestion', options: ['Aucune notion', 'Notions', 'Déjà utilisé'] },
];

// Formations IA : les deux premières questions sont volontairement les mêmes
// partout (aisance sur le web, déjà utilisé une IA ?), la troisième est propre
// à la formation. L'ordre d'affichage est celui du tableau, le champ de
// stockage reste la colonne historique indiquée par `field`.
const iaNeedsLevels = [
  { key: 'levelLinux', field: 'level_linux', label: 'Êtes-vous à l\'aise sur le web et les outils numériques (navigation, e-mail, bureautique) ?', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelKubernetes', field: 'level_kubernetes', label: 'Avez-vous déjà utilisé une IA générative (assistant conversationnel, génération d\'images…) ?', options: ['Aucune notion', 'Notions', 'Déjà utilisé'] },
  { key: 'levelDocker', field: 'level_docker', label: 'Rédaction de prompts et usages GenAI', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
];

const iaBusinessNeedsLevels = [
  { key: 'levelLinux', field: 'level_linux', label: 'Êtes-vous à l\'aise sur le web et les outils numériques ?', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelKubernetes', field: 'level_kubernetes', label: 'Avez-vous déjà utilisé une IA générative pour votre activité ?', options: ['Aucune notion', 'Notions', 'Déjà utilisé'] },
  { key: 'levelDocker', field: 'level_docker', label: 'Marketing, vente en ligne et automatisation (agents, n8n)', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
];

const iaTechNeedsLevels = [
  { key: 'levelLinux', field: 'level_linux', label: 'Développement logiciel (langage, Git, APIs)', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelKubernetes', field: 'level_kubernetes', label: 'Avez-vous déjà intégré un LLM dans un projet (API, RAG, agents) ?', options: ['Aucune notion', 'Notions', 'Déjà utilisé'] },
  { key: 'levelDocker', field: 'level_docker', label: 'Production IA : evals, supervision et monitoring des agents', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
];

const managementIaNeedsLevels = [
  { key: 'levelLinux', field: 'level_linux', label: "Management d'équipe", options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelDocker', field: 'level_docker', label: 'Êtes-vous à l\'aise sur le web et les outils numériques ?', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelKubernetes', field: 'level_kubernetes', label: 'Avez-vous déjà utilisé une IA générative avec votre équipe ?', options: ['Aucune notion', 'Notions', 'Déjà utilisé'] },
];

const essentielIaNeedsLevels = [
  { key: 'levelLinux', field: 'level_linux', label: 'Êtes-vous à l\'aise sur le web et les outils numériques (navigation, e-mail, bureautique) ?', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelKubernetes', field: 'level_kubernetes', label: 'Avez-vous déjà utilisé une IA générative dans votre travail ?', options: ['Aucune notion', 'Notions', 'Déjà utilisé'] },
  { key: 'levelDocker', field: 'level_docker', label: 'Cas d\'usage IA dans votre métier (rédaction, analyse, automatisation)', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
];

const essentielAgentsIaNeedsLevels = [
  { key: 'levelLinux', field: 'level_linux', label: 'Êtes-vous à l\'aise sur le web et les outils numériques (navigation, e-mail, bureautique) ?', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
  { key: 'levelKubernetes', field: 'level_kubernetes', label: 'Avez-vous déjà utilisé une IA générative (ChatGPT, Claude, Gemini…) ?', options: ['Aucune notion', 'Notions', 'Déjà utilisé'] },
  { key: 'levelDocker', field: 'level_docker', label: 'Création d\'agents IA et automatisation (GPTs personnalisés, assistants, connecteurs)', options: ['Débutant', 'Intermédiaire', 'Confirmé'] },
];

const needsLevelsByFormation = {
  'facturation-electronique-pennylane': pennylaneNeedsLevels,
  'ia-pour-tous': iaNeedsLevels,
  'essentiel-ia': essentielIaNeedsLevels,
  'essentiel-agents-ia': essentielAgentsIaNeedsLevels,
  'ia-for-business': iaBusinessNeedsLevels,
  'ia-for-tech': iaTechNeedsLevels,
  'management-processus-ia': managementIaNeedsLevels,
};

export function getNeedsLevels(formationId) {
  return needsLevelsByFormation[formationId] ?? defaultNeedsLevels;
}

// Textes du test de positionnement et de l'évaluation finale propres à
// chaque formation (les questions elles-mêmes viennent du backend).
const defaultQuizTexts = {
  intro: "Ce test vérifie vos prérequis (Linux, Docker), situe votre niveau de départ et permet d'adapter l'animation à vos besoins.",
  selfLevelQuestion: 'Comment évaluez-vous votre maîtrise actuelle de Kubernetes ?',
  selfLevelMissing: 'Auto-évaluation Kubernetes',
  selfLevelPdfLabel: 'Maîtrise actuelle de Kubernetes (déclarée)',
  knowledgeSection: 'Connaissances Kubernetes (facultatif)',
  purposeQuestion: 'Selon vous, à quoi sert Kubernetes ?',
  finalPracticalNote: "Partie B (mise en pratique sur AKS) évaluée par le formateur pendant la session ; le total "
    + "/20 est reporté sur l'attestation de fin de formation (seuil indicatif : 60 %).",
};

const pennylaneQuizTexts = {
  intro: "Ce test fait un état des lieux de vos pratiques de facturation et de vos connaissances de la réforme, pour adapter l'animation à vos besoins.",
  selfLevelQuestion: 'Où en êtes-vous de la réforme de la facturation électronique ?',
  selfLevelMissing: 'Auto-évaluation facturation électronique',
  selfLevelPdfLabel: 'Avancement déclaré sur la réforme de la facturation électronique',
  knowledgeSection: 'Connaissances de la réforme (facultatif)',
  purposeQuestion: "Selon vous, qu'est-ce que la réforme de la facturation électronique va changer pour votre entreprise ?",
  finalPracticalNote: "Partie B (atelier fil rouge Pennylane) évaluée par le formateur pendant la session ; le total "
    + "/20 est reporté sur l'attestation de fin de formation (seuil indicatif : 60 %).",
};

const iaQuizTexts = {
  intro: "Ce test fait un état des lieux de vos usages numériques et de vos premières notions d'IA, pour adapter l'animation à vos besoins.",
  selfLevelQuestion: "Où en êtes-vous dans votre usage de l'IA ?",
  selfLevelMissing: 'Auto-évaluation IA',
  selfLevelPdfLabel: "Usage déclaré de l'IA",
  knowledgeSection: 'Connaissances IA (facultatif)',
  purposeQuestion: "Selon vous, que pourrait vous apporter l'IA au quotidien ?",
  finalPracticalNote: "Partie B (atelier « boîte à outils IA ») évaluée par le formateur pendant la session ; le total "
    + "/20 est reporté sur l'attestation de fin de formation (seuil indicatif : 60 %).",
};

const iaBusinessQuizTexts = {
  intro: "Ce test fait un état des lieux de vos usages de l'IA et de vos notions business, pour adapter l'animation à vos besoins.",
  selfLevelQuestion: "Où en êtes-vous de votre projet et de votre usage de l'IA ?",
  selfLevelMissing: 'Auto-évaluation projet & IA',
  selfLevelPdfLabel: "Avancement déclaré (projet et usage de l'IA)",
  knowledgeSection: 'Votre projet (facultatif)',
  purposeQuestion: 'Décrivez en quelques mots votre projet ou idée de business (même embryonnaire).',
  finalPracticalNote: "Partie B (projet fil rouge : micro-business lancé pendant la formation) évaluée par le formateur ; le total "
    + "/20 est reporté sur l'attestation de fin de formation (seuil indicatif : 60 %).",
};

const iaTechQuizTexts = {
  intro: "Ce test situe précisément votre niveau d'ingénierie LLM (APIs, RAG, agents, MCP, evals, supervision) pour calibrer la session, et vérifie vos prérequis de programmation. Il n'est pas éliminatoire.",
  selfLevelQuestion: "Où en êtes-vous de l'intégration de LLM dans vos projets ?",
  selfLevelMissing: 'Auto-évaluation intégration LLM',
  selfLevelPdfLabel: 'Niveau déclaré en intégration de LLM',
  knowledgeSection: 'Votre stack (facultatif)',
  purposeQuestion: "Décrivez votre stack habituelle et un cas d'usage IA que vous aimeriez construire.",
  finalPracticalNote: "Partie B (projet final : application agentique déployée, RAG + MCP + evals) évaluée par le formateur ; le total "
    + "/20 est reporté sur l'attestation de fin de formation (seuil indicatif : 60 %).",
};

const managementIaQuizTexts = {
  intro: "Ce test vérifie vos prérequis (pratique managériale, outils numériques), situe votre usage de l'IA et permet d'adapter l'animation à vos besoins.",
  selfLevelQuestion: "Où en êtes-vous dans votre usage de l'IA avec votre équipe ?",
  selfLevelMissing: 'Auto-évaluation IA',
  selfLevelPdfLabel: "Usage déclaré de l'IA",
  knowledgeSection: 'Connaissances IA (facultatif)',
  purposeQuestion: "Selon vous, que pourrait apporter l'IA aux processus de travail de votre équipe ?",
  finalPracticalNote: "Partie B (atelier fil rouge : transformer un processus de son équipe) évaluée par le formateur pendant la session ; le total "
    + "/20 est reporté sur l'attestation de fin de formation (seuil indicatif : 60 %).",
};

const essentielIaQuizTexts = {
  intro: "Ce test fait un état des lieux de votre pratique numérique et de vos premières notions d'IA, pour adapter l'animation à vos besoins et à votre métier.",
  selfLevelQuestion: "Où en êtes-vous dans votre usage de l'IA ?",
  selfLevelMissing: 'Auto-évaluation IA',
  selfLevelPdfLabel: "Usage déclaré de l'IA",
  knowledgeSection: 'Connaissances IA (facultatif)',
  purposeQuestion: "Selon vous, que pourrait vous apporter l'IA dans votre métier ?",
  finalPracticalNote: "Partie B (atelier « boîte à outils IA métier ») évaluée par le formateur pendant la session ; le total "
    + "/20 est reporté sur l'attestation de fin de formation (seuil indicatif : 60 %).",
};

const essentielAgentsIaQuizTexts = {
  intro: "Ce test fait un état des lieux de vos notions sur les agents IA (prompt système, MCP, coûts, sécurité) pour adapter l'animation à vos besoins. Il n'est pas éliminatoire.",
  selfLevelQuestion: 'Où en êtes-vous dans la création d\'agents IA ?',
  selfLevelMissing: 'Auto-évaluation agents IA',
  selfLevelPdfLabel: 'Niveau déclaré en création d\'agents IA',
  knowledgeSection: 'Connaissances agents IA (facultatif)',
  purposeQuestion: 'Selon vous, à quoi sert un agent IA, et qu\'aimeriez-vous automatiser dans votre quotidien ?',
  finalPracticalNote: 'Partie B (atelier fil rouge : agent conçu, sécurisé, testé et monitoré pendant la session) évaluée par le formateur ; le total '
    + '/20 est reporté sur l\'attestation de fin de formation (seuil indicatif : 60 %).',
};

const quizTextsByFormation = {
  'facturation-electronique-pennylane': pennylaneQuizTexts,
  'ia-pour-tous': iaQuizTexts,
  'essentiel-ia': essentielIaQuizTexts,
  'essentiel-agents-ia': essentielAgentsIaQuizTexts,
  'ia-for-business': iaBusinessQuizTexts,
  'ia-for-tech': iaTechQuizTexts,
  'management-processus-ia': managementIaQuizTexts,
};

export function getQuizTexts(formationId) {
  return quizTextsByFormation[formationId] ?? defaultQuizTexts;
}
