package com.example.StudentManagement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.StudentManagement.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Integer> {

	List<Student> findByNameContainingIgnoreCase(String name);
}

//It provides methods such as:
//save()
//findAll()
//findById()
//deleteById()

//The process goes like
//controller(recive request)->service->(Handle logic)->
//Repository(talks to db)->Entity(rep the db table)->
//Mysql(stores info)
