

package com.jinjin.oauth2client.config;

import org.apache.ibatis.session.SqlSessionFactory;
import org.mybatis.spring.SqlSessionFactoryBean;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.mybatis.spring.SqlSessionTemplate;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;


import org.springframework.core.io.Resource;

import com.jinjin.oauth2client.loggingFilter.MyBatisLoggingInterceptor;

import javax.sql.DataSource;

@Configuration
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

 
