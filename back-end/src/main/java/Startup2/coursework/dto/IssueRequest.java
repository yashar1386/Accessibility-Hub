package Startup2.coursework.dto;

import Startup2.coursework.model.Issue;
import lombok.Data;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

@Data
public class IssueRequest {
    @NotBlank
    private String title;

    private String description;

    @NotNull
    private Issue.Severity severity;

    private Integer reports;
}