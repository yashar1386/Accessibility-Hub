package Startup2.coursework.service;

import Startup2.coursework.dto.ChecklistItemRequest;
import Startup2.coursework.dto.ChecklistItemResponse;
import Startup2.coursework.exception.ResourceNotFoundException;
import Startup2.coursework.exception.UnauthorizedException;
import Startup2.coursework.model.ChecklistItem;
import Startup2.coursework.model.User;
import Startup2.coursework.repository.ChecklistItemRepository;
import Startup2.coursework.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ChecklistServiceImpl implements ChecklistService {

    @Value("${file.upload-dir:uploads}")
    private String uploadDir;

    @Autowired
    private ChecklistItemRepository checklistItemRepository;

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
    public List<ChecklistItemResponse> getAllItems(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        return checklistItemRepository.findByBusinessId(user.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ChecklistItemResponse createItem(ChecklistItemRequest request, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        ChecklistItem item = new ChecklistItem();
        item.setBusiness(user);
        item.setText(request.getText());
        item.setDone(request.getDone() != null ? request.getDone() : false);
        checklistItemRepository.save(item);
        return mapToResponse(item);
    }

    @Override
    @Transactional
    public ChecklistItemResponse updateItem(Long id, ChecklistItemRequest request, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        ChecklistItem item = checklistItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Checklist item not found"));
        if (!item.getBusiness().getId().equals(user.getId())) {
            throw new UnauthorizedException("Access denied");
        }
        if (request.getText() != null) {
            item.setText(request.getText());
        }
        if (request.getDone() != null) {
            item.setDone(request.getDone());
        }
        checklistItemRepository.save(item);

        if (request.getDone() != null && request.getDone()) {
            activityService.logActivity(user, "Checklist item completed: " + item.getText(), "checklist_completed");
        }

        return mapToResponse(item);
    }

    @Override
    @Transactional
    public void deleteItem(Long id, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        ChecklistItem item = checklistItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Checklist item not found"));
        if (!item.getBusiness().getId().equals(user.getId())) {
            throw new UnauthorizedException("Access denied");
        }
        checklistItemRepository.delete(item);
    }

    @Override
    @Transactional
    public ChecklistItemResponse uploadFile(Long id, MultipartFile file, Authentication authentication) throws IOException {
        User user = getAuthenticatedUser(authentication);
        ChecklistItem item = checklistItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Checklist item not found"));
        if (!item.getBusiness().getId().equals(user.getId())) {
            throw new UnauthorizedException("Access denied");
        }

        // Create upload directory if not exists
        Path uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
        Files.createDirectories(uploadPath);

        // Generate unique filename
        String originalFileName = file.getOriginalFilename();
        String fileExtension = originalFileName.substring(originalFileName.lastIndexOf("."));
        String fileName = UUID.randomUUID().toString() + fileExtension;

        Path filePath = uploadPath.resolve(fileName);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        // Save file path in database
        item.setFile(fileName);
        checklistItemRepository.save(item);

        activityService.logActivity(user, "File uploaded for checklist item: " + item.getText(), "file_uploaded");

        return mapToResponse(item);
    }

    private ChecklistItemResponse mapToResponse(ChecklistItem item) {
        ChecklistItemResponse response = new ChecklistItemResponse();
        response.setId(item.getId());
        response.setText(item.getText());
        response.setDone(item.getDone());
        response.setFile(item.getFile());
        response.setCreatedAt(item.getCreatedAt());
        response.setUpdatedAt(item.getUpdatedAt());
        return response;
    }
}