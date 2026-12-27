package com.smartjobplanner.controller;

import com.smartjobplanner.dto.request.SkillRequest;
import com.smartjobplanner.entity.Skill;
import com.smartjobplanner.service.SkillService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/skills")
public class SkillController {
    private final SkillService skillService;
    public SkillController(SkillService skillService) { this.skillService = skillService; }

    @GetMapping public List<Skill> getAllSkills() { return skillService.getAllSkills(); }
    @GetMapping("/{id}") public Skill getSkill(@PathVariable Long id) { return skillService.getSkillById(id); }
    @GetMapping("/search") public List<Skill> searchSkills(@RequestParam(required = false) String keyword) { return skillService.searchSkills(keyword); }
    @GetMapping("/category/{category}") public List<Skill> getByCategory(@PathVariable String category) { return skillService.getSkillsByCategory(category); }
    @PostMapping public ResponseEntity<Skill> createSkill(@Valid @RequestBody SkillRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(skillService.createSkill(request));
    }
    @PutMapping("/{id}") public Skill updateSkill(@PathVariable Long id, @Valid @RequestBody SkillRequest request) {
        return skillService.updateSkill(id, request);
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> deleteSkill(@PathVariable Long id) {
        skillService.deleteSkill(id);
        return ResponseEntity.noContent().build();
    }
}
