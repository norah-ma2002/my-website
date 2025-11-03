// بيانات تجريبية (في الواقع، استخدم قاعدة بيانات)
let projects = [
    { id: 1, name: 'مشروع 1', description: 'وصف المشروع', progress: 50, status: 'جارٍ', tasks: [{ name: 'مهمة 1', status: 'قيد التنفيذ' }], members: ['أحمد', 'فاطمة'], notes: 'ملاحظات' }
];
let tasks = [
    { id: 1, name: 'مهمة 1', project: 'مشروع 1', status: 'قيد التنفيذ', date: '2023-10-01' }
];
let users = { manager: { username: 'admin', password: '123' }, employee: { username: 'user', password: '123' } };

// تسجيل الدخول
if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        if (username === users.manager.username && password === users.manager.password) {
            window.location.href = 'manager.html';
        } else if (username === users.employee.username && password === users.employee.password) {
            window.location.href = 'employee.html';
        } else {
            alert('بيانات خاطئة');
        }
    });
}

// عرض المشاريع للمدير
if (document.getElementById('projects-list')) {
    displayProjects();
}

function displayProjects() {
    const list = document.getElementById('projects-list');
    list.innerHTML = '';
    projects.forEach(project => {
        const div = document.createElement('div');
        div.className = 'project';
        div.innerHTML = `
            <h3>${project.name}</h3>
            <p>${project.description}</p>
            <p>نسبة الإنجاز: ${project.progress}%</p>
            <p>الحالة: ${project.status}</p>
            <button onclick="viewProject(${project.id})">عرض التفاصيل</button>
        `;
        list.appendChild(div);
    });
}

function addProject() {
    const name = prompt('اسم المشروع:');
    const desc = prompt('وصف المشروع:');
    if (name && desc) {
        projects.push({ id: Date.now(), name, description: desc, progress: 0, status: 'جارٍ', tasks: [], members: [], notes: '' });
        displayProjects();
    }
}

function viewProject(id) {
    const project = projects.find(p => p.id === id);
    alert(`تفاصيل المشروع:\nمهام: ${project.tasks.map(t => t.name).join(', ')}\nأعضاء: ${project.members.join(', ')}\nملاحظات: ${project.notes}`);
}

// عرض المهام للموظف
if (document.getElementById('tasks-list')) {
    displayTasks();
}

function displayTasks(filtered = tasks) {
    const list = document.getElementById('tasks-list');
    list.innerHTML = '';
    filtered.forEach(task => {
        const div = document.createElement('div');
        div.className = 'task';
        div.innerHTML = `
            <h3>${task.name}</h3>
            <p>المشروع: ${task.project}</p>
            <p>الحالة: <select onchange="updateTaskStatus(${task.id}, this.value)">
                <option value="قيد التنفيذ" ${task.status === 'قيد التنفيذ' ? 'selected' : ''}>قيد التنفيذ</option>
                <option value="مكتملة" ${task.status === 'مكتملة' ? 'selected' : ''}>مكتملة</option>
                <option value="متأخرة" ${task.status === 'متأخرة' ? 'selected' : ''}>متأخرة</option>
            </select></p>
        `;
        list.appendChild(div);
    });
}

function updateTaskStatus(id, status) {
    const task = tasks.find(t => t.id === id);
    task.status = status;
    displayTasks();
}

function filterTasks() {
    const project = document.getElementById('project-filter').value;
    const date = document.getElementById('date-filter').value;
    let filtered = tasks;
    if (project) filtered = filtered.filter(t => t.project === project);
    if (date) filtered = filtered.filter(t => t.date === date);
    displayTasks(filtered);
}

// تحديث الفلاتر
if (document.getElementById('project-filter')) {
    const select = document.getElementById('project-filter');
    projects.forEach(p => {
        const option = document.createElement('option');
        option.value = p.name;
        option.textContent = p.name;
        select.appendChild(option);
    });
}

// حفظ الإعدادات (بسيط)
if (document.getElementById('profile-form')) {
    document.getElementById('profile-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('تم حفظ الملف الشخصي');
    });
}
if (document.getElementById('password-form')) {
    document.getElementById('password-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('تم تغيير كلمة المرور');
    });
}