package com.back.test.repository;

import java.util.Date;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.back.test.entities.PostShort;

public interface PostShortRepo extends JpaRepository<PostShort, Long>{
    Page<PostShort> findAllByUser_id(Long userId, Pageable pageable);

	@Query("""
			SELECT p FROM PostShort p
			INNER JOIN User u ON u.id = p.user.id
			WHERE p.description = :filter OR p.user.firstName = :filter OR p.user.lastName = :filter
			""")
	Page<PostShort> findSearchFilter(@Param("filter") String filter, Pageable pageable);

	@Query("""
			SELECT p FROM PostShort p
			WHERE date_format(p.createdDate, '%y') = :date
			""")
	Page<PostShort> findFilter(@Param("date") Date date, Pageable pageable);
	
	@Query("""
			SELECT p FROM PostShort p
			INNER JOIN User u ON u.id = p.user.id
			WHERE u.id != p.user.id
			""")
	Page<PostShort> findRadom(Pageable pageable);
}
