package com.launchcode_u2.moonlit_backend.controllers;

import com.launchcode_u2.moonlit_backend.models.UserLibrary;
import com.launchcode_u2.moonlit_backend.repositories.UserLibraryRepository;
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
public class UserLibraryController {

    @Autowired
    UserLibraryRepository userLibraryRepository;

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

    // HTTP POST request to save a new UserLibrary to the database
    // http://localhost:8080/moonlit/users/library/new
    @PostMapping(value ="/new", produces = MediaType.APPLICATION_JSON_VALUE)
    public String addNewUserLibrary(@RequestParam int cskillsId, int usersId) {
        UserLibrary newUserLibrary = new UserLibrary(cskillsId, usersId);
        userLibraryRepository.save(newUserLibrary);
        return "New User Library created: " + newUserLibrary; // final version of this stage needs DTO for validation
    }

    // HTTP DELETE request to delete an existing UserLibrary from the database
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
