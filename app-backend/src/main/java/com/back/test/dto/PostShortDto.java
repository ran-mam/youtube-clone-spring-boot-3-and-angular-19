package com.back.test.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PostShortDto {
    private Long id;
    private LocalDateTime createdDate;
    private LocalDateTime lastModifiedDate;
    private String description;
    private String title;
    private String userName;
    private byte[] userImg;
    private byte[] imgUrl;
    private byte[] videoUrl;
    private int countLikes;
    private int countDislikes;
    private int countViews;
    private boolean selfLike;
    private boolean selfDislike;
    private boolean selfView;
}
