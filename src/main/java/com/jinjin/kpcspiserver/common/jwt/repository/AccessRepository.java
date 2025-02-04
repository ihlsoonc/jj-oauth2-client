// package com.jinjin.kpcspiserver.common.jwt.repository;

// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.transaction.annotation.Transactional;

// import com.jinjin.kpcspiserver.common.jwt.entity.AccessEntity;

// public interface AccessRepository extends JpaRepository<AccessEntity, Long> {
//     Boolean existsByUser_uuid(String user_uuid);

//     @Transactional
//     void deleteByUser_uuid(String user_uuid);

//     void deleteByUserid(String userid);

//     AccessEntity findByUser_uuid(String user_uuid); 
// }



package com.jinjin.kpcspiserver.common.jwt.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jinjin.kpcspiserver.common.jwt.entity.AccessEntity;

import java.util.Optional;

public interface AccessRepository extends JpaRepository<AccessEntity, Long> {
    Boolean existsByUserUuid(String userUuid);

    void deleteByUserUuid(String userUuid);

    void deleteByUserId(String userId);

    AccessEntity findByUserUuid(String userUuid);
}
