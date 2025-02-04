package com.jinjin.kpcspiserver.common.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jinjin.kpcspiserver.common.user.entity.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Integer> {
    Boolean existsByusername(String username);
    
    UserEntity findByusername(String username);
    
    UserEntity findBytelno(String telno);

    UserEntity findByuserid(String userid);

    Boolean existsBytelno(String telno);

    Boolean existsByemail(String email);
}

