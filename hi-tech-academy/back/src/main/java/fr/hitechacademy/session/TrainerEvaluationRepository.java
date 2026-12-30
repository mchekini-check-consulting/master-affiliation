package fr.hitechacademy.session;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface TrainerEvaluationRepository extends JpaRepository<TrainerEvaluation, UUID> {

    Optional<TrainerEvaluation> findBySessionId(UUID sessionId);
}
