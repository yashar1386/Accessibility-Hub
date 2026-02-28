package Startup2.coursework.service;

import Startup2.coursework.dto.ChartResponse;
import Startup2.coursework.dto.ActivityResponse;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface DashboardService {
    ChartResponse getChart(Authentication authentication);
    List<ActivityResponse> getRecentActivities(Authentication authentication);
    Integer getOverallScore(Authentication authentication);
    Integer getActiveIssues(Authentication authentication);
    Integer getUrgentIssues(Authentication authentication);
}