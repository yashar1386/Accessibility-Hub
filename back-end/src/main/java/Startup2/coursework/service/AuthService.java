package Startup2.coursework.service;

import Startup2.coursework.dto.AuthResponse;
import Startup2.coursework.dto.RegisterRequest;
import Startup2.coursework.dto.AuthRequest;

public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(AuthRequest request);
}