// Auto-évaluation de la formation par le formateur, transcription fidèle du
// document de référence (public/documents/qualiopi/Auto_evaluation_formateur.pdf).
// Consommée par la page publique de réponse (lien emailé au formateur) et par
// l'admin (visualisation), sur le même modèle que satisfactionData.js.

const OUI_NON = ['Oui', 'Non'];

export const TRAINER_EVALUATION = {
  title: 'Auto-évaluation de la formation par le formateur',
  intro:
    "Ce questionnaire a pour but de faire un bilan du déroulement de cette session de formation : "
    + "chaque formateur s'auto-évalue via les critères ci-dessous, à la fin de la dernière séance.\n\n"
    + "Il sert aussi à remonter les aléas, difficultés et réclamations reçus oralement, et à proposer "
    + 'des améliorations.',
  questions: [
    { key: 'preparation', type: 'radio', label: 'Le processus de préparation de la formation en amont est-il suffisant ?', options: OUI_NON },
    { key: 'presentation_participants', type: 'radio', label: 'La présentation des différents participants et formateurs a été faite', options: OUI_NON },
    { key: 'explication_regles', type: 'radio', label: "L'explication des règles, du déroulé des séances, des temps de pauses a été claire", options: OUI_NON },
    { key: 'gestion_temps', type: 'radio', label: 'Je gère correctement le temps imparti pour respecter le planning des journées', options: OUI_NON },
    { key: 'methodes_apprentissage', type: 'radio', label: "J'alterne différentes méthodes d'apprentissage selon les activités et selon l'expérience des apprenants", options: OUI_NON },
    { key: 'supports', type: 'radio', label: "J'utilise et je fais utiliser différents supports de formations aux apprenants", options: OUI_NON },
    { key: 'evaluation_objective', type: 'radio', label: "J'ai construit une forme d'évaluation objective et l'ai appliquée durant la formation (avec critères, indicateurs, mesures)", options: OUI_NON },
    { key: 'evaluation_reguliere', type: 'radio', label: "J'évalue régulièrement le niveau d'acquisition des apprenants sous différentes formes", options: OUI_NON },
    { key: 'benefices', type: 'radio', label: "Je verbalise les bénéfices et les conséquences positives perçues pour l'avenir", options: OUI_NON },
    { key: 'aleas', type: 'text', label: 'Aléas, difficultés ou réclamations remontés par les apprenants', optional: true },
    { key: 'ameliorations', type: 'text', label: 'Améliorations envisagées sur les différents points abordés précédemment', optional: true },
  ],
};
