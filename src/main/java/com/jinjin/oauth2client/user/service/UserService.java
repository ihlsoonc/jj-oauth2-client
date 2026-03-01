package com.jinjin.oauth2client.user.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.jinjin.oauth2client.user.entity.UserEntity;
import com.jinjin.oauth2client.user.repository.UserEntityRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

    private final UserEntityRepository repo;

    /**
     * 사용자 정보 업데이트 (Dirty Checking 방식)
     */
    @Transactional
    public void updateUser(String userid, String name) {

        UserEntity user = repo.findByUserid(userid);

        if (user == null) {
            throw new IllegalArgumentException("❌ 사용자 없음: " + userid);
        }

        // 🔥 여기 수정
        user.setUsername(name);

        log.info("✅ 사용자 업데이트 완료: userid={}, username={}", userid, name);
    }
        /**
         * 사용자 생성 또는 업데이트 (OAuth2 / OIDC 로그인용)
         */
    @Transactional
    public UserEntity saveOrUpdate(String userid, String name, String email) {

        UserEntity user = repo.findByUserid(userid);

        if (user == null) {
            user = new UserEntity();
            user.setUserid(userid);
            log.info("🆕 신규 사용자 생성: {}", userid);
        }

        // 🔥 전부 username으로 변경
        user.setUsername(name);
        user.setEmail(email);

        return repo.save(user);
    }
}