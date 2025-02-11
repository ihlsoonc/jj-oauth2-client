/* MyBatisConfig 클래스: MyBatis 설정을 위한 Spring Configuration 클래스 */

/*
기능 및 용도:
1. MyBatis와 Spring 간의 통합 설정을 제공
2. MyBatis Mapper 인터페이스 및 매퍼 XML 파일과의 연동을 설정
3. SQL 실행 시 사용할 SqlSessionFactory와 SqlSessionTemplate Bean을 생성 및 관리

주요 구성 요소:
- @MapperScan("com.jinjin.kpcspiserver.xxxx.mapper"): xxxx에 업무id 
  - 지정된 경로에서 MyBatis Mapper 인터페이스를 스캔하고 자동으로 Bean으로 등록.

- sqlSessionFactory:
  - DataSource를 사용하여 MyBatis의 SqlSessionFactory를 생성.
  - 매퍼 XML 파일의 경로를 설정하여 SQL 매핑 파일과 연동.
  - (옵션) MyBatisLoggingInterceptor를 추가하여 SQL 및 파라미터 로깅 가능.
    디버깅용으로 logging하기 위해서 application.yml sqlLogging :"yse"로 한다.

- sqlSessionTemplate:
  - SqlSessionFactory를 사용하여 MyBatis와의 상호작용을 관리하는 SqlSessionTemplate 객체 생성.
  - 데이터베이스 트랜잭션 관리 및 MyBatis Mapper 호출을 간소화.
*/

package com.jinjin.kpcspiserver.config;

import com.jinjin.kpcspiserver.common.interceptor.MyBatisLoggingInterceptor;

import org.apache.ibatis.session.SqlSessionFactory;
import org.mybatis.spring.SqlSessionFactoryBean;
import org.mybatis.spring.annotation.MapperScan;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.mybatis.spring.SqlSessionTemplate;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;


import org.springframework.core.io.Resource;
import org.springframework.jdbc.datasource.DataSourceTransactionManager;
import org.springframework.transaction.annotation.EnableTransactionManagement;

import javax.sql.DataSource;

@Configuration
@MapperScan({
  "com.jinjin.kpcspiserver.common.jwt.mapper", 
  "com.jinjin.kpcspiserver.kpcdom.mapper", 
  "com.jinjin.kpcspiserver.kpcnrm.mapper", 
  "com.jinjin.kpcspiserver.kpcpdm.mapper",
  "com.jinjin.kpcspiserver.kpcmain.mapper",
})

public class MyBatisConfig {

  @Bean
  public SqlSessionFactory sqlSessionFactory(
          DataSource dataSource, 
          @Value("${sqlLogging}") String sqlLogging) throws Exception {
            
      SqlSessionFactoryBean sessionFactoryBean = new SqlSessionFactoryBean();
      sessionFactoryBean.setDataSource(dataSource);
     PathMatchingResourcePatternResolver resolver = new PathMatchingResourcePatternResolver();
     Resource[] resources = resolver.getResources("classpath:mapper/**/*.xml");
      //  sessionFactoryBean.setMapperLocations(joinResourceArray(resources1, resources2, ....)); //경로가 여러개일때 사용 
     sessionFactoryBean.setMapperLocations(resources);
      if ("yes".equalsIgnoreCase(sqlLogging) || "y".equalsIgnoreCase(sqlLogging)) {
          sessionFactoryBean.setPlugins(new MyBatisLoggingInterceptor()); // sql logging용
      }
      
      return sessionFactoryBean.getObject();
  }

    @Bean
    public SqlSessionTemplate sqlSessionTemplate(SqlSessionFactory sqlSessionFactory) {
        return new SqlSessionTemplate(sqlSessionFactory);
    }
        // mapper 리소스를 합치기 위한 메소드
        static Resource[] joinResourceArray(Resource[]... arrays) {
          int length = 0;
          for (Resource[] array : arrays) {
              length += array.length;
          }
  
          final Resource[] result = new Resource[length];
  
          int offset = 0;
          for (Resource[] array : arrays) {
              System.arraycopy(array, 0, result, offset, array.length);
              offset += array.length;
          }
  
          return result;
      }
}

 
