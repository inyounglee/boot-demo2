package com.example.demo2.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo2.model.Todo;
import com.example.demo2.service.TodoService;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "*")
public class TodoController {
	
	@Autowired
	private TodoService todoService;
	
	@GetMapping
	public ResponseEntity<List<Todo>> getAllTodos() {
		List<Todo> todos = todoService.getAllTodos();
		return ResponseEntity.ok(todos);
	}
	
	@PostMapping
	public ResponseEntity<Todo> createTodo(@RequestBody Map<String, String> request) {
		String text = request.get("text");
		if (text == null || text.trim().isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		Todo todo = todoService.createTodo(text.trim());
		return ResponseEntity.status(HttpStatus.CREATED).body(todo);
	}
	
	@PutMapping("/{id}")
	public ResponseEntity<Todo> updateTodo(@PathVariable Long id, @RequestBody Map<String, String> request) {
		String text = request.get("text");
		if (text == null || text.trim().isEmpty()) {
			return ResponseEntity.badRequest().build();
		}
		try {
			Todo todo = todoService.updateTodo(id, text.trim());
			return ResponseEntity.ok(todo);
		} catch (RuntimeException e) {
			return ResponseEntity.notFound().build();
		}
	}
	
	@PutMapping("/{id}/toggle")
	public ResponseEntity<Todo> toggleComplete(@PathVariable Long id) {
		try {
			Todo todo = todoService.toggleComplete(id);
			return ResponseEntity.ok(todo);
		} catch (RuntimeException e) {
			return ResponseEntity.notFound().build();
		}
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<Map<String, String>> deleteTodo(@PathVariable Long id) {
		try {
			todoService.deleteTodo(id);
			Map<String, String> response = new HashMap<>();
			response.put("message", "Todo deleted successfully");
			return ResponseEntity.ok(response);
		} catch (Exception e) {
			return ResponseEntity.notFound().build();
		}
	}
}

