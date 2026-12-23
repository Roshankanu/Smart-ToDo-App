import { useState } from "react"

export default function Form(){
    let [formdata,setFormData]=useState({
        fullName:"",
        userName:"",
        password:"",
    });
    let handleInputData=(event)=>{
        let fieldName=event.target.name;
        let fieldValue=event.target.value;
        setFormData((curr)=>{
            // curr[fieldName]=fieldValue;
            return {...curr,[fieldName]:fieldValue};
        })
    }
    let handleSubmit=(event)=>{
        event.preventDefault();
        console.log(formdata);
        
        setFormData({
        fullName:"",
        userName:"",
        password:"",
    });
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="fullName">Full Name:</label> &nbsp; &nbsp;
                <input placeholder="Enter FullName" type="text" value={formdata.fullName} onChange={handleInputData} id="fullName" name="fullName"></input>
                <br/><br/>
                <label htmlFor="userName">userName:</label> &nbsp; &nbsp;
                <input placeholder="Enter userName" type="text" value={formdata.userName} onChange={handleInputData} id="userName" name="userName"></input>
                <br/><br/>
                <label htmlFor="password">Password::</label> &nbsp; &nbsp;
                <input placeholder="Enter Password" type="password" value={formdata.password} onChange={handleInputData} id="password" name="password"></input>
                <br/><br/>
                <button>Submit</button>
            </form>
        </>
    )
}