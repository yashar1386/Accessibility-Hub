package Startup2.coursework.service;

import Startup2.coursework.dto.IssueRequest;
import Startup2.coursework.dto.IssueResponse;
import Startup2.coursework.exception.ResourceNotFoundException;
import Startup2.coursework.exception.UnauthorizedException;
import Startup2.coursework.model.Issue;
import Startup2.coursework.model.User;
import Startup2.coursework.repository.IssueRepository;
import Startup2.coursework.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class IssueServiceImpl implements IssueService {

    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ActivityService activityService;

    private User getAuthenticatedUser(Authentication authentication) {
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User not found"));
    }

    @Override
    public List<IssueResponse> getAllIssues(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        return issueRepository.findByBusinessId(user.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public IssueResponse createIssue(IssueRequest request, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        Issue issue = new Issue();
        issue.setBusiness(user);
        issue.setTitle(request.getTitle());
        issue.setDescription(request.getDescription());
        issue.setSeverity(request.getSeverity());
        issue.setReports(request.getReports() != null ? request.getReports() : 0);
        issueRepository.save(issue);

        activityService.logActivity(user, "New issue: " + issue.getTitle(), "issue_created");

        return mapToResponse(issue);
    }

    @Override
    @Transactional
    public IssueResponse updateIssue(Long id, IssueRequest request, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found"));
        if (!issue.getBusiness().getId().equals(user.getId())) {
            throw new UnauthorizedException("Access denied");
        }

        issue.setTitle(request.getTitle());
        issue.setDescription(request.getDescription());
        issue.setSeverity(request.getSeverity());
        issue.setReports(request.getReports() != null ? request.getReports() : issue.getReports());
        issueRepository.save(issue);

        activityService.logActivity(user, "Issue updated: " + issue.getTitle(), "issue_updated");

        return mapToResponse(issue);
    }

    @Override
    @Transactional
    public void deleteIssue(Long id, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found"));
        if (!issue.getBusiness().getId().equals(user.getId())) {
            throw new UnauthorizedException("Access denied");
        }
        issueRepository.delete(issue);
        activityService.logActivity(user, "Issue deleted: " + issue.getTitle(), "issue_deleted");
    }

    private IssueResponse mapToResponse(Issue issue) {
        IssueResponse response = new IssueResponse();
        response.setId(issue.getId());
        response.setTitle(issue.getTitle());
        response.setDescription(issue.getDescription());
        response.setSeverity(issue.getSeverity());
        response.setReports(issue.getReports());
        response.setCreatedAt(issue.getCreatedAt());
        response.setUpdatedAt(issue.getUpdatedAt());
        return response;
    }
}