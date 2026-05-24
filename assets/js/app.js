const c1=console.log
const todoForm=document.getElementById('todoForm')
const todoItemcontrol = document.getElementById('todoItem')
const todoList=document.getElementById('todoList')
const addTodoBtn=document.getElementById('addStdBtn')
const updateTodoBtn=document.getElementById('updateStdBtn')

let TodoArray=[
    {
        todoItem:'java',
        todoId:1
    }
];




if(localStorage.getItem('TodoArray')){
    TodoArray=JSON.parse(localStorage.getItem('TodoArray'))
}

const uuid=()=>{
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g ,(character)=>{
        const random=(Math.random()*16)|0;
        const value =character=='x'
        ? random
        :(random & 0x3)|0x8;
        return value.toString(16);
    });
}

function create(arr){
    let result="";
    arr.forEach(obj=>{
      
        result += `
        <li class="list-group-item d-flex justify-content-between" id="${obj.todoId}">
                        <strong>${obj.todoItem}</strong>
                        <div>
                            <i  onclick="onEdit(this)" role="button" 
                            class="fa-regular fa-pen-to-square fa-2x text-success">
                            </i>
                            <i onclick="onRemove(this)" role="button" 
                            class="fa-solid fa-trash fa-2x text-danger"></i>
                        </div>
                    </li>
        
        
        `;
        
    });

    todoList.innerHTML=result;
}
create(TodoArray)

function onsubmit(eve){
    eve.preventDefault()
    let NEW_TODO={
        todoItem:todoItemcontrol.value,
        todoId:uuid()
    }
    TodoArray.push(NEW_TODO)

    localStorage.setItem('TodoArray',JSON.stringify(TodoArray))
    let li=document.createElement('li')
    li.className='list-group-item d-flex justify-content-between'
    li.id=NEW_TODO.todoId
    li.innerHTML=`
         <strong>${NEW_TODO.todoItem}</strong>
                        <div>
                            <i onclick="onEdit(this)" role="button" 
                            class="fa-regular fa-pen-to-square fa-2x text-success">
                            </i>
                            <i onclick="onRemove(this)" role="button"
                             class="fa-solid fa-trash fa-2x text-danger "></i>
                        </div>
    `
    todoList.append(li)
    todoForm.reset()

    
}



function onRemove(ele){
    let REMOVE_ID=ele.closest('li')

    let getIndex=TodoArray.find(todo=>{
        return todo.todoId===REMOVE_ID
    })

    let REMOVED_OBJ=TodoArray.splice(getIndex,1)

    localStorage.setItem('TodoArray',JSON.stringify(TodoArray))
    ele.closest('li').remove()
}

function  onEdit(ele){
    let EDIT_ID=ele.closest('li').id

    localStorage.getItem('EDIT_ID',EDIT_ID)

    let EDIT_OBJ=TodoArray.find(todo=>{
        return todo.todoId===EDIT_ID
    })
       todoItemcontrol.value=EDIT_OBJ.todoItem

    addTodoBtn.classList.add('d-none')
    updateTodoBtn.classList.remove('d-none')
       
}

function onupdate(){
    let UPDATE_ID=localStorage.getItem('EDIT_ID')

    let UPDATED_OBJ={
        todoItem:todoItemcontrol.value,
        todoId:UPDATE_ID
    }

    todoForm.reset()

    let getIndex=TodoArray.findIndex(t=>{
        return t.todoId===UPDATE_ID
    })

    TodoArray[getIndex]=UPDATED_OBJ

    localStorage.setItem('TodoArray',JSON.stringify(TodoArray))

    create(TodoArray)
    let li=document.getElementById(UPDATE_ID)

    addTodoBtn.classList.remove('d-none')
    updateTodoBtn.classList.add('d-none')
}
todoForm.addEventListener('submit',onsubmit)
updateTodoBtn.addEventListener('click',onupdate)