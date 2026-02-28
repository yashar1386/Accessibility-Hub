package Startup2.coursework.dto;

import java.util.List;

public class ChartResponse {
    private List<String> months;
    private List<Integer> scores;

    // Getters and setters
    public List<String> getMonths() {
        return months;
    }

    public void setMonths(List<String> months) {
        this.months = months;
    }

    public List<Integer> getScores() {
        return scores;
    }

    public void setScores(List<Integer> scores) {
        this.scores = scores;
    }
}