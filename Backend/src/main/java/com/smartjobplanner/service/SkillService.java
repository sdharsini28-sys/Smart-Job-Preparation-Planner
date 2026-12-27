package com.smartjobplanner.service;

import com.smartjobplanner.dto.request.SkillRequest;
import com.smartjobplanner.entity.Skill;
import com.smartjobplanner.exception.BadRequestException;
import com.smartjobplanner.exception.ResourceNotFoundException;
import com.smartjobplanner.repository.SkillRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class SkillService {
    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) { this.skillRepository = skillRepository; }

    @Transactional(readOnly = true)
    public List<Skill> getAllSkills() { return skillRepository.findAll(); }

    @Transactional(readOnly = true)
    public Skill getSkillById(Long id) {
        return skillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Skill> searchSkills(String keyword) {
        if (keyword == null || keyword.isBlank()) return getAllSkills();
        return skillRepository.findByNameContainingIgnoreCase(keyword.trim());
    }

    @Transactional(readOnly = true)
    public List<Skill> getSkillsByCategory(String category) {
        return skillRepository.findByCategoryIgnoreCase(category);
    }

    public Skill createSkill(SkillRequest request) {
        String name = request.getName().trim();
        if (skillRepository.existsByNameIgnoreCase(name)) {
            throw new BadRequestException("A skill with this name already exists");
        }
        Skill skill = new Skill();
        applyRequest(skill, request);
        return skillRepository.save(skill);
    }

    public Skill updateSkill(Long id, SkillRequest request) {
        Skill skill = getSkillById(id);
        String name = request.getName().trim();
        skillRepository.findByNameIgnoreCase(name).ifPresent(existing -> {
            if (!existing.getId().equals(id)) throw new BadRequestException("A skill with this name already exists");
        });
        applyRequest(skill, request);
        return skillRepository.save(skill);
    }

    public void deleteSkill(Long id) {
        Skill skill = getSkillById(id);
        skillRepository.delete(skill);
    }

    private void applyRequest(Skill skill, SkillRequest request) {
        skill.setName(request.getName().trim());
        skill.setCategory(request.getCategory());
        skill.setDescription(request.getDescription());
        skill.setDifficultyLevel(request.getDifficultyLevel() == null ? 1 : request.getDifficultyLevel());
    }
}
