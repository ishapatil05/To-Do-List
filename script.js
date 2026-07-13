
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");


let tasks = [];


addBtn.addEventListener("click", addTask);


function addTask(){

    if(input.value==""){
        alert("Enter a task");
        return;
    }

    let task={
        text:input.value,
        completed:false
    };

    // Array Method
    tasks.push(task);

    input.value="";

    showTasks(tasks);

}

// Show Tasks
function showTasks(list){

    taskList.innerHTML="";

    // Array Method
    list.forEach(function(task,index){

        let li=document.createElement("li");

        let left=document.createElement("div");
        left.className="task";

        let checkbox=document.createElement("input");
        checkbox.type="checkbox";
        checkbox.checked=task.completed;

        let span=document.createElement("span");
        span.innerText=task.text;

        if(task.completed){
            span.style.textDecoration="line-through";
        }

        let deleteBtn=document.createElement("button");
        deleteBtn.innerText="Delete";


        checkbox.addEventListener("change",function(){

            task.completed=checkbox.checked;

            showTasks(tasks);

        });


        deleteBtn.addEventListener("click",function(){

            tasks.splice(index,1);

            showTasks(tasks);

        });

        // DOM Manipulation
        left.appendChild(checkbox);
        left.appendChild(span);

        li.appendChild(left);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

}

// Filter - All
allBtn.addEventListener("click",function(){

    showTasks(tasks);

});

// Filter - Active
activeBtn.addEventListener("click",function(){

    let activeTasks=tasks.filter(function(task){

        return task.completed==false;

    });

    showTasks(activeTasks);

});

// Filter - Completed
completedBtn.addEventListener("click",function(){

    let completedTasks=tasks.filter(function(task){

        return task.completed==true;

    });

    showTasks(completedTasks);

});