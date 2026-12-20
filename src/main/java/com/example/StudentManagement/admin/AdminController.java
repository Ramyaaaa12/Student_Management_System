package com.example.StudentManagement.admin;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;
import java.util.Map;
import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }
    




@PostMapping("/login")
public ResponseEntity<?> loginAdmin(
        @RequestBody Map<String, String> request,
        HttpSession session) {

    String email = request.get("email");
    String password = request.get("password");

    Admin admin = adminService.loginAdmin(email, password);

    session.setAttribute("adminId", admin.getId());

    return ResponseEntity.ok(
        Map.of(
            "message", "Login successful!",
            "name", admin.getName(),
            "email", admin.getEmail()
        )
    );
}

@GetMapping("/profile")
public ResponseEntity<?> getAdminProfile(HttpSession session) {

    Long adminId = (Long) session.getAttribute("adminId");

    if (adminId == null) {
        return ResponseEntity.status(401)
                .body(Map.of("message", "Please login first!"));
    }

    Admin admin = adminService.getAdminById(adminId);

    return ResponseEntity.ok(
        Map.of(
            "name", admin.getName(),
            "email", admin.getEmail()
        )
    );
}

@PostMapping("/logout")
public ResponseEntity<?> logoutAdmin(HttpSession session) {

    session.invalidate();

    return ResponseEntity.ok(
        Map.of("message", "Logout successful!")
    );
}



}
