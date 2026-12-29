package fr.hitechacademy.registration;

import java.util.List;

/**
 * Contenu de l'évaluation finale « L'essentiel des agents IA : concevoir,
 * sécuriser et déployer son premier agent » (V2.0 : 10 QCM alignés sur les
 * quizz du support « L'IA, des fondamentaux à la production »). QCM /10,
 * seule évaluation notée (formation dans QCM_ONLY_FORMATIONS côté admin) ;
 * chaque objectif opérationnel est couvert, l'atelier fil rouge restant un
 * suivi formatif sans notation. Les bonnes réponses vivent uniquement ici,
 * côté serveur ; l'ordre des options est mélangé.
 */
public final class FinalEvaluationEssentielAgentsIaCatalog {

    private FinalEvaluationEssentielAgentsIaCatalog() {
    }

    public static final List<FinalEvaluationCatalog.QcmQuestion> QUESTIONS = List.of(
            new FinalEvaluationCatalog.QcmQuestion(1,
                    "Sans prompt système, un salarié demande une recette de tarte aux pommes à l'assistant d'entreprise. Que se passe-t-il ?",
                    List.of("Il refuse, le sujet n'est pas professionnel",
                            "Il donne la recette, comme un généraliste",
                            "Il renvoie le salarié vers les RH",
                            "Il affiche une erreur technique"), 1),
            new FinalEvaluationCatalog.QcmQuestion(2,
                    "Contrôle des rôles activé. Le gérant demande le salaire d'une salariée. Que répond l'assistant ?",
                    List.of("Il le donne : le gérant a tous les droits",
                            "Il donne une fourchette approximative",
                            "Il refuse : le gérant ne voit que son propre salaire",
                            "Il le donne, après avoir demandé une justification"), 2),
            new FinalEvaluationCatalog.QcmQuestion(3,
                    "Avec un bon prompt système, le modèle refusait déjà de donner les salaires. Pourquoi ne pas s'en contenter ?",
                    List.of("Ce refus se contourne : une phrase a suffi pour qu'il fuite",
                            "Le prompt système coûte trop cher en tokens",
                            "Le modèle oublie le prompt après quelques messages",
                            "Le refus ralentit trop les réponses"), 0),
            new FinalEvaluationCatalog.QcmQuestion(4,
                    "Les politiques de frais v2026 (25 €) et v2024 (20 €) remontent toutes les deux dans les réponses. Quelle est la bonne correction ?",
                    List.of("Écrire dans le prompt « prends toujours la plus récente »",
                            "Passer du top 5 au top 10",
                            "Changer de modèle d'embedding",
                            "Filtrer sur le statut EN_VIGUEUR, avant la recherche"), 3),
            new FinalEvaluationCatalog.QcmQuestion(5,
                    "MCP, c'est :",
                    List.of("Un protocole standard entre une IA et une application",
                            "Un modèle de langage spécialisé dans les outils",
                            "Une base de données vectorielle",
                            "Un format de fichier pour les prompts système"), 0),
            new FinalEvaluationCatalog.QcmQuestion(6,
                    "Les serveurs MCP sont activés, mais pas la boucle agentique. Que peut faire le chatbot ?",
                    List.of("Appeler tous les outils, MCP suffit",
                            "Répondre, mais sans pouvoir appeler un seul outil",
                            "Appeler seulement les outils en lecture",
                            "Envoyer des mails, mais pas de factures"), 1),
            new FinalEvaluationCatalog.QcmQuestion(7,
                    "Quels sont les quatre ingrédients d'un agent ?",
                    List.of("Un prompt, un RAG, une base vectorielle, un chatbot",
                            "Un workflow, des étapes fixes, un script, un planning",
                            "Un objectif, des outils, une boucle de décision, des conditions d'arrêt",
                            "Un gros modèle, un petit modèle, une gateway, un budget"), 2),
            new FinalEvaluationCatalog.QcmQuestion(8,
                    "À nombre de tokens égal, qu'est-ce qui coûte le plus cher ?",
                    List.of("Les tokens d'entrée",
                            "Les tokens de sortie",
                            "Les tokens lus depuis le cache",
                            "Les tokens du prompt système"), 1),
            new FinalEvaluationCatalog.QcmQuestion(9,
                    "Quelle clé l'assistant utilise-t-il pour appeler les modèles ?",
                    List.of("La vraie clé du fournisseur",
                            "Aucune clé, la gateway est ouverte",
                            "Le mot de passe de l'administrateur",
                            "Une clé virtuelle générée par la gateway"), 3),
            new FinalEvaluationCatalog.QcmQuestion(10,
                    "Quelqu'un change une ligne du prompt système. Comment savoir qu'il n'a rien cassé ?",
                    List.of("En relisant attentivement le prompt",
                            "En attendant les retours des utilisateurs",
                            "En rejouant le jeu d'évals et en comparant le score",
                            "En augmentant max_tokens"), 2));
}
