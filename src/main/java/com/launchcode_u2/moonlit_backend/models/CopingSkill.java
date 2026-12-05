package com.launchcode_u2.moonlit_backend.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Entity
@Table(name = "cskills")
public class CopingSkill {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Lob
    private String description;

    @OneToMany(cascade=CascadeType.ALL, mappedBy="copingSkill", orphanRemoval = true)
    @JsonBackReference
    private final List<UserLibrary> userLibraries = new ArrayList<>(); // represents relationship via List where ArrayList is an implementation of the List

    @Column(columnDefinition = "boolean default false") // sets false automatically if the value is not provided
    private boolean moonlitDefault;

    public CopingSkill() {};

    public CopingSkill(String title, String description, boolean moonlitDefault) {
        this.title = title;
        this.description = description;
        this.moonlitDefault = moonlitDefault;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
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

    public boolean isMoonlitDefault() {
        return moonlitDefault;
    }

    public void setMoonlitDefault(boolean moonlitDefault) {
        this.moonlitDefault = moonlitDefault;
    }

    @Override
    public String toString() {
        return title + "(" + description + ")";
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o==null || getClass() != o.getClass())
            return false;
        CopingSkill copingSkill = (CopingSkill) o;
        return id == copingSkill.id;
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
