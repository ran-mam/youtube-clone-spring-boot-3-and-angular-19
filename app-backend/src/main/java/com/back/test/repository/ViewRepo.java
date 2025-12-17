package com.back.test.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.back.test.entities.Views;

public interface ViewRepo extends JpaRepository<Views, String> {

    Views findByUserIdAndPostId(Long id, Long postId);
    
}
