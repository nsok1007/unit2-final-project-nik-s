package com.launchcode_u2.moonlit_backend.repositories;

import com.launchcode_u2.moonlit_backend.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository <User, Integer> {
}
