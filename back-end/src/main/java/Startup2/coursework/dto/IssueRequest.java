package Startup2.coursework.dto;

import Startup2.coursework.model.Issue;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

public class IssueRequest {
    @NotBlank
    private String title;

    private String description;

    @NotNull
    private Issue.Severity severity;

    private Integer reports;

    // Getters and Setters
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Issue.Severity getSeverity() {
        return severity;
    }

    public void setSeverity(Issue.Severity severity) {
        this.severity = severity;
    }

    public Integer getReports() {
        return reports;
    }

    public void setReports(Integer reports) {
        this.reports = reports;
    }
}