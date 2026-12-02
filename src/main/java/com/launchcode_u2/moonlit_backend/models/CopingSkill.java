package com.launchcode_u2.moonlit_backend.models;

import jakarta.persistence.*;

@Entity
@Table(name = "cskills")
public class CopingSkill {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String title;
    private String description;
    private boolean moonlit_default;

    public CopingSkill() {};

    public CopingSkill(String title, String description, boolean moonlit_default) {
        this.title = title;
        this.description = description;
        this.moonlit_default = moonlit_default;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isMoonlit_default() {
        return moonlit_default;
    }

    public void setMoonlit_default(boolean moonlit_default) {
        this.moonlit_default = moonlit_default;
    }

    @Override
    public String toString() {
        return title + "(" + description + ")";
    }
}
