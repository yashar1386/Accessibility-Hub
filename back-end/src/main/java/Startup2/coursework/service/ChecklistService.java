package Startup2.coursework.service;

import Startup2.coursework.dto.ChecklistItemRequest;
import Startup2.coursework.dto.ChecklistItemResponse;
import org.springframework.security.core.Authentication;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface ChecklistService {
    List<ChecklistItemResponse> getAllItems(Authentication authentication);
    ChecklistItemResponse createItem(ChecklistItemRequest request, Authentication authentication);
    ChecklistItemResponse updateItem(Long id, ChecklistItemRequest request, Authentication authentication);
    void deleteItem(Long id, Authentication authentication);
    ChecklistItemResponse uploadFile(Long id, MultipartFile file, Authentication authentication) throws IOException;
}