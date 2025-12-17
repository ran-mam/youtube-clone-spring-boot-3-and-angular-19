package com.back.test.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.back.test.entities.Post;
import com.back.test.entities.User;
import com.back.test.entities.Views;
import com.back.test.repository.ViewRepo;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ViewService {

    private final ViewRepo viewRepo;
    private final PostService postService;

    public void addViewPost(Authentication authentication, Long postId) {
        User user = (User) authentication.getPrincipal();
        Views _view = viewRepo.findByUserIdAndPostId(user.getId(), postId);
        if (_view == null) {
            Post post = postService.getById(postId);
            Views views = new Views();
            views.setUser(user);
            views.setPost(post);
        }
    }
}