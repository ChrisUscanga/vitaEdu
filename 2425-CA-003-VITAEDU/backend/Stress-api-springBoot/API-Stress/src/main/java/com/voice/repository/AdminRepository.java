package com.voice.repository;

import com.voice.model.Admin;
import org.springframework.data.jpa.repository.JpaRepository;
 
public interface AdminRepository extends JpaRepository<Admin, Long> {
} 