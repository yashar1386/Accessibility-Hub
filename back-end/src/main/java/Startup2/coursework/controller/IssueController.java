package Startup2.coursework.controller;

import Startup2.coursework.dto.IssueRequest;
import Startup2.coursework.dto.IssueResponse;
import Startup2.coursework.service.IssueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/issues")
public class IssueController {

    @Autowired
    private IssueService issueService;

    @GetMapping
    public ResponseEntity<List<IssueResponse>> getAllIssues(Authentication authentication) {
        return ResponseEntity.ok(issueService.getAllIssues(authentication));
    }

    @PostMapping
    public ResponseEntity<IssueResponse> createIssue(@Valid @RequestBody IssueRequest request, Authentication authentication) {
        return ResponseEntity.ok(issueService.createIssue(request, authentication));
    }

    @PutMapping("/{id}")
    public ResponseEntity<IssueResponse> updateIssue(@PathVariable Long id, @Valid @RequestBody IssueRequest request, Authentication authentication) {
        return ResponseEntity.ok(issueService.updateIssue(id, request, authentication));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIssue(@PathVariable Long id, Authentication authentication) {
        issueService.deleteIssue(id, authentication);
        return ResponseEntity.noContent().build();
    }
}