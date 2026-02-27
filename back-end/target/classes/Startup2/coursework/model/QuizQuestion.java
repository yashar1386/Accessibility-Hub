package Startup2.coursework.model;  

   

import lombok.Data;  

import lombok.NoArgsConstructor;  

import org.hibernate.annotations.CreationTimestamp;  

   

import javax.persistence.*;  

import java.time.LocalDateTime;  

   

@Entity  

@Table(name = "quiz_questions")  

@Data  

@NoArgsConstructor  

public class QuizQuestion {  

    @Id  

    @GeneratedValue(strategy = GenerationType.IDENTITY)  

    private Long id;  

   

    @ManyToOne(fetch = FetchType.LAZY)  

    @JoinColumn(name = "resource_id", nullable = false)  

    private Resource resource;  

   

    @Column(nullable = false, columnDefinition = "TEXT")  

    private String questionText;  

   

    @Column(nullable = false, columnDefinition = "JSON")  

    private String options; // Stored as JSON array, e.g., ["opt1","opt2","opt3","opt4"]  

   

    @Column(nullable = false)  

    private Integer correctAnswerIndex; // 0-3  

   

    @CreationTimestamp  

    private LocalDateTime createdAt;  

}  