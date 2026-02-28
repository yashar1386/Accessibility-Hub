package Startup2.coursework.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ChecklistItemResponse {
    private Long id;
    private String text;
    private Boolean done;
    private String file;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}