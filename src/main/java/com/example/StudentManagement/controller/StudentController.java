//Controller is used to recEive requests from User applications

package com.example.StudentManagement.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

import com.example.StudentManagement.entity.Student;
import com.example.StudentManagement.service.StudentService;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController  //Makes handle REST API
@RequestMapping("/students") //Sets common URL
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {
	
	private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }
    
 // Add a student
    @PostMapping //Handles POST Requests
    public Student addStudent(@Valid @RequestBody Student student) {
        return studentService.saveStudent(student);
    }

    // Get all students
    @GetMapping //Handles GET Requests
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }
    
    @GetMapping("/search")
    public List<Student> searchStudentsByName(@RequestParam String name) {
        return studentService.searchStudentsByName(name);
    }

    // Get student by ID
    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable int id) {
        return studentService.getStudentById(id);
    }

    // Delete student
    @DeleteMapping("/{id}") //Handled delete requests
    public void deleteStudent(@PathVariable int id) {
        studentService.deleteStudent(id);
    }
    
    @PutMapping("/{id}")
    public Student updateStudent(
            @PathVariable int id,
            @RequestBody Student student) {

        return studentService.updateStudent(id, student);
    }

}

//@RequestBody	Reads JSON data sent by Postman
//@PathVariable	Reads a value from the URL
