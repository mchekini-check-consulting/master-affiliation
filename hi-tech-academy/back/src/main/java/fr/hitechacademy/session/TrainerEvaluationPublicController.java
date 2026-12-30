package fr.hitechacademy.session;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

/**
 * Réponse publique à l'auto-évaluation du formateur : le lien emailé porte
 * l'UUID de l'invitation (trainer_evaluations), qui sert de jeton d'accès
 * comme pour les questionnaires de satisfaction.
 */
@RestController
@RequestMapping("/trainer-evaluation")
public class TrainerEvaluationPublicController {

    public record ContextView(String recipientName, String formationTitle, boolean submitted) {}

    public record SubmitRequest(@NotNull Map<String, Object> answers) {}

    private final TrainerEvaluationRepository evaluations;
    private final ObjectMapper mapper;

    public TrainerEvaluationPublicController(TrainerEvaluationRepository evaluations, ObjectMapper mapper) {
        this.evaluations = evaluations;
        this.mapper = mapper;
    }

    @GetMapping("/{id}")
    @Transactional(readOnly = true)
    public ContextView context(@PathVariable UUID id) {
        TrainerEvaluation e = find(id);
        return new ContextView(e.getRecipientName(), e.getSession().getFormationTitle(), e.getSubmittedAt() != null);
    }

    @PostMapping("/{id}")
    @Transactional
    public void submit(@PathVariable UUID id, @RequestBody SubmitRequest body) {
        TrainerEvaluation e = find(id);
        if (e.getSubmittedAt() != null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Ce questionnaire a déjà été renseigné, merci !");
        }
        if (body.answers() == null || body.answers().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Réponses manquantes");
        }
        try {
            e.setAnswers(mapper.writeValueAsString(body.answers()));
        } catch (com.fasterxml.jackson.core.JacksonException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Réponses illisibles");
        }
        e.setSubmittedAt(Instant.now());
    }

    private TrainerEvaluation find(UUID id) {
        return evaluations.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Questionnaire introuvable"));
    }
}
