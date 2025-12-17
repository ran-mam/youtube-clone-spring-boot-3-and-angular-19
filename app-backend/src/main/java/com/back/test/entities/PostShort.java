package com.back.test.entities;

import java.time.LocalDateTime;
import java.util.List;

import com.back.test.dto.PostShortDto;
import com.back.test.entities.enumerate.PostStatus;
import com.back.test.util.FileUtils;
import com.fasterxml.jackson.annotation.JsonIgnore;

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

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Entity
public class PostShort extends BaseAuditing {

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

    @OneToMany(mappedBy = "postShort")
    private List<Views> views;

    @OneToMany(mappedBy = "postShort")
    private List<Likes> likes;

    @OneToMany(mappedBy = "postShort")
    private List<Dislikes> dislikes;

    @JsonIgnore
    public PostShortDto toDto(String authEmail) {
        return PostShortDto.builder()
                .id(id)
                .title(title)
                .description(description)
                .userName(user.getFirstName() + " " + user.getLastName())
                .userImg(FileUtils.readFileFromLocation(user.getImgProfile()))
                .countViews(!views.isEmpty() ? views.size() : null)
                .countLikes(!likes.isEmpty() ? likes.size() : null)
                .countDislikes(!dislikes.isEmpty() ? dislikes.size() : null)
                .videoUrl(FileUtils.readFileFromLocation(videoUrl))
                .imgUrl(FileUtils.readFileFromLocation(imgUrl))
                .createdDate(getCreatedDate())
                .lastModifiedDate(getLastModifiedDate())
                .selfLike(isSelfLike(!likes.isEmpty() ? likes : null, authEmail))
                .selfDislike(isSelfDislike(!dislikes.isEmpty() ? dislikes : null, authEmail))
                .selfView(isSelfView(!views.isEmpty() ? views : null, authEmail))
                .build();
    }

    @JsonIgnore
    private boolean isSelfLike(List<Likes> likes, String authEmail) {
        for (Likes like : likes) {
            if (authEmail.equals(like.getUser().getEmail()))
                return true;
        }
        return false;
    }

    @JsonIgnore
    private boolean isSelfDislike(List<Dislikes> dislikes, String authEmail) {
        for (Dislikes dislike : dislikes) {
            if (authEmail.equals(dislike.getUser().getEmail()))
                return true;
        }
        return false;
    }

    @JsonIgnore
    private boolean isSelfView(List<Views> views, String authEmail) {
        for (Views view : views) {
            if (authEmail.equals(view.getUser().getEmail()))
                return true;
        }
        return false;
    }
}
