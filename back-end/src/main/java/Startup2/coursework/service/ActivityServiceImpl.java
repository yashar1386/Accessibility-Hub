package Startup2.coursework.service;

import Startup2.coursework.model.Activity;
import Startup2.coursework.model.User;
import Startup2.coursework.repository.ActivityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ActivityServiceImpl implements ActivityService {

    @Autowired
    private ActivityRepository activityRepository;

    @Override
    public void logActivity(User user, String description, String type) {
        Activity activity = new Activity();
        activity.setBusiness(user);
        activity.setDescription(description);
        activity.setType(type);
        activity.setTimestamp(System.currentTimeMillis());
        activityRepository.save(activity);
    }
}