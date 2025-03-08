package com.jinjin.kpcspiserver.common.jwt.service;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.jinjin.kpcspiserver.common.jwt.dto.UserDto;

import lombok.AllArgsConstructor;

public class CustomUserDetails implements UserDetails {

    private final String username;
    private final String role;

    // 기존 엔티티 대신 DTO로 받는 생성자 추가
    public CustomUserDetails(UserDto userDto) {
        this.username = userDto.getUsername();
        this.role = userDto.getRole();
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(role));
    }

    @Override
    public String getPassword() {
        return null; // 필요에 따라 추가
    }

    @Override
    public String getUsername() {
        return username;
    }

    // 나머지 메서드 구현
}




// @AllArgsConstructor
// public class CustomUserDetails implements UserDetails {

//     private  final UserEntity userEntity;
    
//     @Override
//     public Collection<? extends GrantedAuthority> getAuthorities() {
//         Collection<GrantedAuthority> collectionsOfAutority = new ArrayList<>();

//         collectionsOfAutority.add(new GrantedAuthority() {
            
//             @Override
//             public String getAuthority(){
//                 return userEntity.getRole();
//             }

//         });
//         return collectionsOfAutority;

//     }

//     @Override
//     public String getPassword() {
//         return userEntity.getPassword();
//     }

//     @Override
//     public String getUsername() {
//         return userEntity.getUsername();
//     }

//     @Override
//     public boolean isAccountNonExpired() {
//         return true;
//     }

//     @Override
//     public boolean isAccountNonLocked() {
//         return true;
//     }

//     @Override
//     public boolean isCredentialsNonExpired() {
//         return true;
//     }

//     @Override
//     public boolean isEnabled() {
//         return true;
//     }

//     // 사용자 정의 메서드
//     public String getTelno() {
//         return userEntity.getTelno(); // 전화번호 반환
//     }

//     public String getId() {
//       return userEntity.getId(); // 전화번호 반환
//   }

//   public String getUserid() {
//     return userEntity.getUserid(); // 전화번호 반환
// }

//     public String getEmail() {
//         return userEntity.getEmail(); // 이메일 반환
//     }
    
// }
