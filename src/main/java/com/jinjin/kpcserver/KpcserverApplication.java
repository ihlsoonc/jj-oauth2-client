package com.jinjin.kpcserver;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class KpcserverApplication {
	

	private static final Logger logger = LoggerFactory.getLogger(KpcserverApplication.class);
	public static void main(String[] args) {
		SpringApplication.run(KpcserverApplication.class, args);
		logger.info("\n\n---------------------------- KPC Server started ----------------------------\n");
	}

}