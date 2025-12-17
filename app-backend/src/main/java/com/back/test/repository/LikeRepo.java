package com.back.test.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.back.test.entities.Likes;

public interface LikeRepo extends JpaRepository<Likes, String> {

	Likes findByUserId(Long userId);

	Likes findByUserIdAndCommentId(Long userId, Long commentId);

	Likes findByUserIdAndAnswerId(Long userId, Long answerId);

    Likes findByUserIdAndPostId(Long id, Long postId);
}
