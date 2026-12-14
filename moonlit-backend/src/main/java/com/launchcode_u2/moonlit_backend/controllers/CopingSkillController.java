package com.launchcode_u2.moonlit_backend.controllers;

import com.launchcode_u2.moonlit_backend.dtos.CopingSkillDTO;
import com.launchcode_u2.moonlit_backend.models.CopingSkill;
import com.launchcode_u2.moonlit_backend.models.User;
import com.launchcode_u2.moonlit_backend.models.UserLibrary;
import com.launchcode_u2.moonlit_backend.repositories.CopingSkillRepository;
import com.launchcode_u2.moonlit_backend.repositories.UserLibraryRepository;
import com.launchcode_u2.moonlit_backend.repositories.UserRepository;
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
@CrossOrigin(origins = "http://localhost:5173")
public class CopingSkillController {

    @Autowired
    CopingSkillRepository copingSkillRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    UserLibraryRepository userLibraryRepository;

    // Retrieve ALL coping skills from the database
    // HTTP GET @ http://localhost:8080/moonlit/copingskills
    @GetMapping("")
    public ResponseEntity<?> getAllCopingSkills() {
        List<CopingSkill> allCopingSkills = copingSkillRepository.findAll();
        return new ResponseEntity<>(allCopingSkills, HttpStatus.OK);
    }

    // Retrieve a specific coping skill via id#
    // HTTP GET http://localhost:8080/moonlit/copingskills/details/16 (EX)
    @GetMapping(value="/details/{copingSkillId}", produces= MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getCopingSkillById(@PathVariable Long copingSkillId) throws NoResourceFoundException {
        CopingSkill copingSkill = copingSkillRepository.findById(copingSkillId).orElse(null);
        if (copingSkill == null) {
            String path = "/moonlit/copingskills/details/" + copingSkillId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path); // 404 error
        } else {
            return new ResponseEntity<>(copingSkill, HttpStatus.OK); // 200 working
        }
    }

    // Save new custom coping skill to the database
    // HTTP POST @ http://localhost:8080/moonlit/copingskills/add
    @PostMapping(value="/add", consumes=MediaType.APPLICATION_JSON_VALUE, produces=MediaType.APPLICATION_JSON_VALUE) //double check if consumes=MediaType is required
    public ResponseEntity<?> addNewCopingSkill(@RequestBody CopingSkillDTO copingSkillData) {
        User user = userRepository.findById(copingSkillData.getUserId()).orElse(null);
        CopingSkill copingSkill = new CopingSkill(copingSkillData.getTitle(), copingSkillData.getDescription(), false);
        copingSkillRepository.save(copingSkill);
        UserLibrary userLibrary = new UserLibrary(user, copingSkill);
        userLibraryRepository.save(userLibrary);
        return new ResponseEntity<>(copingSkill, HttpStatus.CREATED); // 201 success
    }


    // DELETE FOLLOWING REQUEST PRIOR TO CODEBASE SUBMISSION
    // POST Request --> used to populate default coping skills into DB *ONLY*
//    @PostMapping(value="/add/default", consumes=MediaType.APPLICATION_JSON_VALUE, produces=MediaType.APPLICATION_JSON_VALUE) //double check if consumes=MediaType is required
//    public ResponseEntity<?> addNewCopingSkill(@RequestBody CopingSkillDTO copingSkillData) {
//        CopingSkill copingSkill = new CopingSkill(copingSkillData.getTitle(), copingSkillData.getDescription(), true);
//        copingSkillRepository.save(copingSkill);
//        return new ResponseEntity<>(copingSkill, HttpStatus.CREATED);
//    }

    // Update coping skill record in the database to REFLECT edits made on front-end
    // HTTP PUT @ http://localhost:8080/moonlit/copingskills/details/16 (EX)
    @PutMapping(value="/details/{copingSkillId}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CopingSkill> updateCopingSkillById(@PathVariable Long copingSkillId, @RequestBody CopingSkillDTO copingSkillData) throws NoResourceFoundException {
        CopingSkill copingSkill = copingSkillRepository.findById(copingSkillId).orElse(null);
        if (copingSkill == null) {
            String path = "/moonlit/copingskills/details/" + copingSkillId;
            throw new NoResourceFoundException(HttpMethod.PUT, path, path);
        } else if (copingSkill.isMoonlitDefault() == false ) {
            copingSkill.setTitle(copingSkillData.getTitle());
            copingSkill.setDescription(copingSkillData.getDescription());
            copingSkillRepository.save(copingSkill);
            return new ResponseEntity<>(copingSkill, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.FORBIDDEN);
        }
    }

    // Delete an existing custom coping skill from the database
    // HTTP DELTE @ http://localhost:8080/moonlit/copingskills/delete/16 (EX)
    @DeleteMapping(value="/delete/{copingSkillId}")
    public ResponseEntity<CopingSkill> deleteCopingSkill(@PathVariable Long copingSkillId) throws NoResourceFoundException {
        CopingSkill copingSkill = copingSkillRepository.findById(copingSkillId).orElse(null);
        if (copingSkill == null) {
            String path = "/moonlit/copingskills/delete/" + copingSkillId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path); // 404 not found
        } else if (copingSkill.isMoonlitDefault() == false) {
            userLibraryRepository.deleteById(copingSkillId);
            copingSkillRepository.deleteById(copingSkillId);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(HttpStatus.FORBIDDEN);
        }
    }
}
