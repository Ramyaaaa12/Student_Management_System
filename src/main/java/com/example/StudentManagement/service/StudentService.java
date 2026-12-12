//service Decides what action needs to happen

package com.example.StudentManagement.service;

import java.util.List;


import org.springframework.stereotype.Service;

import com.example.StudentManagement.entity.Student;
import com.example.StudentManagement.exception.StudentNotFoundException;
import com.example.StudentManagement.repository.StudentRepository;

@Service
public class StudentService {
	
	private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
    
    public List<Student> searchStudentsByName(String name) {
        return studentRepository.findByNameContainingIgnoreCase(name);
    }

    public Student getStudentById(int id) {

        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(
                        "Student not found with ID: " + id));
    }

    public void deleteStudent(int id) {
        studentRepository.deleteById(id);
    }
    

public Student updateStudent(int id, Student updatedStudent) {

    Student existingStudent = studentRepository.findById(id)
            .orElseThrow(() -> new StudentNotFoundException("Student not found with ID: " + id));

    existingStudent.setName(updatedStudent.getName());
    existingStudent.setEmail(updatedStudent.getEmail());
    existingStudent.setDepartment(updatedStudent.getDepartment());

    return studentRepository.save(existingStudent);
}


}
