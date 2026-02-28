package Startup2.coursework.repository; 

  

import Startup2.coursework.model.Issue; 

import org.springframework.data.jpa.repository.JpaRepository; 

import java.util.List; 

  

public interface IssueRepository extends JpaRepository<Issue, Long> { 

    List<Issue> findByBusinessId(Long businessId); 

} 
