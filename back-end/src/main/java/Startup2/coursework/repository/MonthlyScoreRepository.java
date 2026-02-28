package Startup2.coursework.repository; 

  

import Startup2.coursework.model.MonthlyScore; 

import org.springframework.data.jpa.repository.JpaRepository; 

import org.springframework.data.jpa.repository.Query; 

import org.springframework.data.repository.query.Param; 

  

import java.time.LocalDate; 

import java.util.List; 

import java.util.Optional; 

  

public interface MonthlyScoreRepository extends JpaRepository<MonthlyScore, Long> { 

    List<MonthlyScore> findByBusinessIdOrderByMonthAsc(Long businessId); 

  

    Optional<MonthlyScore> findByBusinessIdAndMonth(Long businessId, LocalDate month); 

  

    @Query("SELECT ms FROM MonthlyScore ms WHERE ms.business.id = :businessId ORDER BY ms.month DESC") 

    List<MonthlyScore> findTop6ByBusinessIdOrderByMonthDesc(@Param("businessId") Long businessId); 

} 
