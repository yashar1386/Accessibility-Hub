package Startup2.coursework.service;

import Startup2.coursework.dto.IssueRequest;
import Startup2.coursework.dto.IssueResponse;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface IssueService {
    List<IssueResponse> getAllIssues(Authentication authentication);
    IssueResponse createIssue(IssueRequest request, Authentication authentication);
    IssueResponse updateIssue(Long id, IssueRequest request, Authentication authentication);
    void deleteIssue(Long id, Authentication authentication);
}