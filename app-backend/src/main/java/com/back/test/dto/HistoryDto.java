package com.back.test.dto;

import java.time.LocalDateTime;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class HistoryDto {
    private Long id;
    private LocalDateTime lastViewDate;
    private PostDto postDto;
    private PostShortDto postShortDto;
}
