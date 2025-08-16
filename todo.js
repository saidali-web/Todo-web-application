let todoitemcontainer=document.getElementById("todoItemsContainer");
let todobutton=document.getElementById("addtodobutton");
let savetodoList=document.getElementById("savetodoList");

function getfromlocalstorage(){
    let stringifiedTodolist=localStorage.getItem("todoList");
    let parsedTodolist=JSON.parse(stringifiedTodolist);
    if(parsedTodolist===null){
        return [];
    }else{
        return parsedTodolist;
    }
} 
let todoList=getfromlocalstorage();


savetodoList.onclick=function(){
    localStorage.setItem("todoList",JSON.stringify(todoList));
}


addtodobutton.onclick=function(){
    ontodoitem();
    
}


function onTodostatuschange(checkboxId,labelId,todoId){
    let checkboxElement=document.getElementById(checkboxId);
    console.log(checkboxElement.checked);
    
    let labelElement=document.getElementById(labelId);
    
    labelElement.classList.toggle("checked");

    let TodoobjectIndex=todoList.findIndex(function(eachtodo){
        let eachTodoId="todo"+eachtodo.uniqueNo;
        if(eachTodoId===todoId){
            return true;
        }else{
            return false;
        }
    });
    
    let todoobject=todoList[TodoobjectIndex];

    if(todoobject.isChecked===true){
        todoobject.isChecked=false;
    }else{
        todoobject.isChecked=true;
    }
    
}

function onDeleteTodo(todoId) {
  let todoElement = document.getElementById(todoId);
  todoitemcontainer.removeChild(todoElement);
  let deleteindex=todoList.findIndex(function(eachtodo){
    let eachtodoId="todo"+eachtodo.uniqueNo;
    if(eachtodoId===todoId){
        return true;
    }
    else{
        return false;
    }
  });
  todoList.splice(deleteindex,1);
  console.log(todoList);
}

function todocreateappend(todo){
 let checkboxId="checkbox" +todo.uniqueNo;
 let labelId="label" +todo.uniqueNo;
 let todoId="todo"+todo.uniqueNo;

let todoelement=document.createElement("li");
todoelement.id=todoId;
todoelement.classList.add("todo-item-container","d-flex","flex-row");
todoitemcontainer.appendChild(todoelement);
console.log(todoitemcontainer);

 let inputelement=document.createElement("input");
inputelement.type="checkbox";
inputelement.id=checkboxId;
inputelement.classList.add("checkbox-input");
inputelement.checked=todo.isChecked;
inputelement.onclick=function(){
    onTodostatuschange(checkboxId,labelId,todoId);
}
todoelement.append(inputelement);
console.log(todoelement);

let labelcontainer=document.createElement("div");
labelcontainer.classList.add("d-flex","flex-row","label-container");
todoelement.appendChild(labelcontainer);


let labelelement=document.createElement("label");
labelelement.setAttribute("for",checkboxId);
labelelement.id=labelId;
labelelement.classList.add("checkbox-label");
labelelement.textContent=todo.text;
if(todo.isChecked===true){
    labelelement.classList.add("checked");
}
labelcontainer.appendChild(labelelement);

let deletecontainer=document.createElement("div");
deletecontainer.classList.add("delete-icon-container");
labelcontainer.appendChild(deletecontainer);
let deleteitem=document.createElement("i");
deleteitem.classList.add("far", "fa-trash-alt", "delete-icon");
deleteitem.onclick=function(){
    onDeleteTodo(todoId);
}
deletecontainer.appendChild(deleteitem);
}


function ontodoitem(){

    let todocount=todoList.length;
    todocount=todocount+1

    let userinputElement=document.getElementById("todoUserInput");
    let userinputvalue=userinputElement.value;
    if(userinputvalue===""){
        alert("enter valid input");
        return;

    }

    let newtodo={
        text:userinputvalue,
        uniqueNo:todocount,
        isChecked:false
    };
    todoList.push(newtodo);
    todocreateappend(newtodo);
    userinputvalue="";
}




for(let eachtodo of todoList){
    todocreateappend(eachtodo);
}


