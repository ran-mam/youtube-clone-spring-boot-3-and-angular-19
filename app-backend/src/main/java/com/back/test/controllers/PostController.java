package com.back.test.controllers;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.back.test.dto.PostDto;
import com.back.test.dto.res.ResponseApi;
import com.back.test.entities.Post;
import com.back.test.service.PostService;
import com.back.test.service.ViewService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("api/post")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;
    private final ViewService viewService;

    @GetMapping
    public ResponseEntity<Page<PostDto>> getAllPaginate(
            Authentication authentication,
            @RequestParam int page,
            @RequestParam int size) {
        return ResponseEntity.ok(postService.getAllPaginate(authentication, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PostDto> getById(Authentication authentication, @PathVariable Long id) {
        return ResponseEntity.ok(postService.getByIdToDto(id, authentication));
    }

    @GetMapping("/self")
    public ResponseEntity<Page<PostDto>> getAllByUserId(Authentication authentication,
            @RequestParam int page,
            @RequestParam int size) {
        return ResponseEntity.ok(postService.getAllPostBySelf(authentication, page, size));
    }

    @PostMapping("/add")
    public ResponseEntity<ResponseApi> add(
            Authentication authentication,
            @RequestPart("post") Post req,
            @RequestPart(value = "fileImg", required = false) MultipartFile fileImg,
            @RequestPart("fileVideo") MultipartFile fileVideo) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(postService.save(authentication, req, fileImg, fileVideo));
    }

    @PostMapping("{id}/add-view")
    @ResponseStatus(HttpStatus.CREATED)
    public void addViewToPost(
            Authentication authentication,
            @PathVariable("id") Long id) {
                viewService.addViewPost(authentication, id);
    }

    @PutMapping("/{id}/update")
    public ResponseEntity<ResponseApi> update(
            Authentication authentication,
            @PathVariable Long id,
            @ModelAttribute Post req,
            @RequestParam("fileImg") MultipartFile fileImg,
            @RequestParam("fileVideo") MultipartFile fileVideo) {
        return ResponseEntity.ok(postService.update(authentication, id, req, fileImg, fileVideo));
    }

    @DeleteMapping("/{id}/delete")
    public ResponseEntity<ResponseApi> delete(@PathVariable Long id) {
        return ResponseEntity.ok(postService.delete(id));
    }
}
