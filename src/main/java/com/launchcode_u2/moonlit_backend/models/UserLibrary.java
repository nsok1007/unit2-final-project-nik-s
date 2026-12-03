package com.launchcode_u2.moonlit_backend.models;

import jakarta.persistence.*;

@Entity
@Table(name="users_library")
public class UserLibrary {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int usersId;
    private int cskillsId;

    public UserLibrary() {}

    public UserLibrary(int cskillsId, int usersId) {
        this.cskillsId = cskillsId;
        this.usersId = usersId;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public int getUsersId() {
        return usersId;
    }

    public void setUsersId(int usersId) {
        this.usersId = usersId;
    }

    public int getCskillsId() {
        return cskillsId;
    }

    public void setCskillsId(int cskillsId) {
        this.cskillsId = cskillsId;
    }
}
