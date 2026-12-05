package com.launchcode_u2.moonlit_backend.models;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

@Entity
@Table(name="users_library")
public class UserLibrary {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonManagedReference
    @JoinColumn(name = "users_id") // foreign key in users_library
    private User user; // private int usersId

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cskills_id")
    private CopingSkill copingSkill; // private int cskillsId;

    public UserLibrary() {}

    public UserLibrary(User user, CopingSkill copingSkill) {
        this.user = user;
        this.copingSkill = copingSkill;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public CopingSkill getCopingSkill() {
        return copingSkill;
    }

    public void setCopingSkill(CopingSkill copingSkill) {
        this.copingSkill = copingSkill;
    }
}
