
function StudentList({students, deletestudent}){
return(

    <div className="student-container">

        {students.length === 0 ? ( <p className="empty-text">no students available</p>
        ):(
            <ul className="students-list">

                {students.map((students, index) =>(
                <li key={index} className="student-item">
                    <span className="student-name">
                        Name : {students.name} | Age : {students.age}
                    </span>
                    <button className="delete"
                    onClick={() => deletestudent(index)}
                    > DELETE</button>
                </li>

                )
                
            )}
            </ul>
        )
    }
    </div>
);

}
export default StudentList;