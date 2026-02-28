package Startup2.coursework.dto;

import lombok.Data;
import javax.validation.constraints.NotBlank;

@Data
public class ChecklistItemRequest {
    @NotBlank
    private String text;
    private Boolean done;
    
}