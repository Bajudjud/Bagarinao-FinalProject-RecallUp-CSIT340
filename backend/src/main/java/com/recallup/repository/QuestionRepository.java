package com.recallup.repository;

import com.recallup.model.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;

public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findByOwnerId(Long ownerId);

    List<Question> findByOwnerIdAndCategoryId(Long ownerId, Long categoryId);

    Optional<Question> findByIdAndOwnerId(Long id, Long ownerId);

    long countByOwnerId(Long ownerId);
}
