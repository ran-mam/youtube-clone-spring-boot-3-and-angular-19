package com.back.test.dto;

import java.time.LocalDateTime;

import com.back.test.entities.enumerate.PostStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PostDto {
    private Long id;
    private LocalDateTime createdDate;
    private LocalDateTime lastModifiedDate;
    private String title;
    private String description;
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
    private PostStatus postStatus;
}
