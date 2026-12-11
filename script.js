let heading = document.getElementById("heading");
heading.style.color = "blue";
heading.style.fontSize = "24px";



let message = document.getElementById("message");
message.style.color = "green";
message.style.fontSize = "18px";

let anotherparagraph = document.querySelector("p.anotherparagraph");
anotherparagraph.style.color = "red";
anotherparagraph.style.fontSize = "20px"; 

let students=["John Doe", "Jane Smith", "Alice Johnson", "Bob Brown"];
let studentList = document.getElementById("studentlist");
for (let name of students) {
  let listItem = document.createElement("li");
  listItem.textContent = name;
  studentList.appendChild(listItem);
}
function handleClick() {
    document.getElementById("heading1").textContent = "This is javascript events!";
}
let button = document.getElementById("myButton");
button.addEventListener("click",
   function() {
    alert("You clicked the button!");
   }
  );