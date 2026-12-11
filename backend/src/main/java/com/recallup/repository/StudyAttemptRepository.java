
package com.recallup.repository;

import com.recallup.model.StudyAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudyAttemptRepository
        extends JpaRepository<StudyAttempt, Long> {

    @Modifying
    @Query("""
        DELETE FROM StudyAttempt a
        WHERE a.question.id IN :questionIds
    """)
    void deleteByQuestionIds(
            @Param("questionIds") List<Long> questionIds
    );
}
