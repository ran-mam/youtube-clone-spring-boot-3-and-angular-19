package com.back.test.service;

import org.springframework.stereotype.Service;

import com.back.test.repository.PostShortRepo;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PostShortService {
    private final PostShortRepo postShortRepo;
}
