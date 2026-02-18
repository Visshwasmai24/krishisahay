package com.krishisahay.backend.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.krishisahay.backend.model.User;
import com.krishisahay.backend.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    // Manual constructor
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User saveUser(User user) {
        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}