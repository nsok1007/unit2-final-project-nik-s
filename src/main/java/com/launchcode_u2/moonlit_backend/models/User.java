package com.launchcode_u2.moonlit_backend.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long id;
    private String username;
    private String email;
    private String firstName;

    @OneToMany(cascade=CascadeType.ALL, mappedBy ="user", orphanRemoval = true) // do same thing with associated UserLibrary object; if UserLibrary object is removed from list, delete from DB
    @JsonBackReference
    private final List<UserLibrary> userLibraries = new ArrayList<>();

    public User() {}

    public User(Long id, String username, String email, String firstName) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.firstName = firstName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }
}
