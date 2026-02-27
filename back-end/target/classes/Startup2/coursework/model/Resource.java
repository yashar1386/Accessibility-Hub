package Startup2.coursework.model;  

   

import lombok.Data;  

import lombok.NoArgsConstructor;  

import org.hibernate.annotations.CreationTimestamp;  

import org.hibernate.annotations.UpdateTimestamp;  

   

import javax.persistence.*;  

import java.time.LocalDateTime;  

import java.util.List;  

   

@Entity  

@Table(name = "resources")  

@Data  

@NoArgsConstructor  

public class Resource {  

    @Id  

    @GeneratedValue(strategy = GenerationType.IDENTITY)  

    private Long id;  

   

    @ManyToOne(fetch = FetchType.LAZY)  

    @JoinColumn(name = "business_id", nullable = false)  

    private User business;  

   

    @Column(nullable = false)  

    private String title;  

   

    @Enumerated(EnumType.STRING)  

    @Column(nullable = false)  

    private ResourceType type;  

   

    @Enumerated(EnumType.STRING)  

    @Column(nullable = false)  

    private IssueCategory issueCategory;  

   

    @Enumerated(EnumType.STRING)  

    @Column(nullable = false)  

    private BusinessType businessType;  

   

    @Column(columnDefinition = "TEXT")  

    private String description;  

   

    @Column(columnDefinition = "TEXT")  

    private String longContent;  

   

    private String contentLink;  

   

    @OneToMany(mappedBy = "resource", cascade = CascadeType.ALL, orphanRemoval = true)  

    private List<QuizQuestion> quizQuestions;  

   

    @CreationTimestamp  

    private LocalDateTime createdAt;  

   

    @UpdateTimestamp  

    private LocalDateTime updatedAt;  

}  

   

// Enums (can be placed in separate files or inner classes)  

enum ResourceType {  

    Guide, Video, Blueprint, CaseStudy, Quiz  

}  

   

enum IssueCategory {  

    PhysicalEntry, CustomerService, DigitalAccessibility, Restrooms, SeatingTables  

}  

   

enum BusinessType {  

    RetailStore, Restaurant, Office, Any  

}  