package com.recallup.repository;

import com.recallup.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    List<Category> findByOwnerId(Long ownerId);

    Optional<Category> findByIdAndOwnerId(Long id, Long ownerId);
}
