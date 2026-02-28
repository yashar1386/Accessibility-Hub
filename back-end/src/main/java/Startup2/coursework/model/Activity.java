package Startup2.coursework.model; 

  

import lombok.Data; 

import lombok.NoArgsConstructor; 

import org.hibernate.annotations.CreationTimestamp; 

  

import javax.persistence.*; 

  

@Entity 

@Table(name = "activities") 

@Data 

@NoArgsConstructor 

public class Activity { 

    @Id 

    @GeneratedValue(strategy = GenerationType.IDENTITY) 

    private Long id; 

  

    @ManyToOne(fetch = FetchType.LAZY) 

    @JoinColumn(name = "business_id", nullable = false) 

    private User business; 

  

    @Column(nullable = false, length = 500) 

    private String description; 

  

    @Column(nullable = false, length = 50) 

    private String type; // e.g., "issue_created", "checklist_completed" 

  

    @Column(nullable = false) 

    private Long timestamp; // milliseconds 

  

    @CreationTimestamp 

    private java.time.LocalDateTime createdAt; 

} 

  