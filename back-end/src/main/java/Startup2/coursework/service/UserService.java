package Startup2.coursework.service;

import Startup2.coursework.dto.UserPreferencesRequest;
import Startup2.coursework.model.User;
import org.springframework.security.core.Authentication;

public interface UserService {
    User updateHideCompleted(Boolean hideCompleted, Authentication authentication);
    Boolean getHideCompleted(Authentication authentication);
}