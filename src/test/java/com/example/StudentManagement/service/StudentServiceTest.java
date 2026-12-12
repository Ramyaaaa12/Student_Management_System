//WHY JUNIT TEST AND MOCKITO
//JUnit automatically tests your Java code to catch errors and ensure your application works correctly.

package com.example.StudentManagement.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.example.StudentManagement.entity.Student;
import com.example.StudentManagement.repository.StudentRepository;
import java.util.Optional;
import static org.mockito.Mockito.verify;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.mockito.Mockito;
import com.example.StudentManagement.exception.StudentNotFoundException;

@ExtendWith(MockitoExtension.class)
public class StudentServiceTest {
	
	@Mock //CRESTES A FAKE REPO
    private StudentRepository studentRepository;

    @InjectMocks //INJECTS FAKE REPO INTO STUSERV
    private StudentService studentService;

    @Test //iDENTIFES TEST METHOD
    public void testGetAllStudents() {

        Student student = new Student();
        student.setName("Rahul");
        student.setEmail("rahul@gmail.com");
        student.setDepartment("CSE");

        when(studentRepository.findAll()) //WHEN Defines what the fake Repository returns
                .thenReturn(List.of(student));

        List<Student> students = studentService.getAllStudents();

        assertEquals(1, students.size()); //assertEquals()	Checks whether the result is correct
        assertEquals("Rahul", students.get(0).getName());
    }
    
    @Test
    public void testGetAllStudentsWhenEmpty() {

        when(studentRepository.findAll())
                .thenReturn(List.of());

        List<Student> students = studentService.getAllStudents();

        assertEquals(0, students.size());
    }
    

@Test
public void testSaveStudent() {

    Student student = new Student();
    student.setName("Priya");
    student.setEmail("priya@gmail.com");
    student.setDepartment("CSE");

    when(studentRepository.save(student))
            .thenReturn(student);

    Student savedStudent = studentService.saveStudent(student);

    assertEquals("Priya", savedStudent.getName());
    assertEquals("priya@gmail.com", savedStudent.getEmail());
    assertEquals("CSE", savedStudent.getDepartment());
}


@Test
public void testUpdateStudent() {

    // Existing student in the database (simulated)
    Student existingStudent = new Student();
    existingStudent.setName("Rahul");
    existingStudent.setEmail("rahul@gmail.com");
    existingStudent.setDepartment("CSE");

    // New student details
    Student updatedStudent = new Student();
    updatedStudent.setName("Rahul Kumar");
    updatedStudent.setEmail("rahulkumar@gmail.com");
    updatedStudent.setDepartment("ECE");

    // Mock repository responses
    when(studentRepository.findById(1))
            .thenReturn(Optional.of(existingStudent));

    when(studentRepository.save(existingStudent))
            .thenReturn(existingStudent);

    // Call actual service method
    Student result = studentService.updateStudent(1, updatedStudent);

    // Verify updated details
    assertEquals("Rahul Kumar", result.getName());
    assertEquals("rahulkumar@gmail.com", result.getEmail());
    assertEquals("ECE", result.getDepartment());
}

@Test
public void testDeleteStudent() {

    studentService.deleteStudent(1);

    verify(studentRepository).deleteById(1);
}


@Test
public void testUpdateStudentNotFound() {

    Student updatedStudent = new Student();
    updatedStudent.setName("Rahul");
    updatedStudent.setEmail("rahul@gmail.com");
    updatedStudent.setDepartment("CSE");

    when(studentRepository.findById(100))
            .thenReturn(Optional.empty());

    assertThrows(
        StudentNotFoundException.class,
        () -> studentService.updateStudent(100, updatedStudent)
    );
}



	
	

}
