package com.recallup.controller;

import com.recallup.model.*;
import com.recallup.repository.*;
import com.recallup.service.CurrentUser;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/study")
public class StudyController {
    private final QuestionRepository questions;
    private final SessionService sessions;

    public StudyController(QuestionRepository q, SessionService s) {
        questions = q;
        sessions = s;
    }

    @PostMapping("/start")
    public Map<String, Object> start(@RequestBody Map<String, Long> body) {
        return sessions.start(body.get("categoryId"));
    }

    @PostMapping("/{id}/answer")
    public Map<String, Object> answer(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return sessions.answer(id, ((Number) body.get("questionId")).longValue(), (String) body.get("answer"));
    }
}
