// 전역 상태 객체 및 로컬 스토리지 키 정의
let todos = []; 
const STORAGE_KEY = 'yellow_todo_calendar_data';

// 현재 달력 뷰 상태 변수
let currentYear = 2026;
let currentMonth = 4; // 0: 1월, 4: 5월

// 현재 선택된 날짜 문자열
let selectedDateStr = '';

// DOM 요소 참조
const calendarTitle = document.getElementById('calendar-title');
const calendarDays = document.getElementById('calendar-days');
const prevMonthButton = document.getElementById('prev-month');
const nextMonthButton = document.getElementById('next-month');

const selectedDateTitle = document.getElementById('selected-date-title');
const todoInput = document.getElementById('todo-input');
const todoDateInput = document.getElementById('todo-date');
const todoCategoryInput = document.getElementById('todo-category');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');

/**
 * [신규] 로컬 스토리지에서 JSON 데이터를 불러와 상태 배열에 파싱하는 함수
 */
function loadTodosFromStorage() {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    }
}

/**
 * [신규] 현재의 todos 배열을 JSON 문자열로 변환하여 로컬 스토리지에 저장하는 함수
 */
function saveTodosToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

/**
 * 어플리케이션 초기 설정 함수
 */
function init() {
    // 1. 저장된 데이터 불러오기
    loadTodosFromStorage();

    // 2. 현재 날짜 기준 달력 세팅
    const today = new Date();
    currentYear = today.getFullYear();
    currentMonth = today.getMonth();
    selectedDateStr = formatDate(currentYear, currentMonth, today.getDate());

    todoDateInput.value = selectedDateStr;

    // 3. 화면 렌더링
    renderCalendar();
    renderTodos();
}

/**
 * 날짜 데이터를 'YYYY-MM-DD' 형태의 문자열로 반환
 */
function formatDate(year, month, day) {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
}

/**
 * 달력 화면 생성 및 렌더링
 */
function renderCalendar() {
    calendarDays.innerHTML = '';
    calendarTitle.textContent = `${currentYear}년 ${currentMonth + 1}월`;

    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();  // 해당 월의 1일이 무슨 요일인지 계산 (0: 일요일, 6: 토요일)
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate(); // 해당 월의 총 일 수 계산

    for (let i = 0; i < firstDayIndex; i++) {   // 달력 시작 전 빈 칸 채우기
        const emptyDiv = document.createElement('div'); // 빈 칸 div 생성
        emptyDiv.className = 'calendar-day empty';
        calendarDays.appendChild(emptyDiv);
    }

    for (let day = 1; day <= totalDays; day++) {    // 각 날짜에 대한 div 생성
        const dayDiv = document.createElement('div');   // 날짜 div 생성
        dayDiv.className = 'calendar-day';
        dayDiv.textContent = day;

        const thisDateStr = formatDate(currentYear, currentMonth, day);

        if (thisDateStr === selectedDateStr) {  // 선택된 날짜는 강조 표시
            dayDiv.classList.add('selected');
        }

        const dayTodos = todos.filter(t => t.date === thisDateStr); // 해당 날짜에 할 일이 있는지 확인
        if (dayTodos.length > 0) {
            const dotsContainer = document.createElement('div');    // 할 일 존재 표시용 점들을 담는 컨테이너
            dotsContainer.className = 'dots-container';

            const uniqueCategories = [...new Set(dayTodos.map(t => t.category))];   // 해당 날짜의 할 일에서 중복 없는 카테고리 추출
            uniqueCategories.forEach(cat => {
                const dot = document.createElement('span'); // 카테고리별 점 생성
                dot.className = `dot ${cat}`;
                dotsContainer.appendChild(dot);
            });
            dayDiv.appendChild(dotsContainer);
        }

        dayDiv.addEventListener('click', () => {
            selectedDateStr = thisDateStr;
            todoDateInput.value = selectedDateStr;
            renderCalendar(); 
            renderTodos();    
        });

        calendarDays.appendChild(dayDiv);
    }
}

/**
 * 할 일 목록 필터링 및 렌더링
 */
function renderTodos() {
    todoList.innerHTML = '';
    
    const [y, m, d] = selectedDateStr.split('-');
    selectedDateTitle.textContent = `${y}년 ${m}월 ${d}일 할 일 목록`;

    const filteredTodos = todos.filter(todo => todo.date === selectedDateStr);

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');    // 할 일 항목 li 요소 생성
        li.className = 'todo-item';

        const contentWrapper = document.createElement('div');   // 텍스트와 배지를 감싸는 컨테이너
        contentWrapper.className = 'todo-content-wrapper';

        if (todo.isEditing) {   // 수정 모드일 때는 입력 필드로 대체
            const editInput = document.createElement('input');  // 수정 입력 필드
            editInput.type = 'text';
            editInput.className = 'edit-input';
            editInput.value = todo.text;
            editInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') saveEditTodo(todo.id, editInput.value);
            });
            contentWrapper.appendChild(editInput);
        } else {
            const badge = document.createElement('span');   // 카테고리 배지
            badge.className = `category-badge ${todo.category}`;
            badge.textContent = todo.category === 'personal' ? '개인' : todo.category === 'study' ? '공부' : '기타';
            
            const textSpan = document.createElement('span');    // 할 일 텍스트
            textSpan.className = `todo-text ${todo.isCompleted ? 'completed' : ''}`;
            textSpan.textContent = todo.text;

            contentWrapper.appendChild(badge);
            contentWrapper.appendChild(textSpan);
        }

        const buttonGroup = document.createElement('div');  // 버튼 그룹 컨테이너
        buttonGroup.className = 'button-group';

        const completeBtn = document.createElement('button');   // 완료/취소 버튼
        completeBtn.className = 'btn btn-complete';
        completeBtn.textContent = todo.isCompleted ? '취소' : '완료';
        completeBtn.addEventListener('click', () => toggleCompleteTodo(todo.id));

        const editBtn = document.createElement('button');   // 수정/저장 버튼
        editBtn.className = 'btn btn-edit';
        editBtn.textContent = todo.isEditing ? '저장' : '수정';
        editBtn.addEventListener('click', () => {
            if (todo.isEditing) {
                const inputVal = li.querySelector('.edit-input').value;
                saveEditTodo(todo.id, inputVal);
            } else {
                toggleEditMode(todo.id);
            }
        });

        const deleteBtn = document.createElement('button'); // 삭제 버튼
        deleteBtn.className = 'btn btn-delete';
        deleteBtn.textContent = '삭제';
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

        buttonGroup.appendChild(completeBtn);
        buttonGroup.appendChild(editBtn);
        buttonGroup.appendChild(deleteBtn);

        li.appendChild(contentWrapper);
        li.appendChild(buttonGroup);
        todoList.appendChild(li);
    });
}

/**
 * 할 일 추가 함수 (스토리지 저장 연동)
 */
function addTodo() {
    const text = todoInput.value.trim();
    const date = todoDateInput.value;
    const category = todoCategoryInput.value;

    if (text === '') {
        alert('할 일 내용을 작성해주세요!');
        return;
    }

    const newTodo = {
        id: Date.now(),
        text,
        date,
        category,
        isCompleted: false,
        isEditing: false
    };

    todos.push(newTodo);
    saveTodosToStorage(); // 데이터 변경 후 저장

    todoInput.value = '';
    selectedDateStr = date;
    
    renderCalendar();
    renderTodos();
}

/**
 * 할 일 수정 완료 함수 (스토리지 저장 연동)
 */
function saveEditTodo(id, newText) {
    const trimmed = newText.trim();
    if (trimmed === '') {
        alert('내용을 기입해주세요.');
        return;
    }
    todos = todos.map(t => t.id === id ? { ...t, text: trimmed, isEditing: false } : t);
    saveTodosToStorage(); // 데이터 변경 후 저장
    renderTodos();
}

/**
 * 할 일 완료 여부 토글 (스토리지 저장 연동)
 */
function toggleCompleteTodo(id) {
    todos = todos.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t);
    saveTodosToStorage(); // 데이터 변경 후 저장
    renderTodos();
}

/**
 * 할 일 수정 모드 진입
 */
function toggleEditMode(id) {
    todos = todos.map(t => t.id === id ? { ...t, isEditing: true } : t);
    renderTodos();
}

/**
 * 할 일 삭제 함수 (스토리지 저장 연동)
 */
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodosToStorage(); // 데이터 변경 후 저장
    renderCalendar();
    renderTodos();
}

// 이벤트 리스너 바인딩
prevMonthButton.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});

nextMonthButton.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});

addButton.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// 앱 실행
init();