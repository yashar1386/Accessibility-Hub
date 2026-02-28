package Startup2.coursework.dto;

import Startup2.coursework.model.Issue;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class IssueResponse {
    private Long id;
    private String title;
    private String description;
    private Issue.Severity severity;
    private Integer reports;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}