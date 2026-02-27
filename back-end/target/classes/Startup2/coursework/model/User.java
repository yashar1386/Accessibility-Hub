package Startup2.coursework.model;  

   

import lombok.Data;  

import lombok.NoArgsConstructor;  

import org.hibernate.annotations.CreationTimestamp;  

import org.hibernate.annotations.UpdateTimestamp;  

   

import javax.persistence.*;  

import java.time.LocalDateTime;  

   

@Entity  

@Table(name = "users")  

@Data  

@NoArgsConstructor  

public class User {  

    @Id  

    @GeneratedValue(strategy = GenerationType.IDENTITY)  

    private Long id;  

   

    @Column(nullable = false)  

    private String businessName;  

   

    @Column(nullable = false, unique = true)  

    private String email;  

   

    @Column(nullable = false)  

    private String passwordHash;  

   

    private Boolean hideCompleted = false;  

   

    @CreationTimestamp  

    private LocalDateTime createdAt;  

   

    @UpdateTimestamp  

    private LocalDateTime updatedAt;  

}  

  