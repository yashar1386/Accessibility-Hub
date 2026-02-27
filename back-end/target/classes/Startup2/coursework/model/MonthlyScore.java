package Startup2.coursework.model; 

  

import lombok.Data; 

import lombok.NoArgsConstructor; 

import org.hibernate.annotations.CreationTimestamp; 

import org.hibernate.annotations.UpdateTimestamp; 

  

import javax.persistence.*; 

import java.time.LocalDate; 

import java.time.LocalDateTime; 

  

@Entity 

@Table(name = "monthly_scores", uniqueConstraints = { 

        @UniqueConstraint(columnNames = {"business_id", "month"}) 

}) 

@Data 

@NoArgsConstructor 

public class MonthlyScore { 

    @Id 

    @GeneratedValue(strategy = GenerationType.IDENTITY) 

    private Long id; 

  

    @ManyToOne(fetch = FetchType.LAZY) 

    @JoinColumn(name = "business_id", nullable = false) 

    private User business; 

  

    @Column(nullable = false) 

    private LocalDate month; // first day of month 

  

    @Column(nullable = false) 

    private Integer score; 

  

    @CreationTimestamp 

    private LocalDateTime createdAt; 

  

    @UpdateTimestamp 

    private LocalDateTime updatedAt; 

} 

  