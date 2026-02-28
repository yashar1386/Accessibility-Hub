package Startup2.coursework.service;

import Startup2.coursework.dto.ResourceRequest;
import Startup2.coursework.dto.ResourceResponse;
import Startup2.coursework.exception.ResourceNotFoundException;
import Startup2.coursework.exception.UnauthorizedException;
import Startup2.coursework.model.*;
import Startup2.coursework.repository.QuizQuestionRepository;
import Startup2.coursework.repository.ResourceRepository;
import Startup2.coursework.repository.UserRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ResourceServiceImpl implements ResourceService {

    @Autowired
    private ResourceRepository resourceRepository;

    @Autowired
    private QuizQuestionRepository quizQuestionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ActivityService activityService;

    private final ObjectMapper objectMapper = new ObjectMapper();

    private User getAuthenticatedUser(Authentication authentication) {
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User not found"));
    }

    @Override
    public List<ResourceResponse> getAllResources(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        return resourceRepository.findByBusinessId(user.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public ResourceResponse getResourceById(Long id, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        Resource resource = resourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found"));
        if (!resource.getBusiness().getId().equals(user.getId())) {
            throw new UnauthorizedException("Access denied");
        }
        return mapToResponse(resource);
    }

    @Override
    @Transactional
    public ResourceResponse createResource(ResourceRequest request, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);

        Resource resource = new Resource();
        resource.setBusiness(user);
        resource.setTitle(request.getTitle());
        resource.setType(request.getType());
        resource.setIssueCategory(request.getIssueCategory());
        resource.setBusinessType(request.getBusinessType());
        resource.setDescription(request.getDescription());
        resource.setLongContent(request.getLongContent());
        resource.setContentLink(request.getContentLink());

        resourceRepository.save(resource);

        if (request.getType() == ResourceType.Quiz && request.getQuizQuestions() != null) {
            for (ResourceRequest.QuizQuestionDto qDto : request.getQuizQuestions()) {
                QuizQuestion q = new QuizQuestion();
                q.setResource(resource);
                q.setQuestionText(qDto.getQuestionText());
                try {
                    q.setOptions(objectMapper.writeValueAsString(qDto.getOptions()));
                } catch (JsonProcessingException e) {
                    throw new RuntimeException("Failed to parse options", e);
                }
                q.setCorrectAnswerIndex(qDto.getCorrectAnswerIndex());
                quizQuestionRepository.save(q);
            }
        }

        activityService.logActivity(user, "Resource created: " + resource.getTitle(), "resource_created");

        return mapToResponse(resource);
    }

    @Override
    @Transactional
    public ResourceResponse updateResource(Long id, ResourceRequest request, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        Resource resource = resourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found"));
        if (!resource.getBusiness().getId().equals(user.getId())) {
            throw new UnauthorizedException("Access denied");
        }

        resource.setTitle(request.getTitle());
        resource.setType(request.getType());
        resource.setIssueCategory(request.getIssueCategory());
        resource.setBusinessType(request.getBusinessType());
        resource.setDescription(request.getDescription());
        resource.setLongContent(request.getLongContent());
        resource.setContentLink(request.getContentLink());

        // Update quiz questions (simple: delete all and recreate)
        if (request.getType() == ResourceType.Quiz) {
            quizQuestionRepository.deleteAll(quizQuestionRepository.findByResourceId(resource.getId()));
            if (request.getQuizQuestions() != null) {
                for (ResourceRequest.QuizQuestionDto qDto : request.getQuizQuestions()) {
                    QuizQuestion q = new QuizQuestion();
                    q.setResource(resource);
                    q.setQuestionText(qDto.getQuestionText());
                    try {
                        q.setOptions(objectMapper.writeValueAsString(qDto.getOptions()));
                    } catch (JsonProcessingException e) {
                        throw new RuntimeException("Failed to parse options", e);
                    }
                    q.setCorrectAnswerIndex(qDto.getCorrectAnswerIndex());
                    quizQuestionRepository.save(q);
                }
            }
        } else {
            quizQuestionRepository.deleteAll(quizQuestionRepository.findByResourceId(resource.getId()));
        }

        resourceRepository.save(resource);
        activityService.logActivity(user, "Resource updated: " + resource.getTitle(), "resource_updated");

        return mapToResponse(resource);
    }

    @Override
    @Transactional
    public void deleteResource(Long id, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        Resource resource = resourceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Resource not found"));
        if (!resource.getBusiness().getId().equals(user.getId())) {
            throw new UnauthorizedException("Access denied");
        }
        resourceRepository.delete(resource);
        activityService.logActivity(user, "Resource deleted: " + resource.getTitle(), "resource_deleted");
    }

    private ResourceResponse mapToResponse(Resource resource) {
        ResourceResponse response = new ResourceResponse();
        response.setId(resource.getId());
        response.setTitle(resource.getTitle());
        response.setType(resource.getType());
        response.setIssueCategory(resource.getIssueCategory());
        response.setBusinessType(resource.getBusinessType());
        response.setDescription(resource.getDescription());
        response.setLongContent(resource.getLongContent());
        response.setContentLink(resource.getContentLink());
        response.setCreatedAt(resource.getCreatedAt());
        response.setUpdatedAt(resource.getUpdatedAt());

        if (resource.getType() == ResourceType.Quiz && resource.getQuizQuestions() != null) {
            List<ResourceResponse.QuizQuestionDto> questionDtos = resource.getQuizQuestions().stream()
                    .map(q -> {
                        ResourceResponse.QuizQuestionDto dto = new ResourceResponse.QuizQuestionDto();
                        dto.setId(q.getId());
                        dto.setQuestionText(q.getQuestionText());
                        try {
                            dto.setOptions(objectMapper.readValue(q.getOptions(), List.class));
                        } catch (JsonProcessingException e) {
                            dto.setOptions(List.of());
                        }
                        dto.setCorrectAnswerIndex(q.getCorrectAnswerIndex());
                        return dto;
                    })
                    .collect(Collectors.toList());
            response.setQuizQuestions(questionDtos);
        }
        return response;
    }
}