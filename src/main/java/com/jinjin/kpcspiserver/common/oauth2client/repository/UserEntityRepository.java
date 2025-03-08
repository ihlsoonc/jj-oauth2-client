package com.jinjin.kpcspiserver.common.oauth2client.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jinjin.kpcspiserver.common.oauth2client.entity.Oauth2UserEntity;



public interface UserEntityRepository extends JpaRepository<Oauth2UserEntity, Integer> {
   
    Oauth2UserEntity findByUserid(String userid);

}
