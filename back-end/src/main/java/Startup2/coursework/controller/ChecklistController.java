package Startup2.coursework.controller;

import Startup2.coursework.dto.ChecklistItemRequest;
import Startup2.coursework.dto.ChecklistItemResponse;
import Startup2.coursework.service.ChecklistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.validation.Valid;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/checklist")
public class ChecklistController {

    @Autowired
    private ChecklistService checklistService;

    @GetMapping("/items")
    public ResponseEntity<List<ChecklistItemResponse>> getAllItems(Authentication authentication) {
        return ResponseEntity.ok(checklistService.getAllItems(authentication));
    }

    @PostMapping("/items")
    public ResponseEntity<ChecklistItemResponse> createItem(@Valid @RequestBody ChecklistItemRequest request, Authentication authentication) {
        return ResponseEntity.ok(checklistService.createItem(request, authentication));
    }

    @PutMapping("/items/{id}")
    public ResponseEntity<ChecklistItemResponse> updateItem(@PathVariable Long id, @Valid @RequestBody ChecklistItemRequest request, Authentication authentication) {
        return ResponseEntity.ok(checklistService.updateItem(id, request, authentication));
    }

    @DeleteMapping("/items/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long id, Authentication authentication) {
        checklistService.deleteItem(id, authentication);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/items/{id}/upload")
    public ResponseEntity<ChecklistItemResponse> uploadFile(@PathVariable Long id, @RequestParam("file") MultipartFile file, Authentication authentication) throws IOException {
        return ResponseEntity.ok(checklistService.uploadFile(id, file, authentication));
    }
}