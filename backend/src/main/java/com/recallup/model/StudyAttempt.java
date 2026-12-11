package com.recallup.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class StudyAttempt {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false)
    private StudySession session;
    @ManyToOne(optional = false)
    private Question question;
    @Column(length = 2000)
    private String submittedAnswer;
    private boolean correct;
    private LocalDateTime attemptedAt = LocalDateTime.now();

    public Long getId() {
        return id;
    }

    public StudySession getSession() {
        return session;
    }

    public void setSession(StudySession v) {
        session = v;
    }

    public Question getQuestion() {
        return question;
    }

    public void setQuestion(Question v) {
        question = v;
    }

    public String getSubmittedAnswer() {
        return submittedAnswer;
    }

    public void setSubmittedAnswer(String v) {
        submittedAnswer = v;
    }

    public boolean isCorrect() {
        return correct;
    }

    public void setCorrect(boolean v) {
        correct = v;
    }

    public LocalDateTime getAttemptedAt() {
        return attemptedAt;
    }
}
