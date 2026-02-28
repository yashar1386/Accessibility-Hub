package Startup2.coursework.dto;

import lombok.Data;

@Data
public class ActivityResponse {
    private Long id;
    private String description;
    private String type;
    private Long timestamp;
}