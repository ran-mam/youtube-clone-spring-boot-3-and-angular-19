package com.back.test.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import com.back.test.entities.History;

public interface HistoryRepo extends JpaRepository<History, Long>{
    
    Page<History>findAllByOrderByLastViewDateDesc(Pageable pageable);
}
