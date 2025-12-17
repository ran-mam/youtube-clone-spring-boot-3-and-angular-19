package com.back.test.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.back.test.dto.res.ResponseApi;
import com.back.test.repository.SubscribeRepo;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SubscribeService {

    private final SubscribeRepo subscribeRepo;

    private ResponseApi addSubscribe(Authentication authentication, Long id) {

        return new ResponseApi("Subscribed");
    }
}
