package com.example.StudentManagement.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity //This Student class should be mapped to a database table.
@Table(name="Students") //Specifies the database table name as students. Here Hibernate creates table automatically

public class Student { //java class
	
	@Id  //Tells JPA that id is the primary key.
	@GeneratedValue(strategy = GenerationType.IDENTITY) //Tells the database to generate the ID automatically when a new student is inserted.	
	private int id;
	
	@Column(name="Student_name") //Maps the Java variable name to the database column student_name.
	@NotBlank(message = "Student name is required")
    private String name; //variables
	
	@NotBlank(message = "Email is required")
	@Email(message = "Please enter a valid email address")
    private String email;
	
	@NotBlank(message = "Department is required")
    private String department;

    public Student() {  //constructor
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

}
