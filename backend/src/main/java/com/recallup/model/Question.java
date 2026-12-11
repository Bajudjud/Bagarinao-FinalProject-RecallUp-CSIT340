package com.recallup.model;

import jakarta.persistence.*;

@Entity
public class Question {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 2000)
    private String prompt;
    @Column(nullable = false, length = 2000)
    private String answer;
    @Column(length = 1000)
    private String explanation;
    @ManyToOne(optional = false)
    private Category category;
    @ManyToOne(optional = false)
    private User owner;

    public Long getId() {
        return id;
    }

    public String getPrompt() {
        return prompt;
    }

    public void setPrompt(String v) {
        prompt = v;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String v) {
        answer = v;
    }

    public String getExplanation() {
        return explanation;
    }

    public void setExplanation(String v) {
        explanation = v;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category v) {
        category = v;
    }

    public User getOwner() {
        return owner;
    }

    public void setOwner(User v) {
        owner = v;
    }
}
