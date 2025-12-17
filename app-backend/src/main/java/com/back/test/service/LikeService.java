package com.back.test.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.back.test.entities.Answer;
import com.back.test.entities.Comment;
import com.back.test.entities.Dislikes;
import com.back.test.entities.Likes;
import com.back.test.entities.Post;
import com.back.test.entities.User;
import com.back.test.exception.NotFoundException;
import com.back.test.repository.DislikeRepo;
import com.back.test.repository.LikeRepo;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class LikeService {

    private final LikeRepo likeRepo;
    private final DislikeRepo dislikeRepo;
    private final CommentService commentService;
    private final PostService postService;
    private final PostShortService postShortService;

    public Likes getById(String id) {
        return likeRepo.findById(id).orElseThrow(() -> new NotFoundException("Likes not found with id : " + id));
    }

    public void likeComment(Authentication authentication, Long commentId) {
        User user = (User) authentication.getPrincipal();
        Likes _like = likeRepo.findByUserIdAndCommentId(user.getId(), commentId);
        Dislikes _dislike = dislikeRepo.findByUserIdAndCommentId(user.getId(), commentId);
        if (_like == null) {
            Comment comment = commentService.getByIdComment(commentId);
            Likes like = new Likes();
            like.setUser(user);
            like.setComment(comment);

            if (_dislike == null)
                likeRepo.save(like);
            else {
                dislikeRepo.deleteById(_dislike.getId());
                likeRepo.save(like);
            }
        } else
            likeRepo.deleteById(_like.getId());
    }

    public void likeAnswer(Authentication authentication, Long answerId) {
        User user = (User) authentication.getPrincipal();

        Likes _like = likeRepo.findByUserIdAndAnswerId(user.getId(), answerId);
        Dislikes _dislike = dislikeRepo.findByUserIdAndAnswerId(user.getId(), answerId);
        if (_like == null) {
            Answer answer = commentService.getByIdAnswer(answerId);
            Likes like = new Likes();
            like.setUser(user);
            like.setAnswer(answer);

            if (_dislike == null)
                likeRepo.save(like);
            else {
                dislikeRepo.deleteById(_dislike.getId());
                likeRepo.save(like);
            }
        } else
            likeRepo.deleteById(_like.getId());
    }

    public void likePost(Authentication authentication, Long postId) {
        User user = (User) authentication.getPrincipal();

        Likes _like = likeRepo.findByUserIdAndAnswerId(user.getId(), postId);
        Dislikes _dislike = dislikeRepo.findByUserIdAndPostId(user.getId(), postId);
        if (_like == null) {
            Post post = postService.getById(postId);
            Likes like = new Likes();
            like.setUser(user);
            like.setPost(post);

            if (_dislike == null)
                likeRepo.save(like);
            else {
                dislikeRepo.deleteById(_dislike.getId());
                likeRepo.save(like);
            }
        } else
            likeRepo.deleteById(_like.getId());
    }
}
