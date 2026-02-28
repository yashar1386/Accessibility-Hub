package Startup2.coursework.controller;

import Startup2.coursework.dto.ChartResponse;
import Startup2.coursework.dto.ActivityResponse;
import Startup2.coursework.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/chart")
    public ResponseEntity<ChartResponse> getChart(Authentication authentication) {
        return ResponseEntity.ok(dashboardService.getChart(authentication));
    }

    @GetMapping("/activities")
    public ResponseEntity<List<ActivityResponse>> getActivities(Authentication authentication) {
        return ResponseEntity.ok(dashboardService.getRecentActivities(authentication));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Integer>> getStats(Authentication authentication) {
        Map<String, Integer> stats = Map.of(
                "overallScore", dashboardService.getOverallScore(authentication),
                "activeIssues", dashboardService.getActiveIssues(authentication),
                "urgentIssues", dashboardService.getUrgentIssues(authentication)
        );
        return ResponseEntity.ok(stats);
    }
}