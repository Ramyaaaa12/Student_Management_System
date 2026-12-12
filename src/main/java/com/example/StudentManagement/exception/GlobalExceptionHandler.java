package com.example.StudentManagement.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice //Handles exceptions globally across controllers
public class GlobalExceptionHandler {
	
	@ExceptionHandler(StudentNotFoundException.class)
    public ResponseEntity<String> handleStudentNotFound(
            StudentNotFoundException ex) {

        return new ResponseEntity<>(
                ex.getMessage(),
                HttpStatus.NOT_FOUND
        );
    }

}

//@ExceptionHandler	Specifies which exception this method handles
//ResponseEntity	Controls the HTTP response
//HttpStatus.NOT_FOUND	Returns status code 404
