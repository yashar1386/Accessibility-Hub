package Startup2.coursework.controller;

import Startup2.coursework.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/hide-completed")
    public ResponseEntity<Map<String, Boolean>> getHideCompleted(Authentication authentication) {
        boolean hide = userService.getHideCompleted(authentication);
        return ResponseEntity.ok(Map.of("hideCompleted", hide));
    }

    @PutMapping("/hide-completed")
    public ResponseEntity<Void> updateHideCompleted(@RequestBody Map<String, Boolean> request, Authentication authentication) {
        Boolean hide = request.get("hideCompleted");
        if (hide == null) {
            return ResponseEntity.badRequest().build();
        }
        userService.updateHideCompleted(hide, authentication);
        return ResponseEntity.ok().build();
    }
}