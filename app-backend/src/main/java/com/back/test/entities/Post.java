package com.back.test.entities;

import java.time.LocalDateTime;
import java.util.List;

import com.back.test.dto.PostDto;
import com.back.test.entities.enumerate.PostStatus;
import com.back.test.util.FileUtils;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Post extends BaseAuditing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;

    @Lob
    private String description;
    private String videoUrl;
    private String imgUrl;
    private LocalDateTime lastViewDate;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status")
    private PostStatus postStatus;

    @ManyToOne
    private User user;

    @OneToMany(mappedBy = "post")
    private List<Views> views;

    @OneToMany(mappedBy = "post")
    private List<Likes> likes;

    @OneToMany(mappedBy = "post")
    private List<Dislikes> dislikes;

    public PostDto toDto(String authEmail) {
        return PostDto.builder()
                .id(id)
                .title(title)
                .description(description)
                .userName(user.getFirstName() + " " + user.getLastName())
                .userImg(FileUtils.readFileFromLocation(user.getImgProfile()))
                .countDislikes(dislikes != null ? dislikes.size() : null)
                .countLikes(likes != null ? likes.size() : null)
                .selfDislike(isSelfDislike(dislikes, authEmail))
                .selfLike(isSelfLike(likes, authEmail))
                .countViews(views != null ? views.size() : null)
                .videoUrl(FileUtils.readFileFromLocation(videoUrl))
                .imgUrl(FileUtils.readFileFromLocation(imgUrl))
                .postStatus(postStatus)
                .build();
    }

    private boolean isSelfLike(List<Likes> likes, String authEmail) {
        for (Likes like : likes) {
            if (authEmail.equals(like.getUser().getEmail()))
                return true;
        }
        return false;
    }

    private boolean isSelfDislike(List<Dislikes> dislikes, String authEmail) {
        for (Dislikes dislike : dislikes) {
            if (authEmail.equals(dislike.getUser().getEmail()))
                return true;
        }
        return false;
    }
}
