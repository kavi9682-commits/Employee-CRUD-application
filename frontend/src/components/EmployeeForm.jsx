import { useEffect, useState } from "react";


function EmployeeForm({fetchEmployees, editEmployee, setEditEmployee})
{
    const [name, setName]= useState("");
    const [email, setEmail]= useState("");
    const [department, setDepartment]= useState("");

    useEffect(()=>{
        if (editEmployee){
            setName(editEmployee.name);
            setEmail(editEmployee.email);
            setDepartment(editEmployee.department);
        }
    },[editEmployee]

    );


    const handleSubmit = async (e)=>{
        e.preventDefault();
        const employeeData={
            name,
            email,
            department
        }

        try{
            let response;
            if (editEmployee)
            {
            const response= await fetch(
                `http://127.0.0.1:8000/api/employees/${editEmployee.id}`,{
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(employeeData),
                }
            )
        }else{
            const response= await fetch(
                "http://127.0.0.1:8000/api/employees/",{
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(employeeData),
                }
            )
        }

            if (response.ok)
            {
                alert("Employee saved successfullly")
                setName("")
                setEmail("")
                setDepartment("")
                fetchEmployees();
                setEditEmployee(null);
            }
            else
            {
                const errorData= await response.json()
                console.log(errorData)
            }
        }

        catch(error){
            console.log(error);
        }

    }

    return (
        <>
        <h3>Employee details</h3>
        <form onSubmit={handleSubmit}>
            <div>
                <label>Name</label><br></br>
                <input type="text" value={name} onChange={(e)=>setName(e.target.value)} /><br></br>
            </div>

            <div>
                <label>Email</label><br></br>
                <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} /><br></br>
            </div>
            
            <div>
                <label>Department</label><br></br>
                <input type="text" value={department} onChange={(e)=>setDepartment(e.target.value)} /><br></br>

            </div>

            <div>
                <button>{editEmployee? "UPDATE":"ADD"}</button>
            </div>
        </form>
        
        </>
    );
}

export default EmployeeForm;