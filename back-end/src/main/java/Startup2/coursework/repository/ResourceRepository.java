package Startup2.coursework.repository; 

  

import Startup2.coursework.model.Resource; 

import org.springframework.data.jpa.repository.JpaRepository; 

import java.util.List; 

  

public interface ResourceRepository extends JpaRepository<Resource, Long> { 

    List<Resource> findByBusinessId(Long businessId); 

} 
