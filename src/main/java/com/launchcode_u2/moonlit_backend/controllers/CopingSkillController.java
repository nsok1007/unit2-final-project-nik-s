package com.launchcode_u2.moonlit_backend.controllers;

import com.launchcode_u2.moonlit_backend.dtos.CopingSkillDTO;
import com.launchcode_u2.moonlit_backend.models.CopingSkill;
import com.launchcode_u2.moonlit_backend.repositories.CopingSkillRepository;
import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.List;

@RestController
@RequestMapping("/moonlit/copingskills")
public class CopingSkillController {

    @Autowired
    CopingSkillRepository copingSkillRepository;

    // Retrieve ALL coping skills from the database
    // HTTP GET @ http://localhost:8080/moonlit/copingskills
    @GetMapping("")
    public ResponseEntity<?> getAllCopingSkills() {
        List<CopingSkill> allCopingSkills = copingSkillRepository.findAll();
        return new ResponseEntity<>(allCopingSkills, HttpStatus.OK);
    }

    // Retrieve a specific coping skill via id#
    // HTTP GET http://localhost:8080/moonlit/copingskills/details/12 (EX)
    @GetMapping(value="/details/{copingSkillId}", produces= MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getCopingSkillById(@PathVariable int copingSkillId) throws NoResourceFoundException {
        CopingSkill copingSkill = copingSkillRepository.findById(copingSkillId).orElse(null);
        if (copingSkill == null) {
            String path = "/moonlit/copingskills/details/" + copingSkillId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path); // 404 error
        } else {
            return new ResponseEntity<>(copingSkill, HttpStatus.OK); // 200 working
        }
    }

    // Save new coping skill to the database
    // HTTP POST @ http://localhost:8080/moonlit/copingskills/add
    @PostMapping(value="/add", consumes=MediaType.APPLICATION_JSON_VALUE, produces=MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewCopingSkill(@RequestBody CopingSkillDTO copingSkillData ) { // @Valid apparently no longer in use
        CopingSkill copingSkill = copingSkillRepository.findById(copingSkillData.getCopingSkillId()).orElse(null);

        // Might need to include a List array here

        CopingSkill copingSkill = new CopingSkill(copingSkillData.getTitle(), copingSkillData.getDescription(), copingSkillData.isMoonlitDefault());
        copingSkillRepository.save(copingSkill);
        return new ResponseEntity<>(copingSkill, HttpStatus.CREATED); // final version of this stage needs DTO for validation
    }

    // Update coping skill record in the database to REFLECT edits made on front-end
    // HTTP PUT @ http://localhost:8080/moonlit/copingskills/details/12 (EX)
    @PutMapping(value="/details/{copingSkillId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updateCopingSkillById(@PathVariable int copingSkillId) throws NoResourceFoundException {
        CopingSkill copingSkill = copingSkillRepository.findById(copingSkillId).orElse(null);
        if (copingSkill == null) {
            String path = "/moonlit/copingskills/details/" + copingSkillId;
            throw new NoResourceFoundException(HttpMethod.PUT, path, path);
        } else {
            return new ResponseEntity<>(copingSkill, HttpStatus.OK);
        }
    }

    // Delete an existing coping skill from the database
    // HTTP DELTE @ http://localhost:8080/moonlit/copingskills/delete/12 (EX)
    @DeleteMapping(value="/delete/{copingSkillId}")
    public ResponseEntity<?> deleteCopingSkill(@PathVariable int copingSkillId) throws NoResourceFoundException {
        CopingSkill copingSkill = copingSkillRepository.findById(copingSkillId).orElse(null);
        if (copingSkill == null) {
            String path = "/moonlit/copingskills/delete/" + copingSkillId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path); // 404 not found
        } else {
            copingSkillRepository.deleteById(copingSkillId);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
