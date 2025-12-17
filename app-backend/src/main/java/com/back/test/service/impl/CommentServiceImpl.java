package com.back.test.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.back.test.dto.res.AnswerRes;
import com.back.test.dto.res.CommentRes;
import com.back.test.entities.Answer;
import com.back.test.entities.Comment;
import com.back.test.entities.Product;
import com.back.test.entities.User;
import com.back.test.exception.NotFoundException;
import com.back.test.mapper.AnswerMapper;
import com.back.test.mapper.CommentMapper;
import com.back.test.repository.AnswerRepo;
import com.back.test.repository.CommentRepo;
import com.back.test.repository.ProductRepository;
import com.back.test.repository.UserRepo;
import com.back.test.service.CommentService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class CommentServiceImpl implements CommentService {

	private final CommentRepo commentRepo;
	private final UserRepo userRepo;
	private final AnswerRepo answerRepo;
	private final ProductRepository productRepo;

	private final CommentMapper commentMapper;
	private final AnswerMapper answerMapper;

	@Override
	public void addComment(Authentication authentication, Long laptopId, Comment comment) {
		User user = getAuthEmail(authentication.getName());
		Product laptop = productRepo.findById(laptopId).orElse(null);

		comment.setUser(user);
		comment.setProduct(laptop);

		commentRepo.save(comment);
	}

	@Override
	public List<CommentRes> getAllComment(Authentication authentication, Long productId) {
		String currentUserEmail = authentication.getName();
		List<Comment> comments = commentRepo.findAllByProductId(productId);

		return comments
				.stream()
				.map(comment -> commentMapper.toRes(comment, currentUserEmail))
				.collect(Collectors.toList());
	}

	@Override
	public void deleteCommentById(Long id) {
		commentRepo.deleteById(id);
	}

	// --------------------------ANSWER-----------------------------
	@Override
	public List<AnswerRes> getAllAnswersByCommentId(Authentication authentication, Long commentId) {
		String currentUserEmail = authentication.getName();
		List<Answer> answers = answerRepo.findAllByCommentId(commentId);

		return answers
				.stream()
				.map(answer -> answerMapper.toRes(answer, currentUserEmail))
				.collect(Collectors.toList());
	}

	@Override
	public void addAnswerToComment(Authentication authentication, Long commentId, Answer answer) {
		User user = getAuthEmail(authentication.getName());
		Comment comment = getByIdComment(commentId);
		answer.setUser(user);
		answer.setComment(comment);

		answerRepo.save(answer);
	}

	@Override
	public void deleteAnswerById(Long id) {
		answerRepo.deleteById(id);
	}

	private User getAuthEmail(String email) {
		return userRepo.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
	}

	@Override
	public Comment getByIdComment(Long id) {
		return commentRepo.findById(id).orElseThrow(() -> new NotFoundException("Comment not found with id : " + id));
	}

	@Override
	public Answer getByIdAnswer(Long id) {
		return answerRepo.findById(id).orElseThrow(() -> new NotFoundException("Answer not found with id : " + id));
	}
}
