const cl = console.log


const todoList = document.getElementById('todoList')
const todoForm = document.getElementById('todoForm')
const todoInput = document.getElementById('todoInput')
const addTodoBtn = document.getElementById('addTodoBtn')
const updateTodoBtn = document.getElementById('updateTodoBtn')

let todosArr =[
    {
        todoItem :"Javascript and ES6",
        todoId:"b9f6ff0c-4bea-41d7-b218-01da66a75e2d"
    },
    {
        todoItem:"DSA",
        todoId:"8904e2c5-bf75-4310-8e1f-3cd407c043ea"
    },
    {
        todoItem:"SASS",
        todoId:"0c08f545-f102-4a5d-addc-6849e8530d6c"
    }
]




const uuid = () => {
      return
      (
        String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx')
    ).replace(/[xy]/g, (character) => {
        const random = (Math.random() * 16) | 0;
        const value = character === "x" ? random : (random &  0X3) | 0x8;

        return value.toString(16);
    });
};



function deleteTodo(ele){
    let REMOVE_ID = ele.closest('li').id;
    let getConfirmation = confirm(`Are you sure, you want to remove todo with id ${REMOVE_ID} `)
    if(getConfirmation){
        let getIndex = todosArr.findIndex(t => t.todoId === REMOVE_ID);
        todosArr.splice(getIndex, 1)
      
        ele.closest('li').remove()
    }
}
function createtodoList(arr){
let result = ``
arr.forEach(todo =>{
    result += `
        <li class="list-group-item d-flex justify-content-between align-items-center" id="${todo.todoId}">
            <strong>${todo.todoItem}</strong>
            <div>
                <i onClick="editTodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary" role="button"></i>
                <i onClick="deleteTodo(this)" class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
            </div>
        </li>`
})

todoList.innerHTML = result;
}
createtodoList(todosArr)

function editTodo(ele){ 
   
    let EDIT_ID = ele.closest('li').id;
   

    updateId = EDIT_ID
    
    let EDIT_OBJ = todosArr.find(t=> t.todoId === EDIT_ID);
   
    todoInput.value = EDIT_OBJ.todoItem
   
    addTodoBtn.classList.add('d-none')
    updateTodoBtn.classList.remove('d-none')
}

function onTodoAdd(eve){
    eve.preventDefault()
    let todoObj = {
    todoItem: todoInput.value,
    todoId: uuid()
}
    
    todosArr.push(todoObj)
    todoForm.reset()
    cl(todoObj.todoItem)
    createtodoList(todosArr)

}

function onupdateTodo(){
    cl(updateId);

    let updateObj = todosArr.find(ele => ele.todoId === updateId)
    cl(updateObj)

    if(updateObj.todoItem !== todoInput.value){
        updateObj.todoItem = todoInput.value
    }
    document.getElementById(updateId).querySelector("strong").innerHTML=todoInput.value
    todoForm.reset()
    addTodoBtn.classList.remove('d-none')
    updateTodoBtn.classList.add('d-none')
}

let todoObj = {
    todoItem: todoInput.value,
    todoId: uuid()
}

todoForm.addEventListener('submit', onTodoAdd)
updateTodoBtn.addEventListener('click',onupdateTodo)


