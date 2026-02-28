package Startup2.coursework.service;

import Startup2.coursework.dto.UserPreferencesRequest;
import Startup2.coursework.exception.UnauthorizedException;
import Startup2.coursework.model.User;
import Startup2.coursework.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    private User getAuthenticatedUser(Authentication authentication) {
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("User not found"));
    }

    @Override
    public User updateHideCompleted(Boolean hideCompleted, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        user.setHideCompleted(hideCompleted);
        return userRepository.save(user);
    }

    @Override
    public Boolean getHideCompleted(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        return user.getHideCompleted();
    }
}