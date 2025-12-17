package com.back.test.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.back.test.entities.Subscribe;

public interface SubscribeRepo extends JpaRepository<Subscribe , Long>{
    
}
