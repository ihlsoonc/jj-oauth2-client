package com.jinjin.oauth2client;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@ConfigurationPropertiesScan
@SpringBootApplication
public class Oauth2ClientApplication {
	

	private static final Logger logger = LoggerFactory.getLogger(Oauth2ClientApplication.class);
	public static void main(String[] args) {
		SpringApplication.run(Oauth2ClientApplication.class, args);
		logger.info("\n\n---------------------------- JJ Oauth2 Client started ----------------------------\n");
	}

}