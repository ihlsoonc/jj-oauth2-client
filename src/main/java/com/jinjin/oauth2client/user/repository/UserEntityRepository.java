package com.jinjin.oauth2client.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jinjin.oauth2client.user.entity.UserEntity;



public interface UserEntityRepository extends JpaRepository<UserEntity, Long> {
    UserEntity findByUserid(String userid);
}