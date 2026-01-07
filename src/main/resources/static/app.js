const API_BASE_URL = '/api/todos';
let currentEditId = null;

// DOM 요소
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const editDialog = document.getElementById('editDialog');
const editInput = document.getElementById('editInput');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');

// 페이지 로드 시 Todo 목록 불러오기
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    
    // 이벤트 리스너
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    saveBtn.addEventListener('click', saveEdit);
    cancelBtn.addEventListener('click', closeEditDialog);
    editInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveEdit();
        }
    });
    
    // 다이얼로그 외부 클릭 시 닫기
    editDialog.addEventListener('click', (e) => {
        if (e.target === editDialog) {
            closeEditDialog();
        }
    });
});

// Todo 목록 불러오기
async function loadTodos() {
    try {
        const response = await fetch(API_BASE_URL);
        const todos = await response.json();
        renderTodos(todos);
    } catch (error) {
        console.error('Todo 목록을 불러오는 중 오류 발생:', error);
        showError('Todo 목록을 불러올 수 없습니다.');
    }
}

// Todo 추가
async function addTodo() {
    const text = todoInput.value.trim();
    if (!text) {
        alert('Todo 내용을 입력하세요.');
        return;
    }
    
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: text })
        });
        
        if (response.ok) {
            todoInput.value = '';
            loadTodos();
        } else {
            showError('Todo 추가에 실패했습니다.');
        }
    } catch (error) {
        console.error('Todo 추가 중 오류 발생:', error);
        showError('Todo 추가에 실패했습니다.');
    }
}

// Todo 완료 토글
async function toggleComplete(id, completed) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}/toggle`, {
            method: 'PUT'
        });
        
        if (response.ok) {
            loadTodos();
        } else {
            showError('완료 상태 변경에 실패했습니다.');
        }
    } catch (error) {
        console.error('완료 상태 변경 중 오류 발생:', error);
        showError('완료 상태 변경에 실패했습니다.');
    }
}

// Todo 수정 다이얼로그 열기
function openEditDialog(id, text) {
    currentEditId = id;
    editInput.value = text;
    editDialog.classList.add('show');
    editInput.focus();
    editInput.select();
}

// Todo 수정 다이얼로그 닫기
function closeEditDialog() {
    currentEditId = null;
    editInput.value = '';
    editDialog.classList.remove('show');
}

// Todo 수정 저장
async function saveEdit() {
    const text = editInput.value.trim();
    if (!text) {
        alert('Todo 내용을 입력하세요.');
        return;
    }
    
    if (currentEditId === null) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${currentEditId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: text })
        });
        
        if (response.ok) {
            closeEditDialog();
            loadTodos();
        } else {
            showError('Todo 수정에 실패했습니다.');
        }
    } catch (error) {
        console.error('Todo 수정 중 오류 발생:', error);
        showError('Todo 수정에 실패했습니다.');
    }
}

// Todo 삭제
async function deleteTodo(id) {
    if (!confirm('정말 이 Todo를 삭제하시겠습니까?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            loadTodos();
        } else {
            showError('Todo 삭제에 실패했습니다.');
        }
    } catch (error) {
        console.error('Todo 삭제 중 오류 발생:', error);
        showError('Todo 삭제에 실패했습니다.');
    }
}

// Todo 목록 렌더링
function renderTodos(todos) {
    if (todos.length === 0) {
        todoList.innerHTML = `
            <div class="empty-state">
                <h2>📋</h2>
                <p>아직 등록된 Todo가 없습니다.</p>
            </div>
        `;
        return;
    }
    
    todoList.innerHTML = todos.map(todo => createTodoItem(todo)).join('');
    
    // 이벤트 리스너 연결
    todos.forEach(todo => {
        const checkbox = document.getElementById(`checkbox-${todo.id}`);
        const editBtn = document.getElementById(`edit-${todo.id}`);
        const deleteBtn = document.getElementById(`delete-${todo.id}`);
        
        checkbox.addEventListener('change', () => {
            toggleComplete(todo.id, todo.completed);
        });
        
        editBtn.addEventListener('click', () => {
            openEditDialog(todo.id, todo.text);
        });
        
        deleteBtn.addEventListener('click', () => {
            deleteTodo(todo.id);
        });
    });
}

// Todo 항목 HTML 생성
function createTodoItem(todo) {
    const createdAt = formatDateTime(todo.createdAt);
    const completedAt = todo.completedAt ? formatDateTime(todo.completedAt) : null;
    const elapsedDays = calculateElapsedDays(todo.createdAt, todo.completedAt);
    
    return `
        <div class="todo-item ${todo.completed ? 'completed' : ''}">
            <input 
                type="checkbox" 
                id="checkbox-${todo.id}" 
                class="todo-checkbox" 
                ${todo.completed ? 'checked' : ''}
            />
            <div class="todo-content">
                <div class="todo-text">${escapeHtml(todo.text)}</div>
                <div class="todo-meta">
                    <span>📅 작성일: ${createdAt}</span>
                    ${completedAt ? `<span>✅ 완료일: ${completedAt}</span>` : ''}
                    <span>⏱️ 경과일: ${elapsedDays}</span>
                </div>
            </div>
            <div class="todo-actions">
                <button class="todo-btn edit-btn" id="edit-${todo.id}">수정</button>
                <button class="todo-btn delete-btn" id="delete-${todo.id}">삭제</button>
            </div>
        </div>
    `;
}

// 날짜/시간 포맷팅
function formatDateTime(dateTimeString) {
    if (!dateTimeString) return '-';
    
    const date = new Date(dateTimeString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}`;
}

// 경과일 계산
function calculateElapsedDays(createdAt, completedAt) {
    if (!createdAt) return '-';
    
    const startDate = new Date(createdAt);
    const endDate = completedAt ? new Date(completedAt) : new Date();
    
    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    return `${diffDays}일`;
}

// HTML 이스케이프
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 에러 메시지 표시
function showError(message) {
    alert(message);
}

