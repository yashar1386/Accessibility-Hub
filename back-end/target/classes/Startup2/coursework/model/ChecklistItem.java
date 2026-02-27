package Startup2.coursework.model; 

  

import lombok.Data; 

import lombok.NoArgsConstructor; 

import org.hibernate.annotations.CreationTimestamp; 

import org.hibernate.annotations.UpdateTimestamp; 

  

import javax.persistence.*; 

import java.time.LocalDateTime; 

  

@Entity 

@Table(name = "checklist_items") 

@Data 

@NoArgsConstructor 

public class ChecklistItem { 

    @Id 

    @GeneratedValue(strategy = GenerationType.IDENTITY) 

    private Long id; 

  

    @ManyToOne(fetch = FetchType.LAZY) 

    @JoinColumn(name = "business_id", nullable = false) 

    private User business; 

  

    @Column(nullable = false, length = 500) 

    private String text; 

  

    private Boolean done = false; 

  

    private String file; // stored file path or filename 

  

    @CreationTimestamp 

    private LocalDateTime createdAt; 

  

    @UpdateTimestamp 

    private LocalDateTime updatedAt; 

} 