package Startup2.coursework.controller;

import Startup2.coursework.dto.ResourceRequest;
import Startup2.coursework.dto.ResourceResponse;
import Startup2.coursework.service.ResourceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/resources")
public class ResourceController {

    @Autowired
    private ResourceService resourceService;

    @GetMapping
    public ResponseEntity<List<ResourceResponse>> getAllResources(Authentication authentication) {
        return ResponseEntity.ok(resourceService.getAllResources(authentication));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResourceResponse> getResourceById(@PathVariable Long id, Authentication authentication) {
        return ResponseEntity.ok(resourceService.getResourceById(id, authentication));
    }

    @PostMapping
    public ResponseEntity<ResourceResponse> createResource(@Valid @RequestBody ResourceRequest request, Authentication authentication) {
        return ResponseEntity.ok(resourceService.createResource(request, authentication));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ResourceResponse> updateResource(@PathVariable Long id, @Valid @RequestBody ResourceRequest request, Authentication authentication) {
        return ResponseEntity.ok(resourceService.updateResource(id, request, authentication));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteResource(@PathVariable Long id, Authentication authentication) {
        resourceService.deleteResource(id, authentication);
        return ResponseEntity.noContent().build();
    }
}