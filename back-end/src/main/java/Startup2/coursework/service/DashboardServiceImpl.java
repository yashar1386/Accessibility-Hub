package Startup2.coursework.service;

import Startup2.coursework.dto.ChartResponse;
import Startup2.coursework.dto.ActivityResponse;
import Startup2.coursework.exception.UnauthorizedException;
import Startup2.coursework.model.Activity;
import Startup2.coursework.model.Issue;
import Startup2.coursework.model.MonthlyScore;
import Startup2.coursework.model.User;
import Startup2.coursework.repository.ActivityRepository;
import Startup2.coursework.repository.IssueRepository;
import Startup2.coursework.repository.MonthlyScoreRepository;
import Startup2.coursework.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MonthlyScoreRepository monthlyScoreRepository;

    @Autowired
    private ActivityRepository activityRepository;

    @Autowired
    private IssueRepository issueRepository;

    private User getAuthenticatedUser(Authentication authentication) {
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User not found"));
    }

    @Override
    public ChartResponse getChart(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        List<MonthlyScore> scores = monthlyScoreRepository.findTop6ByBusinessIdOrderByMonthDesc(user.getId());
        // Return last 6 months in ascending order
        List<LocalDate> months = scores.stream().map(MonthlyScore::getMonth).sorted().collect(Collectors.toList());
        List<Integer> values = scores.stream().sorted((a, b) -> a.getMonth().compareTo(b.getMonth()))
                .map(MonthlyScore::getScore).collect(Collectors.toList());

        ChartResponse response = new ChartResponse();
        response.setMonths(months.stream().map(m -> m.format(DateTimeFormatter.ofPattern("MMM"))).collect(Collectors.toList()));
        response.setScores(values);
        return response;
    }

    @Override
    public List<ActivityResponse> getRecentActivities(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        return activityRepository.findTop20ByBusinessIdOrderByTimestampDesc(user.getId())
                .stream().map(this::mapToActivityResponse)
                .collect(Collectors.toList());
    }

    @Override
    public Integer getOverallScore(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        List<Issue> issues = issueRepository.findByBusinessId(user.getId());
        if (issues.isEmpty()) return 72; // default
        long nonHighCount = issues.stream().filter(i -> i.getSeverity() != Issue.Severity.high).count();
        return (int) (nonHighCount * 100 / issues.size());
    }

    @Override
    public Integer getActiveIssues(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        return issueRepository.findByBusinessId(user.getId()).size();
    }

    @Override
    public Integer getUrgentIssues(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        return (int) issueRepository.findByBusinessId(user.getId())
                .stream().filter(i -> i.getSeverity() == Issue.Severity.high).count();
    }

    private ActivityResponse mapToActivityResponse(Activity activity) {
        ActivityResponse response = new ActivityResponse();
        response.setId(activity.getId());
        response.setDescription(activity.getDescription());
        response.setType(activity.getType());
        response.setTimestamp(activity.getTimestamp());
        return response;
    }
}