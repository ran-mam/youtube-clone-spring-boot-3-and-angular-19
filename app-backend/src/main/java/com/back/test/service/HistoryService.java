package com.back.test.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.back.test.dto.HistoryDto;
import com.back.test.dto.res.ResponseApi;
import com.back.test.entities.History;
import com.back.test.repository.HistoryRepo;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class HistoryService {
    
    private final HistoryRepo historyRepo;

    public Page<HistoryDto> getAllPaginate(Authentication authentication, int page, int size) {
        String email = authentication.getName();
        Page<History> histories = historyRepo.findAllByOrderByLastViewDateDesc(PageRequest.of(page, size));

        return histories.map(history -> {
            HistoryDto dto = history.toDto(email);

            return dto;
        });
    }

    public ResponseApi delete(Long id) {
        historyRepo.deleteById(id);
        return new ResponseApi("Hisotry delete");
    }

    public ResponseApi deleteAll() {
        historyRepo.deleteAll();
        return new ResponseApi("Hisotry deleted all");
    }
}
