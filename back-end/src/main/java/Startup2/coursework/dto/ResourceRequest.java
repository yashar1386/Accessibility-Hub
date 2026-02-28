package Startup2.coursework.dto;

import Startup2.coursework.model.BusinessType;
import Startup2.coursework.model.IssueCategory;
import Startup2.coursework.model.ResourceType;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import java.util.List;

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

    // Getters and Setters
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public ResourceType getType() {
        return type;
    }

    public void setType(ResourceType type) {
        this.type = type;
    }

    public IssueCategory getIssueCategory() {
        return issueCategory;
    }

    public void setIssueCategory(IssueCategory issueCategory) {
        this.issueCategory = issueCategory;
    }

    public BusinessType getBusinessType() {
        return businessType;
    }

    public void setBusinessType(BusinessType businessType) {
        this.businessType = businessType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getLongContent() {
        return longContent;
    }

    public void setLongContent(String longContent) {
        this.longContent = longContent;
    }

    public String getContentLink() {
        return contentLink;
    }

    public void setContentLink(String contentLink) {
        this.contentLink = contentLink;
    }

    public List<QuizQuestionDto> getQuizQuestions() {
        return quizQuestions;
    }

    public void setQuizQuestions(List<QuizQuestionDto> quizQuestions) {
        this.quizQuestions = quizQuestions;
    }

    // Inner DTO
    public static class QuizQuestionDto {
        @NotBlank
        private String questionText;
        private List<String> options;
        @NotNull
        private Integer correctAnswerIndex;

        // Getters and Setters
        public String getQuestionText() {
            return questionText;
        }

        public void setQuestionText(String questionText) {
            this.questionText = questionText;
        }

        public List<String> getOptions() {
            return options;
        }

        public void setOptions(List<String> options) {
            this.options = options;
        }

        public Integer getCorrectAnswerIndex() {
            return correctAnswerIndex;
        }

        public void setCorrectAnswerIndex(Integer correctAnswerIndex) {
            this.correctAnswerIndex = correctAnswerIndex;
        }
    }
}