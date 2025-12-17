package com.back.test.repository;

import java.util.Date;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.back.test.entities.Post;

public interface PostRepo extends JpaRepository<Post, Long> {

	// Page<Post>findAllByIsSelfLike();

	Page<Post> findAllByUser_id(Long userId, Pageable pageable);

	@Query("""
			SELECT p FROM Post p
			INNER JOIN User u ON u.id = p.user.id
			WHERE p.description = :filter OR p.user.firstName = :filter OR p.user.lastName = :filter
			""")
	Page<Post> findSearchFilter(@Param("filter") String filter, Pageable pageable);

	@Query("""
			SELECT p FROM Post p
			WHERE date_format(p.createdDate, '%y') = :date
			""")
	Page<Post> findFilter(@Param("date") Date date, Pageable pageable);
	
	@Query("""
			SELECT p FROM Post p
			INNER JOIN User u ON u.id = p.user.id
			WHERE u.id != p.user.id
			""")
	Page<Post> findRadom(Pageable pageable);
}
