import { useState } from "react";

function EmployeeList({filteredEmployees,loading, deleteEmployee, setEditEmployee})
{
    
    if (loading){
        return <h2>Loading...</h2>
    }


    if (filteredEmployees.length ==0){
        return <h3>No employee found</h3>
    }
    return (
        <>
        <h2>Employee List</h2>

        <table border="1" cellPadding="10">
            <thead>
                <tr>
                    <td>Employee ID</td>
                    <td>Name</td>
                    <td>Email</td>
                    <td>Department</td>
                    <td>Action</td>
                </tr>
            </thead>
            <tbody>
                {
                    filteredEmployees.map((employee)=>(
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.email}</td>
                            <td>{employee.department}</td>
                            <td>
                                <button onClick={()=>deleteEmployee(employee.id)}>Delete</button>
                            </td>
                            <td>
                                <button onClick={()=>setEditEmployee(employee)}>Edit</button>
                            </td>
                        </tr>
                ))}
            </tbody>

        </table>
        </>
    );
}

export default EmployeeList;