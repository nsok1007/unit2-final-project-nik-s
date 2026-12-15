package com.launchcode_u2.moonlit_backend.controllers;

import com.launchcode_u2.moonlit_backend.models.User;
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
@RequestMapping("/moonlit/users")
@CrossOrigin(origins = {"http://localhost:5173", "${moonlit.allowed-origin:http://localhost:5173}"})
public class UserController {

    @Autowired
    UserRepository userRepository;

    // HTTP GET all users from database: http://localhost:8080/moonlit/users
    @GetMapping("")
    public ResponseEntity<?> getAllUsers() {
        List<User> allUsers = userRepository.findAll();
        return new ResponseEntity<>(allUsers, HttpStatus.OK);
    }

    // HTTP GET a specific user from the database via id: http://localhost:8080/moonlit/users/2 (EX)
    @GetMapping(value="/details/{userId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getUserById(@PathVariable Long userId) throws NoResourceFoundException {
        User user = userRepository.findById(userId).orElse(null);
        if (user == null) {
            String path = "/moonlit/users/details" + userId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(user, HttpStatus.OK);
        }
    }

}
