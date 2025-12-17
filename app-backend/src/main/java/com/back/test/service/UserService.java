package com.back.test.service;

import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.back.test.dto.req.ChangePasswordReq;
import com.back.test.dto.res.ResponseApi;
import com.back.test.entities.User;
import com.back.test.exception.ConfirmPasswordExcpetion;
import com.back.test.exception.NotFoundException;
import com.back.test.repository.UserRepo;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepo userRepo;
    private final FileService fileService;
    private final PasswordEncoder passwordEncoder;

    public User getById(Long id) {
        return userRepo.findById(id).orElseThrow(() -> new NotFoundException("User not found with id : " + id));
    }

    public User getSelf(Authentication auth) {
        return (User) auth.getPrincipal();
    }

    public User getByEmail(String email) {
        return userRepo.findByEmail(email)
                .orElseThrow(() -> new NotFoundException("User not found with email : " + email));
    }

    public ResponseApi update(Long id, User req, MultipartFile fileImg) {
        User user = getById(id);
        user.setFirstName(req.getFirstName());
        user.setLastName(req.getLastName());

        final String filePathImg = fileService.saveFile(fileImg, id);

        if (!fileImg.isEmpty())
            user.setImgProfile(filePathImg);

        user.setPhone(req.getPhone());

        return new ResponseApi("User updated");
    }

    public ResponseApi changePassword(Long id, ChangePasswordReq req) {
        if (!req.newPassword().equals(req.confirmPassword()))
            throw new ConfirmPasswordExcpetion("Password do not match");

        User user = getById(id);
        if (!passwordEncoder.matches(req.oldPassword(), user.getPassword()))
            throw new ConfirmPasswordExcpetion("Old password do not match");

        user.setPassword(passwordEncoder.encode(req.newPassword()));
        userRepo.save(user);
        return new ResponseApi("Password changed");
    }
}
