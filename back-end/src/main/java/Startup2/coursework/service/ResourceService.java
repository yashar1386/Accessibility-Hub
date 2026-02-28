package Startup2.coursework.service;

import Startup2.coursework.dto.ResourceRequest;
import Startup2.coursework.dto.ResourceResponse;
import org.springframework.security.core.Authentication;

import java.util.List;

public interface ResourceService {
    List<ResourceResponse> getAllResources(Authentication authentication);
    ResourceResponse getResourceById(Long id, Authentication authentication);
    ResourceResponse createResource(ResourceRequest request, Authentication authentication);
    ResourceResponse updateResource(Long id, ResourceRequest request, Authentication authentication);
    void deleteResource(Long id, Authentication authentication);
}