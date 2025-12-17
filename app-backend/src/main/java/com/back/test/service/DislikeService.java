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
public class DislikeService {

    private final DislikeRepo dislikeRepo;
    private final LikeRepo likeRepo;
    private final CommentService commentService;
    private final PostService postService;
    private final PostShortService postShortService;

    public Dislikes getById(String id) {
        return dislikeRepo.findById(id).orElseThrow(() -> new NotFoundException("dislike not found with id :" + id));
    }

    public void dislikeComment(Authentication authentication, Long commentId) {
        User user = (User) authentication.getPrincipal();
        Dislikes _dislike = dislikeRepo.findByUserIdAndCommentId(user.getId(), commentId);
        Likes _like = likeRepo.findByUserIdAndCommentId(user.getId(), commentId);
        if (_dislike == null) {
            Comment comment = commentService.getByIdComment(commentId);
            Dislikes dislike = new Dislikes();
            dislike.setUser(user);
            dislike.setComment(comment);
            
            if (_like == null)
                dislikeRepo.save(dislike);
            else {
                likeRepo.deleteById(_like.getId());
                dislikeRepo.save(dislike);
            }
        } else
            dislikeRepo.deleteById(_dislike.getId());
    }

    public void dislikeAnswer(Authentication authentication, Long answerId) {
        User user = (User) authentication.getPrincipal();
        Dislikes _dislike = dislikeRepo.findByUserIdAndAnswerId(user.getId(), answerId);
        Likes _like = likeRepo.findByUserIdAndAnswerId(user.getId(), answerId);
        if (_dislike == null) {
            Answer answer = commentService.getByIdAnswer(answerId);
            Dislikes dislike = new Dislikes();
            dislike.setUser(user);
            dislike.setAnswer(answer);
            if (_like == null)
                dislikeRepo.save(dislike);
            else {
                likeRepo.deleteById(_like.getId());
                dislikeRepo.save(dislike);
            }
        } else
            dislikeRepo.deleteById(_dislike.getId());
    }

     public void dislikePost(Authentication authentication, Long postId) {
        User user = (User) authentication.getPrincipal();
        Dislikes _dislike = dislikeRepo.findByUserIdAndPostId(user.getId(), postId);
        Likes _like = likeRepo.findByUserIdAndPostId(user.getId(), postId);
        if (_dislike == null) {
            Post post = postService.getById(postId);
            Dislikes dislike = new Dislikes();
            dislike.setUser(user);
            dislike.setPost(post);
            if (_like == null)
                dislikeRepo.save(dislike);
            else {
                likeRepo.deleteById(_like.getId());
                dislikeRepo.save(dislike);
            }
        } else
            dislikeRepo.deleteById(_dislike.getId());
    }
}
