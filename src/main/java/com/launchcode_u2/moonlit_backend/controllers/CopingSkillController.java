package com.launchcode_u2.moonlit_backend.controllers;

import com.launchcode_u2.moonlit_backend.models.CopingSkill;
import com.launchcode_u2.moonlit_backend.repositories.CopingSkillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.List;

@RestController
@RequestMapping("/copingskills")
public class CopingSkillController {

    @Autowired
    CopingSkillRepository copingSkillRepository;

    // Retrieve ALL coping skills from the database
    // HTTP GET @ http://localhost:8080/copingskills
    @GetMapping("")
    public ResponseEntity<?> getAllCopingSkills() {
        List<CopingSkill> allCopingSkills = copingSkillRepository.findAll();
        return new ResponseEntity<>(allCopingSkills, HttpStatus.OK);
    }

    // Retrieve a specific coping skill via id#
    // HTTP GET http://localhost:8080/copingskills/details/12 (EX)
    @GetMapping(value="/details/{copingSkillId}", produces= MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getCopingSkillById(@PathVariable int copingSkillId) throws NoResourceFoundException {
        CopingSkill copingSkill = copingSkillRepository.findById(copingSkillId).orElse(null);
        if (copingSkill == null) {
            String path = "/copingskills/details/" + copingSkillId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path); // 404 error
        } else {
            return new ResponseEntity<>(copingSkill, HttpStatus.OK); // 200 working
        }
    }

    @PostMapping("/add")
    public String addNewCopingSkill(@RequestParam String title, String description, boolean moonlit_default) {
        CopingSkill newCopingSkill = new CopingSkill(title, description, moonlit_default);
        copingSkillRepository.save(newCopingSkill);
        return "Coping Skill added: " + newCopingSkill; // final version of this stage needs DTO for validation
    }

    @DeleteMapping(value="/delete/{copingSkillId}")
    public ResponseEntity<?> deleteCopingSkill(@PathVariable int copingSkillId) throws NoResourceFoundException {
        CopingSkill copingSkill = copingSkillRepository.findById(copingSkillId).orElse(null);
        if (copingSkill == null) {
            String path = "/copingskills/delete/" + copingSkillId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path); // 404 not found
        } else {
            copingSkillRepository.deleteById(copingSkillId);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
