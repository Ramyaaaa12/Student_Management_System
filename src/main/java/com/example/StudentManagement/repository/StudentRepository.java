package com.example.StudentManagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.StudentManagement.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Integer> {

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
