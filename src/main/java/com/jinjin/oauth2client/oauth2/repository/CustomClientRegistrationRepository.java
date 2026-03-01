package com.jinjin.oauth2client.oauth2.repository;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.oauth2.client.registration.ClientRegistration;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.oauth2.client.registration.InMemoryClientRegistrationRepository;

import com.jinjin.oauth2client.oauth2.registration.SocialClientRegistration;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@AllArgsConstructor
@Configuration
@Slf4j


// OAuth2 인증 연동을 위한 각 provider(자체 서비스 jinjin, 구글, 네이버 등)의 클라이언트 정보를 관리리
// Spring Security의 ClientRegistrationRepository를 구성하고, 메모리에 저장합니다.
public class CustomClientRegistrationRepository {

    // SocialClientRegistration을 주입받음
    private final SocialClientRegistration socialClientRegistration;

    @Bean
    public ClientRegistrationRepository clientRegistrationRepository() {
        // 각 소셜 로그인 클라이언트 등록 정보 가져오기
        ClientRegistration jinjin = socialClientRegistration.jinjinClientRegistration();
        ClientRegistration naver = socialClientRegistration.naverClientRegistration();
        ClientRegistration google = socialClientRegistration.googleClientRegistration();

        // InMemory 저장소에 등록 정보 저장
        InMemoryClientRegistrationRepository repository = new InMemoryClientRegistrationRepository(
            jinjin, naver, google
        );

        // 등록된 클라이언트 정보 로그 출력
        log.info("✅ 등록된 ClientRegistration 목록 = [{}]", 
            String.join(", ",
                jinjin.getRegistrationId(),
                naver.getRegistrationId(),
                google.getRegistrationId()
            )
        );
        return repository;
    }
}
