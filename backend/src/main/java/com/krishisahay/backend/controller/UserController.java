package com.krishisahay.backend.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.krishisahay.backend.model.User;
import com.krishisahay.backend.service.UserService;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;

    // Manual constructor (instead of Lombok)
    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public User createUser(@RequestBody User user) {
        return userService.saveUser(user);
    }

    @GetMapping
    public List<User> getUsers() {
        return userService.getAllUsers();
    }
}