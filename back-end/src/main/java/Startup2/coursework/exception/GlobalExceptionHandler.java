package Startup2.coursework.exception; 

  

import Startup2.coursework.dto.ErrorResponse; 

import org.springframework.http.HttpStatus; 

import org.springframework.http.ResponseEntity; 

import org.springframework.security.access.AccessDeniedException; 

import org.springframework.validation.FieldError; 

import org.springframework.web.bind.MethodArgumentNotValidException; 

import org.springframework.web.bind.annotation.ControllerAdvice; 

import org.springframework.web.bind.annotation.ExceptionHandler; 

  

import java.util.HashMap; 

import java.util.Map; 

  

@ControllerAdvice 

public class GlobalExceptionHandler { 

  

    @ExceptionHandler(MethodArgumentNotValidException.class) 

    public ResponseEntity<ErrorResponse> handleValidationExceptions(MethodArgumentNotValidException ex) { 

        Map<String, String> errors = new HashMap<>(); 

        ex.getBindingResult().getAllErrors().forEach((error) -> { 

            String fieldName = ((FieldError) error).getField(); 

            String errorMessage = error.getDefaultMessage(); 

            errors.put(fieldName, errorMessage); 

        }); 

        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.BAD_REQUEST.value(), "Validation failed", errors); 

        return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST); 

    } 

  

    @ExceptionHandler(ResourceNotFoundException.class) 

    public ResponseEntity<ErrorResponse> handleResourceNotFound(ResourceNotFoundException ex) { 

        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.NOT_FOUND.value(), ex.getMessage(), null); 

        return new ResponseEntity<>(errorResponse, HttpStatus.NOT_FOUND); 

    } 

  

    @ExceptionHandler(UnauthorisedException.class) 

    public ResponseEntity<ErrorResponse> handleUnauthorized(UnauthorisedException ex) { 

        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.FORBIDDEN.value(), ex.getMessage(), null); 

        return new ResponseEntity<>(errorResponse, HttpStatus.FORBIDDEN); 

    } 

  

    @ExceptionHandler(BadRequestException.class) 

    public ResponseEntity<ErrorResponse> handleBadRequest(BadRequestException ex) { 

        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.BAD_REQUEST.value(), ex.getMessage(), null); 

        return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST); 

    } 

  

    @ExceptionHandler(AccessDeniedException.class) 

    public ResponseEntity<ErrorResponse> handleAccessDenied(AccessDeniedException ex) { 

        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.FORBIDDEN.value(), "Access denied", null); 

        return new ResponseEntity<>(errorResponse, HttpStatus.FORBIDDEN); 

    } 

  

    @ExceptionHandler(Exception.class) 

    public ResponseEntity<ErrorResponse> handleGeneric(Exception ex) { 

        ex.printStackTrace(); 

        ErrorResponse errorResponse = new ErrorResponse(HttpStatus.INTERNAL_SERVER_ERROR.value(), "An unexpected error occurred", null); 

        return new ResponseEntity<>(errorResponse, HttpStatus.INTERNAL_SERVER_ERROR); 

    } 

} 
