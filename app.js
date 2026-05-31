// 전역 상태
let todos = [];
let currentFilter = 'all'; // 현재 활성화된 필터 상태 ('all', 'active', 'completed')

// DOM 요소 획득
const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');
const filterButtons = document.querySelectorAll('.filter-btn');

/**
 * 필터 버튼 클릭 이벤트 바인딩
 */
filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // 모든 버튼의 활성화 스타일 제거
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // 클릭된 버튼만 활성화 스타일 적용
        e.target.classList.add('active');
        
        // 전역 필터 상태 업데이트 ('all', 'active', 'completed')
        currentFilter = e.target.dataset.filter;
        
        // 목록 재렌더링 (애니메이션 효과 부여)
        renderTodos();
    });
});

/**
 * 새로운 할 일을 추가하는 함수
 */
function addTodo() {
    const todoText = todoInput.value.trim();

    if (todoText === '') {
        alert('할 일을 입력해주세요!');
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: todoText,
        isCompleted: false,
        isEditing: false
    };

    todos.push(newTodo);
    todoInput.value = '';

    renderTodos();
}

/**
 * 현재 상태(currentFilter)에 맞게 배열을 필터링하여 렌더링하는 함수
 */
function renderTodos() {
    todoList.innerHTML = '';

    // 상태에 따른 필터링 로직
    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'active') return !todo.isCompleted;
        if (currentFilter === 'completed') return todo.isCompleted;
        return true; // 'all'인 경우 모두 반환
    });

    filteredTodos.forEach((todo) => {
        const li = document.createElement('li');
        
        // 필터링되어 화면에 나타날 때 확대(popIn) 애니메이션 클래스 추가
        li.className = `todo-item pop-animate ${todo.isCompleted ? 'completed-item' : ''}`;

        let contentElement;
        if (todo.isEditing) {
            contentElement = document.createElement('input');
            contentElement.type = 'text';
            contentElement.className = 'edit-input';
            contentElement.value = todo.text;
            
            contentElement.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    saveEditTodo(todo.id, contentElement.value);
                }
            });
        } else {
            contentElement = document.createElement('span');
            contentElement.className = `todo-text ${todo.isCompleted ? 'completed' : ''}`;
            contentElement.textContent = todo.text;
        }

        const buttonGroup = document.createElement('div');
        buttonGroup.className = 'button-group';

        const completeButton = document.createElement('button');
        completeButton.className = 'btn btn-complete';
        completeButton.textContent = todo.isCompleted ? '취소' : '완료';
        completeButton.addEventListener('click', () => toggleCompleteTodo(todo.id));

        const editButton = document.createElement('button');
        editButton.className = 'btn btn-edit';
        editButton.textContent = todo.isEditing ? '저장' : '수정';
        editButton.addEventListener('click', () => {
            if (todo.isEditing) {
                saveEditTodo(todo.id, li.querySelector('.edit-input').value);
            } else {
                toggleEditMode(todo.id);
            }
        });

        const deleteButton = document.createElement('button');
        deleteButton.className = 'btn btn-delete';
        deleteButton.textContent = '삭제';
        deleteButton.addEventListener('click', () => deleteTodo(todo.id));

        buttonGroup.appendChild(completeButton);
        buttonGroup.appendChild(editButton);
        buttonGroup.appendChild(deleteButton);

        li.appendChild(contentElement);
        li.appendChild(buttonGroup);
        todoList.appendChild(li);
    });
}

/**
 * 아이템 상태 토글
 */
function toggleCompleteTodo(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, isCompleted: !todo.isCompleted };
        }
        return todo;
    });
    renderTodos();
}

/**
 * 인라인 수정 모드 토글
 */
function toggleEditMode(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, isEditing: true };
        }
        return todo;
    });
    renderTodos();
}

/**
 * 수정 내용 저장
 */
function saveEditTodo(id, newText) {
    const trimmedText = newText.trim();
    if (trimmedText === '') {
        alert('내용을 입력해주세요!');
        return;
    }
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, text: trimmedText, isEditing: false };
        }
        return todo;
    });
    renderTodos();
}

/**
 * 아이템 삭제
 */
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

// 이벤트 핸들러 바인딩
addButton.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});