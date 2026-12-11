package com.recallup.repository;

import com.recallup.model.StudySession;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;

public interface StudySessionRepository extends JpaRepository<StudySession, Long> {
    List<StudySession> findByUserIdOrderByStartedAtDesc(Long userId);

    long countByUserId(Long userId);
}
