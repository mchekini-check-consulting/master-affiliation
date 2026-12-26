package fr.hitechacademy.registration;

import java.util.List;

/**
 * Contenu du test de positionnement « L'essentiel des agents IA : concevoir,
 * sécuriser et déployer son premier agent » (V1.0 du 15/11/2026). Le test
 * vérifie le prérequis (usage d'une IA générative) et situe les notions sur
 * les agents (prompt système, rôles, MCP, gateway, coûts, evals, sécurité)
 * pour adapter la session ; il n'est pas éliminatoire. Les bonnes réponses
 * vivent uniquement ici, côté serveur ; l'ordre des options est mélangé.
 */
public final class PositioningTestEssentielAgentsIaCatalog {

    private PositioningTestEssentielAgentsIaCatalog() {
    }

    public static final List<String> SELF_LEVELS = List.of(
            "Débutant (j'utilise une IA conversationnelle, je n'ai jamais créé d'agent)",
            "Notions (j'ai déjà configuré un assistant ou un GPT personnalisé avec des instructions)",
            "Intermédiaire (j'ai déjà connecté une IA à des outils ou automatisé des tâches)");

    public static final List<String> KNOWN_TERMS = List.of(
            "Agent IA",
            "Prompt système",
            "MCP",
            "AI gateway",
            "Routeur de modèles",
            "Evals",
            "Prompt injection");

    public static final List<PositioningTestCatalog.QcmQuestion> QUESTIONS = List.of(
            new PositioningTestCatalog.QcmQuestion(1, "Les agents IA : notions",
                    "Un agent IA se distingue d'un simple assistant conversationnel parce qu'il...",
                    List.of("répond plus vite",
                            "fonctionne sans connexion internet",
                            "peut enchaîner des actions et utiliser des outils pour accomplir une tâche",
                            "est toujours gratuit"), 2),
            new PositioningTestCatalog.QcmQuestion(2, "Les agents IA : notions",
                    "Le « prompt système » d'un agent sert à...",
                    List.of("définir son identité, son rôle et ses règles de conduite, invisibles pour l'utilisateur",
                            "afficher un message d'accueil à l'utilisateur",
                            "mettre à jour le modèle automatiquement",
                            "chiffrer les conversations"), 0),
            new PositioningTestCatalog.QcmQuestion(3, "Les agents IA : notions",
                    "Dans une conversation avec un modèle, les « rôles » (system, user, assistant) servent à...",
                    List.of("classer les utilisateurs par niveau d'abonnement",
                            "distinguer qui parle : les consignes de l'organisateur, les messages de l'utilisateur et les réponses de l'IA",
                            "choisir la langue de la réponse",
                            "répartir la facture entre plusieurs services"), 1),
            new PositioningTestCatalog.QcmQuestion(4, "Les agents IA : notions",
                    "Le MCP (Model Context Protocol) sert à...",
                    List.of("mesurer la vitesse du modèle",
                            "compresser les conversations trop longues",
                            "remplacer le prompt système",
                            "connecter un agent à des outils et des sources de données externes de façon standardisée"), 3),
            new PositioningTestCatalog.QcmQuestion(5, "Exploitation : coûts, qualité, sécurité",
                    "Une AI gateway (passerelle IA) sert notamment à...",
                    List.of("générer des images plus réalistes",
                            "centraliser les appels aux modèles pour contrôler accès, quotas et suivi des coûts",
                            "héberger le site web de l'entreprise",
                            "traduire les prompts en anglais"), 1),
            new PositioningTestCatalog.QcmQuestion(6, "Exploitation : coûts, qualité, sécurité",
                    "Un « routeur de modèles » permet d'optimiser les coûts en...",
                    List.of("coupant la connexion après chaque réponse",
                            "supprimant l'historique des conversations",
                            "envoyant chaque requête vers le modèle le moins cher capable d'y répondre correctement",
                            "limitant le nombre d'utilisateurs"), 2),
            new PositioningTestCatalog.QcmQuestion(7, "Exploitation : coûts, qualité, sécurité",
                    "Les « evals » d'un agent IA consistent à...",
                    List.of("tester ses réponses sur des jeux de cas pour mesurer la qualité avant et après chaque changement",
                            "évaluer le prix de l'abonnement",
                            "noter les utilisateurs de l'agent",
                            "compter le nombre de conversations par jour"), 0),
            new PositioningTestCatalog.QcmQuestion(8, "Exploitation : coûts, qualité, sécurité",
                    "La « prompt injection » désigne...",
                    List.of("l'ajout automatique d'exemples dans un prompt",
                            "une technique pour accélérer les réponses",
                            "un texte malveillant glissé dans le contenu traité pour détourner les consignes de l'agent",
                            "l'envoi du même prompt à plusieurs modèles"), 2));
}
