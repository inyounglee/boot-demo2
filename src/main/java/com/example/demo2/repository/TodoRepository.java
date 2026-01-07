package com.example.demo2.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo2.model.Todo;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
	
	List<Todo> findAllByOrderByCreatedAtDesc();
}

