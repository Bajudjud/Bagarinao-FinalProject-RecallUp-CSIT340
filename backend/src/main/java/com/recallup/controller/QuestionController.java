
package com.recallup.controller;

import com.recallup.model.*;
import com.recallup.repository.*;
import com.recallup.service.CurrentUser;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionRepository questions;
    private final CategoryRepository categories;
    private final StudyAttemptRepository attempts;
    private final CurrentUser current;

    public QuestionController(
            QuestionRepository q,
            CategoryRepository c,
            StudyAttemptRepository a,
            CurrentUser u
    ) {
        questions = q;
        categories = c;
        attempts = a;
        current = u;
    }

    public record Body(
            String prompt,
            String answer,
            String explanation,
            Long categoryId
    ) {}

    @GetMapping
    public List<Question> all(
            @RequestParam(required = false) Long categoryId
    ) {
        return categoryId == null
                ? questions.findByOwnerId(current.get().getId())
                : questions.findByOwnerIdAndCategoryId(
                        current.get().getId(), categoryId
                );
    }

    @PostMapping
    public Question create(@RequestBody Body b) {
        Question q = new Question();
        apply(q, b);
        return questions.save(q);
    }

    @PutMapping("/{id}")
    public Question update(
            @PathVariable Long id,
            @RequestBody Body b
    ) {
        Question q = questions
                .findByIdAndOwnerId(id, current.get().getId())
                .orElseThrow();

        apply(q, b);
        return questions.save(q);
    }

    private void apply(Question q, Body b) {
        q.setPrompt(b.prompt());
        q.setAnswer(b.answer());
        q.setExplanation(b.explanation());
        q.setOwner(current.get());

        q.setCategory(
                categories.findByIdAndOwnerId(
                        b.categoryId(),
                        current.get().getId()
                ).orElseThrow()
        );
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<?> delete(@PathVariable Long id) {

        Question question = questions
                .findByIdAndOwnerId(id, current.get().getId())
                .orElseThrow();

        // Delete study attempts associated with this question first.
        attempts.deleteByQuestionIds(List.of(question.getId()));

        // Delete only the selected question.
        questions.delete(question);

        return ResponseEntity.ok(
                Map.of("message", "Question deleted successfully.")
        );
    }
}
