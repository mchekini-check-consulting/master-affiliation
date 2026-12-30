import { formations } from './formations';

// Documents envoyés aux apprenants d'une session, en trois vagues (avant la
// formation, accueil, pendant). Le programme et le support de cours dépendent
// de la formation de la session.
//
// ATTENTION : le document CGV n'existe pas encore dans le projet — déposer le
// PDF à public/documents/qualiopi/CGV_V1.0.pdf avant tout envoi de ce document.

const Q = '/documents/qualiopi';

const SUPPORTS = {
  'kubernetes-fondamentaux': `${Q}/Support_de_cours_Kubernetes_V1.0.pdf`,
  'facturation-electronique-pennylane': `${Q}/Support_de_cours_Facturation_Pennylane_V1.0.pdf`,
  'ia-pour-tous': `${Q}/Support_de_cours_IA_Pour_Tous_V1.1.pdf`,
  'essentiel-ia': `${Q}/Support_de_cours_Essentiel_IA_V2.0.pptx`,
  'essentiel-agents-ia': `${Q}/Support_de_cours_Essentiel_Agents_IA_V1.0.pdf`,
  'ia-for-business': `${Q}/Support_de_cours_IA_For_Business_V1.1.pdf`,
  'ia-for-tech': `${Q}/Support_de_cours_IA_For_Tech_V1.1.pdf`,
  'management-processus-ia': `${Q}/Support_de_cours_Management_IA_V1.1.pdf`,
};

// Supports additionnels envoyés pendant la session, propres à une formation
// (en plus du support principal ci-dessus).
const EXTRA_SUPPORTS = {
  'essentiel-agents-ia': [
    {
      key: 'SUPPORT_PRODUCTION',
      label: 'Support de cours « L’IA, des fondamentaux à la production »',
      url: `${Q}/Support_de_cours_IA_Fondamentaux_Production_V1.0.pptx`,
    },
  ],
};

/** La formation dispose-t-elle d'une version FSE de son programme ? */
export function hasFseProgramme(formationId) {
  return Boolean(formations.find((f) => f.id === formationId)?.pdfFse);
}

/** Documents d'une session, dans l'ordre d'envoi, groupés par vague. */
export function sessionDocumentsFor(formationId, { fse = false } = {}) {
  const f = formations.find((x) => x.id === formationId);
  const programme = (fse && f?.pdfFse) || f?.pdf || null;
  return [
    {
      group: 'Avant la formation',
      docs: [
        // Un seul email avec les quatre PDF en pièces jointes
        {
          key: 'PACK_DOCUMENTS',
          label: 'Documents de la formation',
          bundle: [
            { label: 'Règlement intérieur', url: `${Q}/Reglement_interieur_V1.0.pdf` },
            { label: 'Conditions générales de vente', url: `${Q}/CGV_V1.0.pdf` },
            { label: fse ? 'Programme de la formation (version FSE)' : 'Programme de la formation', url: programme },
            { label: "Livret d'accueil", url: `${Q}/Livret_accueil_V1.0.pdf` },
          ],
        },
      ],
    },
    {
      group: 'Accueil',
      docs: [
        // Convocation générée par apprenant (nom, dates, horaires, lien Meet) :
        // plus de PDF statique, le document part en pièce jointe personnalisée.
        { key: 'CONVOCATION', label: 'Convocation', url: null, generated: true },
      ],
    },
    {
      group: 'Pendant la formation',
      docs: [
        { key: 'SUPPORT', label: 'Support de cours', url: SUPPORTS[formationId] ?? null },
        ...(EXTRA_SUPPORTS[formationId] ?? []),
      ],
    },
    {
      group: 'Formateur',
      docs: [
        // Envoyé au formateur (pas aux apprenants) : auto-évaluation remplie
        // après la session, dans le cadre du suivi qualité Qualiopi.
        { key: 'AUTO_EVAL_FORMATEUR', label: "Formulaire d'auto-évaluation du formateur", url: `${Q}/Auto_evaluation_formateur.pdf`, trainer: true },
      ],
    },
  ];
}
