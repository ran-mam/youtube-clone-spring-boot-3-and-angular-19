package com.back.test.controllers;

import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.back.test.dto.HistoryDto;
import com.back.test.dto.res.ResponseApi;
import com.back.test.service.HistoryService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("api/history")
@RequiredArgsConstructor
public class HistoryController {

    private final HistoryService historyService;

    @GetMapping
    public ResponseEntity<Page<HistoryDto>>getAllPaginate(
        Authentication authentication,
        @RequestParam int page,
        @RequestParam int size
    ) {
        return ResponseEntity.ok(historyService.getAllPaginate(authentication, page, size));
    }

    @DeleteMapping("/{id}/delete")
    public ResponseEntity<ResponseApi>delete(@PathVariable Long id) {
        return ResponseEntity.ok(historyService.delete(id));
    }

    @DeleteMapping("/{id}/delete-al")
    public ResponseEntity<ResponseApi>deleteAll(@PathVariable Long id) {
        return ResponseEntity.ok(historyService.deleteAll());
    }
}
