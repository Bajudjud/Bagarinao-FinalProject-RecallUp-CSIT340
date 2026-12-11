package com.recallup.controller;

import com.recallup.repository.*;
import com.recallup.service.CurrentUser;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
public class DashboardController {
    private final CurrentUser current;
    private final QuestionRepository q;
    private final CategoryRepository c;
    private final StudySessionRepository s;

    public DashboardController(CurrentUser u, QuestionRepository q, CategoryRepository c, StudySessionRepository s) {
        current = u;
        this.q = q;
        this.c = c;
        this.s = s;
    }

    @GetMapping("/dashboard")
    public Map<String, Object> dashboard() {
        Long id = current.get().getId();
        var sessions = s.findByUserIdOrderByStartedAtDesc(id);
        long done = sessions.stream().filter(x -> x.isCompleted()).count();
        return Map.of("questionCount", q.countByOwnerId(id), "categoryCount", c.findByOwnerId(id).size(),
                "sessionCount", sessions.size(), "completedSessions", done, "recentSessions",
                sessions.stream().limit(5)
                        .map(x -> Map.of("id", x.getId(), "startedAt", x.getStartedAt(), "completed", x.isCompleted(),
                                "correctAttempts", x.getCorrectAttempts(), "wrongAttempts", x.getWrongAttempts()))
                        .toList());
    }

    @GetMapping("/reports")
    public List<Map<String, Object>> reports() {
        return s.findByUserIdOrderByStartedAtDesc(current.get().getId()).stream().map(x -> Map.<String, Object>of("id",
                x.getId(), "startedAt", x.getStartedAt(), "completed", x.isCompleted(), "totalQuestions",
                x.getTotalQuestions(), "correctAttempts", x.getCorrectAttempts(), "wrongAttempts", x.getWrongAttempts(),
                "accuracy",
                x.getCorrectAttempts() + x.getWrongAttempts() == 0 ? 0
                        : Math.round(100.0 * x.getCorrectAttempts() / (x.getCorrectAttempts() + x.getWrongAttempts()))))
                .toList();
    }
}
