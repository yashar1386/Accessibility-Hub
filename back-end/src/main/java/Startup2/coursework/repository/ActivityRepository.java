package Startup2.coursework.repository; 

  

import Startup2.coursework.model.Activity; 

import org.springframework.data.jpa.repository.JpaRepository; 

import java.util.List; 

  

public interface ActivityRepository extends JpaRepository<Activity, Long> { 

    List<Activity> findTop20ByBusinessIdOrderByTimestampDesc(Long businessId); 

} 
