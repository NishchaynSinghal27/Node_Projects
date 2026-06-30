let taskForm = document.querySelector('#task-form');
let taskInput = document.querySelector('#task-input');
let taskList = document.querySelector('#task-list');
let clearCompleted = document.querySelector('#clear-completed');
let filterButtons = document.querySelector('.filter-buttons');
currentTodos=[]
filterButtons.addEventListener('click',(ev)=>{
    let id = ev.target.getAttribute('id');
    let showTask=id.split('-').pop()
    console.log(showTask)
    if(id!='null'){
        let allButtons = ev.target.parentElement.children;
        for (let i = 0; i < allButtons.length; i++) {
            allButtons[i].classList.remove('active');
        }
        if(showTask=='all')
            {
                document.querySelector('#filter-all').classList.add('active');
                addToTaskList(currentTodos)
            }
        else if(showTask=='completed'){
            document.querySelector('#filter-completed').classList.add('active');
            let completedTasks = currentTodos.filter(t => t.status == true);
            addToTaskList(completedTasks);
        } 
         else if (showTask === 'active') {
            document.querySelector('#filter-active').classList.add('active');
            let activeTasks = currentTodos.filter(t => t.status == false);
            addToTaskList(activeTasks);
        }
    }
})
taskList.addEventListener('click', (ev) => {
    // Task list ke andar sabhi par yeh event listener kaam karega
    // Let's detect the complete button first
    let element = ev.target;
    if (element.classList.contains('complete-btn')) {
        let id = element.children[0].innerText;

        axios.put('/todos', {
            id
        }).then(({ data }) => {
            refreshTodos();
        }).catch(err => {
            alert(err.message);
        })
    }
    else if (element.classList.contains('delete-btn')) {
        let id = element.children[0].innerText;

        axios.delete('/todos', {
            data: { id }
        }).then(({ data }) => {
            console.log(data)
            refreshTodos();
        }).catch(err => {
            alert(err.message);
        })
    }
})
function addToTaskList(data){
    taskList.innerHTML=''
    data.forEach(d=>{
            let li=document.createElement('li')
            li.innerHTML=`
            <span class="task-text">${d.task}</span>
            <div class="task-actions">
                <button class="complete-btn">
                ${d.status ? 'Undo' : 'Complete'}
                    <span style='display:none'>${d.id}</span>
                </button>
                <!-- <button class="edit-btn">Edit</button> --->
                <button class="delete-btn">Delete
                    <span style='display:none'>${d.id}</span>
                </button>
            </div>`;
            taskList.appendChild(li);
        })
}
function refreshTodos(){
    //instead of data.data we write {data} will provide todos in array form
    //(2) [{…}, {…}]
    // // {id: '14b89799-69f1-45fb-b29f-523e0368bf28', task: 'school', status: false}
    // // {id: '89d023e9-bb55-4d8c-88cc-0d9fcdc9b836', task: 'homework', status: false}

    taskList.innerHTML=''
    axios.get('/todos').then(({data})=>{
        console.log(data);
        currentTodos = data;
        addToTaskList(data);
    })
}
//req is send
taskForm.addEventListener('submit', (ev) => {
    
    ev.preventDefault();
    let taskName = taskInput.value;

    axios.post('/todos', {
        "task": taskName
    })
    //there is no need to write {data}
        .then(({data}) => {
           refreshTodos()
        })
        .catch(err=>{
            alert(err.message)
        })
})
clearCompleted.addEventListener('click', (ev) => {
    console.log("Clicked")
    axios.put('/clear-completed')
        .then(({ data }) => {
            console.log(data);
            refreshTodos();
        }).catch(err => {
            alert(err.message);
        })
})
refreshTodos()
