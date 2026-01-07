package com.example.demo2.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo2.model.Todo;
import com.example.demo2.repository.TodoRepository;

@Service
@Transactional
public class TodoService {
	
	@Autowired
	private TodoRepository todoRepository;
	
	public List<Todo> getAllTodos() {
		return todoRepository.findAllByOrderByCreatedAtDesc();
	}
	
	public Todo createTodo(String text) {
		Todo todo = new Todo();
		todo.setText(text);
		todo.setCompleted(false);
		return todoRepository.save(todo);
	}
	
	public Todo updateTodo(Long id, String text) {
		Optional<Todo> todoOpt = todoRepository.findById(id);
		if (todoOpt.isPresent()) {
			Todo todo = todoOpt.get();
			todo.setText(text);
			return todoRepository.save(todo);
		}
		throw new RuntimeException("Todo not found with id: " + id);
	}
	
	public Todo toggleComplete(Long id) {
		Optional<Todo> todoOpt = todoRepository.findById(id);
		if (todoOpt.isPresent()) {
			Todo todo = todoOpt.get();
			todo.setCompleted(!todo.getCompleted());
			if (todo.getCompleted() && todo.getCompletedAt() == null) {
				todo.setCompletedAt(LocalDateTime.now());
			} else if (!todo.getCompleted()) {
				todo.setCompletedAt(null);
			}
			return todoRepository.save(todo);
		}
		throw new RuntimeException("Todo not found with id: " + id);
	}
	
	public void deleteTodo(Long id) {
		todoRepository.deleteById(id);
	}
	
	public Optional<Todo> getTodoById(Long id) {
		return todoRepository.findById(id);
	}
}

