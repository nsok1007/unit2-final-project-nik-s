package com.launchcode_u2.moonlit_backend.controllers;

import com.launchcode_u2.moonlit_backend.dtos.UserLibraryDTO;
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
@RequestMapping("/moonlit/users/library")
@CrossOrigin(origins = {"http://localhost:5173", "${moonlit.allowed-origin:http://localhost:5173}"})
public class UserLibraryController {

    @Autowired
    UserLibraryRepository userLibraryRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    CopingSkillRepository copingSkillRepository;

    // HTTP GET request to retrieve ALL UserLibraries from the DB
    // http://localhost:8080/moonlit/users/library
    @GetMapping("")
    public ResponseEntity<?> getAllUserLibraries() {
        List<UserLibrary> allUserLibraries = userLibraryRepository.findAll();
        return new ResponseEntity<>(allUserLibraries, HttpStatus.OK);
    }

    // HTTP GET a specific user from the database via id: http://localhost:8080/moonlit/users/library/2 (EX)
    @GetMapping(value="/{userLibraryId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getUserById(@PathVariable Long userLibraryId) throws NoResourceFoundException {
        UserLibrary userLibrary = userLibraryRepository.findById(userLibraryId).orElse(null);
        if (userLibrary == null) {
            String path = "/moonlit/users/details" + userLibraryId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(userLibrary, HttpStatus.OK);
        }
    }

    // HTTP POST request to save a default coping skill to a user's library (users_library) in the database
    // http://localhost:8080/moonlit/users/library/new
    @PostMapping(value ="/new", produces = MediaType.APPLICATION_JSON_VALUE) //double check if consumes=MediaType is required
    public ResponseEntity<?> addNewUserLibrary(@RequestBody UserLibraryDTO userLibraryData) {
        User user = userRepository.findById(userLibraryData.getUsersId()).orElse(null);
        CopingSkill copingSkill = copingSkillRepository.findById(userLibraryData.getCskillsId()).orElse(null);
        UserLibrary userLibrary = new UserLibrary(user, copingSkill);
        userLibraryRepository.save(userLibrary);
        return new ResponseEntity<>(userLibrary, HttpStatus.CREATED);
    }


    // HTTP DELETE request to delete an existing UserLibrary entry from UserProfile w/out deleting from DB
    // http://localhost:8080/moonlit/users/library/delete/2 (EX)
    @DeleteMapping(value="/delete/{userLibraryId}")
    public ResponseEntity<?> deleteCopingSkill(@PathVariable Long userLibraryId) throws NoResourceFoundException {
        UserLibrary userLibrary = userLibraryRepository.findById(userLibraryId).orElse(null);
        if (userLibrary == null) {
            String path = "/moonlit/users/library/delete/" + userLibraryId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path); // 404 not found
        } else {
            userLibraryRepository.deleteById(userLibraryId);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
