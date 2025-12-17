package com.back.test.entities;

import java.util.List;

import com.back.test.dto.AccountSubscribeDto;
import com.back.test.util.FileUtils;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class AccountSubscribeDetail extends BaseAuditing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String pseudo;
    private String pseudoEmail;

    @OneToMany(mappedBy = "accountSubscribeDetail")
    private List<Subscribe> subscribes;

    @OneToOne(mappedBy = "accountSubscribeDetail")
    private User user;

    public AccountSubscribeDto toDto() {
        return AccountSubscribeDto.builder()
                .id(id)
                .countSubscribe(subscribes != null ? subscribes.size() : null)
                .userName(user.getUsername())
                .imgProfile(FileUtils.readFileFromLocation(user.getImgProfile()))
                .pseudoEmail(pseudoEmail)
                .pseudo(pseudo)
                .dateCreated(user.getCreatedDate())
                .build();
    }
}
