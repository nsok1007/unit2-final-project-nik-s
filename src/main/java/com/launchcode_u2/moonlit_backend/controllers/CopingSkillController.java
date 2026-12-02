package com.launchcode_u2.moonlit_backend.controllers;

import com.launchcode_u2.moonlit_backend.models.CopingSkill;
import com.launchcode_u2.moonlit_backend.repositories.CopingSkillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/copingskills")
public class CopingSkillController {

    @Autowired
    CopingSkillRepository copingSkillRepository;

    @GetMapping("")
    public List<?> getAllCopingSkills() {
        return copingSkillRepository.findAll();
    }

    @GetMapping("/details/{copingSkillId}")
    public CopingSkill getCopingSkillById(@PathVariable int copingSkillId) {
        return copingSkillRepository.findById(copingSkillId).orElse(null);
    }

    @PostMapping("/add")
    public String addNewCopingSkill(@RequestParam String title, String description, boolean moonlit_default) {
        CopingSkill newCopingSkill = new CopingSkill(title, description, moonlit_default);
        copingSkillRepository.save(newCopingSkill);
        return "Coping Skill added: " + newCopingSkill;
    }
}
