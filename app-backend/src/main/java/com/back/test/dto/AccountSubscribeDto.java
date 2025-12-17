package com.back.test.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AccountSubscribeDto {
    private Long id;
    private String pseudo;
    private String pseudoEmail;
    private byte[] imgProfile;
    private LocalDateTime dateCreated;
    private String userName;
    private int countSubscribe;
}
