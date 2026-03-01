package com.jinjin.oauth2client.dpop;

import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * DPoP 키스토어 설정
 */
@ConfigurationProperties(prefix = "dpop.keystore")
public class DpopKeyStoreProperties {

    private String location;
    private String storePassword;
    private String keyPassword;
    private String alias;

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getStorePassword() { return storePassword; }
    public void setStorePassword(String storePassword) { this.storePassword = storePassword; }

    public String getKeyPassword() { return keyPassword; }
    public void setKeyPassword(String keyPassword) { this.keyPassword = keyPassword; }

    public String getAlias() { return alias; }
    public void setAlias(String alias) { this.alias = alias; }
}
// jjkey jjkey 부분을 변경할 것.
/*

* p12 키스토어 생성 (private key 저장)
mkdir C:\keys


* 이미 존재하는 경우는 기존 rename
ren C:\keys\jinjin-dpop.p12 jinjindpop-old.p12

* keystore 생성
keytool -genkeypair `
  -alias dpop `
  -keyalg EC `
  -groupname secp256r1 `
  -sigalg SHA256withECDSA `
  -keystore C:\keys\jinjin-dpop.p12 `
  -storetype PKCS12 `
  -storepass jjkey01 `
  -keypass jjkey01 `
  -dname "CN=jinjin-dpop"

* 확인
  keytool -list -v -keystore C:\keys\jinjin-dpop.p12 -storetype PKCS12 -storepass jjkey01

*/