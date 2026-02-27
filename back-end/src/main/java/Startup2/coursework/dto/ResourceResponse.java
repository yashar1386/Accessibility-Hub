package Startup2.coursework.dto;

import Startup2.coursework.model.BusinessType;
import Startup2.coursework.model.IssueCategory;
import Startup2.coursework.model.ResourceType;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class ResourceResponse {
    private Long id;
    private String title;
    private ResourceType type;
    private IssueCategory issueCategory;
    private BusinessType businessType;
    private String description;
    private String longContent;
    private String contentLink;
    private List<QuizQuestionDto> quizQuestions;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    public static class QuizQuestionDto {
        private Long id;
        private String questionText;
        private List<String> options;
        private Integer correctAnswerIndex;
    }
}