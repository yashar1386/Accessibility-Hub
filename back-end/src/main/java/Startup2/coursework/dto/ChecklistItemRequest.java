package Startup2.coursework.dto;

import javax.validation.constraints.NotBlank;

public class ChecklistItemRequest {
    @NotBlank
    private String text;
    private Boolean done;

    // Getters and setters
    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public Boolean getDone() {
        return done;
    }

    public void setDone(Boolean done) {
        this.done = done;
    }
}