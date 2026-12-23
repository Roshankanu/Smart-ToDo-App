import { useEffect, useState } from "react"
import { useFormik } from 'formik';


 const validate = values => {
   const errors = {};
   if (!values.username) {
     errors.username = 'Username is Required';
   }
   if (!values.reviews) {
     errors.reviews = 'Reviews is Required';
   } 
   return errors;
 };

export default function CommentForm({addNewComments}){

    // let [formdata,setFormdata]=useState({
    //     username:"",
    //     reviews:"",
    //     rating:"5",
    // })

    const formik = useFormik({
     initialValues: {
       username: '',
       reviews:"",
       rating:"5",
     },validate,
     onSubmit: (values,{resetForm}) => {
       addNewComments(values);
       resetForm();
     },
    })


    useEffect(function sideEffect(){
      console.log("this is sideeffect");
      },[]);


    // let handleInput=(event)=>{
    //     setFormdata((curr)=>{
    //         return {...curr,[event.target.name]:event.target.value}
    //     })
    // }

    // let handleSubmit=(event)=>{
    //     event.preventDefault();
    //     console.log(formdata);
    //     addNewComments(formdata);
        
    //     setFormdata({
    //     username:"",
    //     reviews:"",
    //     rating:"",
    // })
    // }

    
    return(
        <>
            <h3>Comments Form</h3>
            <form onSubmit={formik.handleSubmit}>
                <label htmlFor="username">Username:</label> &nbsp; &nbsp;
                <input type="text" placeholder="Enter a username" id="username" value={formik.values.username} onChange={formik.handleChange} name="username"/>
                <br/>
                {formik.errors.username ? <div style={{color:"red"}}>{formik.errors.username}</div> : null}
                <br/>
                <label htmlFor="reviews">Add a review:</label> &nbsp;&nbsp;
                <textarea id="reviews" placeholder="Enter your review..." value={formik.values.reviews} onChange={formik.handleChange} name="reviews"></textarea>
                <br/>
                {formik.errors.reviews ? <div style={{color:"red"}}>{formik.errors.reviews}</div> : null}
                <br/>
                <label htmlFor="rating">Rating:</label>&nbsp;&nbsp;
                <input type="number" placeholder="5" id="rating" min={1} max={5} value={formik.values.rating} onChange={formik.handleChange} name="rating"/>
                <br/>
                {formik.errors.rating ? <div>{formik.errors.rating}</div> : null}
                <br/>
                <button type="submit">Submit</button>
            </form>
        </>
    )
}