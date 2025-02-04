
package com.jinjin.kpcspiserver.common.jwt.entity;

import java.util.Date;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
 


@Entity
@Table(name = "access")
@Getter
@Setter
@NoArgsConstructor
public class AccessEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; // ID


        @Column(name = "userid", nullable = false)
    private String userId;

    @Column(nullable = false, unique = true)
    private String userUuid; // 사용자 UUID

    private String username; // 사용자 이름

    @Column(nullable = false, length = 512)
    private String access; // Access Token

    private Date accessExpiration; // Access Token 만료 시간

    private String refresh; // Refresh Token

    private Date refreshExpiration; // Refresh Token 만료 시간
}


//  /**
//   * Access token 기록을 위한 엔티티 클래스
//   */
 
//  @Entity
//  @Table(name = "access")
//  @Getter
//  @Setter
//  @NoArgsConstructor
//  public class AccessEntity {
 
//      @Id
//      @GeneratedValue(strategy = GenerationType.IDENTITY)
//      private Long id; // ID
 
//      private String userid; // 사용자 ID
      
//      private String user_uuid; // 사용자 UUDID
 
//      private String username; // 사용자 이름
 
//      private String access; // Access Token
 
//      private Date access_expiration; // Access Token 만료 시간
 
//      private String refresh; // Refresh Token
 
//      private Date refresh_expiration; // Refresh Token 만료 시간
 
//  }
 