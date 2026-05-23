
import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/Studentlist";
import "./App.css";

function App(){
const [students,setStudents]=useState([]);

function addstudents(name,age){

  if (name ===""  ||  age ==="") return;
  
  const newstudents ={
    name: name,
    age: age,
  };
  setStudents([...students, newstudents]);
}
function deletestudent(index){
  const newlist = students.filter((_,i) => i !== index);
  setStudents(newlist);
}
return(
  <div>
    <h1>Student Managemet App</h1>
    <StudentForm addstudents={addstudents}/> 
    <StudentList 
    students={students}
    deletestudent={deletestudent}
    />

  </div>
);

}
export default App;
