package Startup2.coursework.repository; 

  

import Startup2.coursework.model.QuizQuestion; 

import org.springframework.data.jpa.repository.JpaRepository; 

import java.util.List; 

  

public interface QuizQuestionRepository extends JpaRepository<QuizQuestion, Long> { 

    List<QuizQuestion> findByResourceId(Long resourceId); 

} 
