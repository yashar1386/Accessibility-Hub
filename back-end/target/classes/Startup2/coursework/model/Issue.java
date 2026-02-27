package Startup2.coursework.model; 

  

import lombok.Data; 

import lombok.NoArgsConstructor; 

import org.hibernate.annotations.CreationTimestamp; 

import org.hibernate.annotations.UpdateTimestamp; 

  

import javax.persistence.*; 

import java.time.LocalDateTime; 

  

@Entity 

@Table(name = "issues") 

@Data 

@NoArgsConstructor 

public class Issue { 

    @Id 

    @GeneratedValue(strategy = GenerationType.IDENTITY) 

    private Long id; 

  

    @ManyToOne(fetch = FetchType.LAZY) 

    @JoinColumn(name = "business_id", nullable = false) 

    private User business; 

  

    @Column(nullable = false) 

    private String title; 

  

    @Column(columnDefinition = "TEXT") 

    private String description; 

  

    @Enumerated(EnumType.STRING) 

    @Column(nullable = false) 

    private Severity severity; 

  

    private Integer reports = 0; 

  

    @CreationTimestamp 

    private LocalDateTime createdAt; 

  

    @UpdateTimestamp 

    private LocalDateTime updatedAt; 

  

    public enum Severity { 

        high, medium, low 

    } 

} 