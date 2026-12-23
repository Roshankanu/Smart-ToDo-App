import { useState } from "react"
import "./Comment.css"
import CommentForm from "./CommentForm"

export default function Comment(){
    let [comments,setComments]=useState([{
        username:"@RK",
        reviews:"Very Good!",
        rating:"4",
    },])
    let addNewComments=(comments)=>{
        setComments((currComments)=>
            [...currComments,comments]
        )}
    return(
        <>
            <h3>All Comments</h3>
            
            {comments.map((comment,idx)=>
                <div className="Comment" key={idx}>
                    <span>{comment.reviews}</span>
                    <span>(rating:{comment.rating})</span>
                    <p>-{comment.username}</p>
                </div>
            )}
            
            <hr/>
            <CommentForm addNewComments={addNewComments} />
        </>
    )
}