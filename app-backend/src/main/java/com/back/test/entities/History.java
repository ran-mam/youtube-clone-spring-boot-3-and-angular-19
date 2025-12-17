package com.back.test.entities;

import java.time.LocalDateTime;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import com.back.test.dto.HistoryDto;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonInclude.Include;

import jakarta.persistence.Entity;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import lombok.Builder;
import lombok.Data;

@Entity
@Data
@Builder
@EntityListeners(AuditingEntityListener.class)
public class History {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Post post;

    @ManyToOne
    private PostShort postShort;

    @CreatedDate
    private LocalDateTime lastViewDate;

    @JsonIgnore
    @JsonInclude(value = Include.NON_NULL)
    public HistoryDto toDto(String email) {
        return HistoryDto.builder()
                .lastViewDate(lastViewDate)
                .postDto(post.toDto(email))
                .postShortDto(postShort.toDto(email))
                .build();
    }
}
