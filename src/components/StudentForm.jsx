import { useState } from "react";
function StudentForm({addstudents}){

    const [name, setName]=useState("");
    const [age, setAge]=useState("");

    function handlesubmit(e){
        e.preventDefault();

        addstudents(name,age);

        setName("");
        setAge("");

    }
    return(
        <form  onSubmit={handlesubmit} className="form">

            <input type="text" className="input2"
            placeholder="enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            />
            <input type="number" className="input"
            
            placeholder="enter your age"
            
            value={age}
            onChange={ (e) => setAge(e.target.value)}
            />
            <button type="submit" className="button">Add</button>
        </form>
    );
    
}
export default StudentForm;