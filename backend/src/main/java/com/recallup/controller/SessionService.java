package com.recallup.controller;

import com.recallup.model.*;
import com.recallup.repository.*;
import com.recallup.service.CurrentUser;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class SessionService {
    private final QuestionRepository questions;
    private final StudySessionRepository sessions;
    private final StudyAttemptRepository attempts;
    private final CurrentUser current;
    private final Map<Long, Deque<Long>> queues = new java.util.concurrent.ConcurrentHashMap<>();

    public SessionService(QuestionRepository q, StudySessionRepository s, StudyAttemptRepository a, CurrentUser c) {
        questions = q;
        sessions = s;
        attempts = a;
        current = c;
    }

    public Map<String, Object> start(Long categoryId) {
        var list = categoryId == null ? questions.findByOwnerId(current.get().getId())
                : questions.findByOwnerIdAndCategoryId(current.get().getId(), categoryId);
        if (list.isEmpty())
            throw new IllegalArgumentException("No questions found in this category");
        Collections.shuffle(list);
        StudySession ss = new StudySession();
        ss.setUser(current.get());
        ss.setTotalQuestions(list.size());
        sessions.save(ss);
        Deque<Long> queue = new ArrayDeque<>();
        list.forEach(q -> queue.add(q.getId()));
        queues.put(ss.getId(), queue);
        return next(ss, queue);
    }

    public Map<String, Object> answer(Long sessionId, Long questionId, String answer) {
        StudySession ss = sessions.findById(sessionId).orElseThrow();
        if (!ss.getUser().getId().equals(current.get().getId()))
            throw new RuntimeException("Forbidden");
        Deque<Long> q = queues.get(sessionId);
        if (q == null || q.isEmpty())
            throw new IllegalStateException("Session is complete");
        Long expected = q.peekFirst();
        if (!expected.equals(questionId))
            throw new IllegalArgumentException("Question is not the active question");
        Question question = questions.findById(questionId).orElseThrow();
        boolean correct = Arrays.stream(question.getAnswer().split("\\|\\|"))
                .map(this::normalize).anyMatch(candidate -> candidate.equals(normalize(answer)));
        q.removeFirst();
        if (!correct) {
            q.addLast(questionId);
            ss.setWrongAttempts(ss.getWrongAttempts() + 1);
        } else
            ss.setCorrectAttempts(ss.getCorrectAttempts() + 1);
        StudyAttempt a = new StudyAttempt();
        a.setSession(ss);
        a.setQuestion(question);
        a.setSubmittedAnswer(answer);
        a.setCorrect(correct);
        attempts.save(a);
        boolean done = q.isEmpty();
        if (done) {
            ss.setCompleted(true);
            ss.setCompletedAt(java.time.LocalDateTime.now());
            queues.remove(sessionId);
        }
        sessions.save(ss);
        Map<String, Object> result = new HashMap<>();
        result.put("correct", correct);
        result.put("correctAnswer", question.getAnswer());
        result.put("explanation", question.getExplanation());
        result.put("remaining", q.size());
        result.put("completed", done);
        if (!done) {
            Question next = questions.findById(q.peekFirst()).orElseThrow();
            result.put("question", Map.of("id", next.getId(), "prompt", next.getPrompt()));
        }
        return result;
    }

    private String normalize(String s) {
        return s == null ? "" : s.trim().toLowerCase().replaceAll("\\s+", " ");
    }

    private Map<String, Object> next(StudySession ss, Deque<Long> q) {
        Question x = questions.findById(q.peekFirst()).orElseThrow();
        return Map.of("sessionId", ss.getId(), "total", ss.getTotalQuestions(), "remaining", q.size(), "question",
                Map.of("id", x.getId(), "prompt", x.getPrompt()));
    }
}
