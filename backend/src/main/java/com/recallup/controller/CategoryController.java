
package com.recallup.controller;

import com.recallup.model.Category;
import com.recallup.model.Question;
import com.recallup.repository.CategoryRepository;
import com.recallup.repository.QuestionRepository;
import com.recallup.repository.StudyAttemptRepository;
import com.recallup.service.CurrentUser;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final CategoryRepository repo;
    private final QuestionRepository questions;
    private final StudyAttemptRepository attempts;
    private final CurrentUser current;

    public CategoryController(
            CategoryRepository repo,
            QuestionRepository questions,
            StudyAttemptRepository attempts,
            CurrentUser current
    ) {
        this.repo = repo;
        this.questions = questions;
        this.attempts = attempts;
        this.current = current;
    }

    public record Body(String name, String description) {}

    @GetMapping
    public List<Category> all() {
        return repo.findByOwnerId(current.get().getId());
    }

    @PostMapping
    public Category create(@RequestBody Body body) {
        Category category = new Category();
        category.setName(body.name());
        category.setDescription(body.description());
        category.setOwner(current.get());

        return repo.save(category);
    }

    @PutMapping("/{id}")
    public Category update(
            @PathVariable Long id,
            @RequestBody Body body
    ) {
        Category category = repo
                .findByIdAndOwnerId(id, current.get().getId())
                .orElseThrow();

        category.setName(body.name());
        category.setDescription(body.description());

        return repo.save(category);
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<?> delete(@PathVariable Long id) {

        Long userId = current.get().getId();

        Category category = repo
                .findByIdAndOwnerId(id, userId)
                .orElseThrow();

        // Find all questions belonging to this category and user.
        List<Question> categoryQuestions =
                questions.findByOwnerIdAndCategoryId(userId, id);

        // Delete their study attempts first to avoid foreign-key errors.
        if (!categoryQuestions.isEmpty()) {
            List<Long> questionIds = categoryQuestions.stream()
                    .map(Question::getId)
                    .toList();

            attempts.deleteByQuestionIds(questionIds);

            // Delete all questions in this category.
            questions.deleteAll(categoryQuestions);
        }

        // Finally, delete the category.
        repo.delete(category);

        return ResponseEntity.ok(
                Map.of(
                        "message",
                        "Category and all its questions deleted successfully."
                )
        );
    }
}
