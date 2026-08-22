const addBtn = document.getElementById("add");
const input = document.getElementById("input");
const newTask = document.getElementById("newTasks");

addBtn.addEventListener("click",()=>{
    const parent = document.createElement("div");
    parent.classList.add("newTaskDiv");

    const child1 = document.createElement("button");
    child1.classList.add("remove");
    child1.textContent ="Remove";

    const child2 = document.createElement("button");
    child2.classList.add("done");
    child2.textContent = "Done";

    const child3 = document.createElement("p");
    child3.classList.add("text");
    child3.textContent = input.value;

    parent.append(child1,child2,child3);

    newTask.appendChild(parent);

    child1.addEventListener("click",()=>{
        parent.remove();
    });
    child2.addEventListener("click",()=>{
        child3.classList.toggle("done");
    })

    input.value = "";
});

