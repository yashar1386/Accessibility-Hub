package Startup2.coursework.dto;

import Startup2.coursework.model.BusinessType;
import Startup2.coursework.model.IssueCategory;
import Startup2.coursework.model.ResourceType;
import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import java.util.List;

@Data
public class ResourceRequest {
    @NotBlank
    private String title;

    @NotNull
    private ResourceType type;

    @NotNull
    private IssueCategory issueCategory;

    @NotNull
    private BusinessType businessType;

    private String description;

    private String longContent;

    private String contentLink;

    private List<QuizQuestionDto> quizQuestions;

    @Data
    public static class QuizQuestionDto {
        @NotBlank
        private String questionText;
        private List<String> options; // exactly 4 strings
        @NotNull
        private Integer correctAnswerIndex;
    }
}