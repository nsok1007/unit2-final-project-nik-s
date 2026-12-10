package com.launchcode_u2.moonlit_backend.repositories;

import com.launchcode_u2.moonlit_backend.models.UserLibrary;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserLibraryRepository extends JpaRepository <UserLibrary, Long> {
}
