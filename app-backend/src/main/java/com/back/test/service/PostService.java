package com.back.test.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.back.test.dto.PostDto;
import com.back.test.dto.res.ResponseApi;
import com.back.test.entities.History;
import com.back.test.entities.Post;
import com.back.test.entities.User;
import com.back.test.exception.NotFoundException;
import com.back.test.repository.HistoryRepo;
import com.back.test.repository.PostRepo;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PostService {

	private final PostRepo postRepo;
	private final FileService fileService;
	private final HistoryRepo historyRepo;

	public Page<PostDto> getAllPaginate(Authentication authentication, int page, int size) {
		final String email = authentication.getName();
		Page<Post> posts = postRepo.findAll(PageRequest.of(page, size));
		
		return posts.map(post -> {
			PostDto dto = post.toDto(email);
			return dto;
		});
	}

	public Page<PostDto> getAllPostBySelf(Authentication authentication, int page, int size) {
		final User user = (User) authentication.getPrincipal();

		Page<Post> posts = postRepo.findAllByUser_id(user.getId(), PageRequest.of(page, size));

		return posts.map(post -> {
			PostDto dto = post.toDto(user.getEmail());
			return dto;
		});
	}

	public ResponseApi save(Authentication authentication, Post req, MultipartFile fileImg, MultipartFile fileVideo) {
		final User user = (User) authentication.getPrincipal();

		final String filePathImg = fileService.saveFile(fileImg, user.getId());
		if (!fileImg.isEmpty() && fileImg != null) {
			req.setImgUrl(filePathImg);
		}

		final String filePathVideo = fileService.saveFile(fileVideo, user.getId());
		if (!fileVideo.isEmpty() && fileVideo != null) {
			req.setVideoUrl(filePathVideo);
		}

		req.setUser(user);
		postRepo.save(req);

		return new ResponseApi("Post added");
	}

	public ResponseApi update(Authentication authentication, Long id, Post req, MultipartFile fileImg,
			MultipartFile fileVideo) {
		Post post = getById(id);
		final User user = (User) authentication.getPrincipal();

		final String filePathImg = fileService.saveFile(fileImg, user.getId());
		if (!fileImg.isEmpty()) {
			post.setImgUrl(filePathImg);
			postRepo.save(post);
		}

		final String filePathVideo = fileService.saveFile(fileVideo, user.getId());
		if (!fileVideo.isEmpty()) {
			post.setVideoUrl(filePathVideo);
			postRepo.save(post);
		}
		return new ResponseApi("Post added");
	}

	public ResponseApi delete(Long id) {
		postRepo.deleteById(id);
		return new ResponseApi("Post deleted");
	}

	public PostDto getByIdToDto(Long id, Authentication authentication) {
		final String email = authentication.getName();
		Post post = getById(id);

		History history = History.builder().post(post).build();
		historyRepo.save(history);

		return post.toDto(email);
	}

	public Post getById(Long id) {
		return postRepo.findById(id).orElseThrow(() -> new NotFoundException("Post not found with id :" + id));
	}
}
