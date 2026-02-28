package Startup2.coursework.service;

import Startup2.coursework.model.User;

public interface ActivityService {
    void logActivity(User user, String description, String type);
}