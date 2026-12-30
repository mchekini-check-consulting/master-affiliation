package fr.hitechacademy.session;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

/**
 * Auto-évaluation de la session par le formateur. Une ligne par session,
 * créée à l'envoi de l'invitation (invitedAt) ; la réponse du formateur
 * remplit answers (JSON clé → valeur, questions dans
 * src/data/trainerEvaluationData.js) et submittedAt. L'UUID de la ligne sert
 * de jeton dans le lien public, comme pour les questionnaires de satisfaction.
 */
@Entity
@Table(name = "trainer_evaluations")
public class TrainerEvaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id", nullable = false)
    private TrainingSession session;

    @Column(nullable = false)
    private String recipientEmail;
    @Column(nullable = false)
    private String recipientName;

    @Column(nullable = false)
    private Instant invitedAt = Instant.now();
    private Instant submittedAt;

    @Column(columnDefinition = "text")
    private String answers;

    public UUID getId() { return id; }
    public TrainingSession getSession() { return session; }
    public void setSession(TrainingSession session) { this.session = session; }
    public String getRecipientEmail() { return recipientEmail; }
    public void setRecipientEmail(String recipientEmail) { this.recipientEmail = recipientEmail; }
    public String getRecipientName() { return recipientName; }
    public void setRecipientName(String recipientName) { this.recipientName = recipientName; }
    public Instant getInvitedAt() { return invitedAt; }
    public void setInvitedAt(Instant invitedAt) { this.invitedAt = invitedAt; }
    public Instant getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(Instant submittedAt) { this.submittedAt = submittedAt; }
    public String getAnswers() { return answers; }
    public void setAnswers(String answers) { this.answers = answers; }
}
