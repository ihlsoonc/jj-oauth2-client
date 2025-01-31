package com.jinjin.kpcspiserver;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class KpcSpiServerApplication {
	

	private static final Logger logger = LoggerFactory.getLogger(KpcSpiServerApplication.class);
	public static void main(String[] args) {
		SpringApplication.run(KpcSpiServerApplication.class, args);
		logger.info("\n\n---------------------------- KPC SPI Server started ----------------------------\n");
	}

}