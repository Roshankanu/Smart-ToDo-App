import { useEffect, useState } from "react";

export default function Joker(){
    let URL="https://official-joke-api.appspot.com/random_joke";
    let[joke,setJoke]=useState({})
    let getNewJokes=async()=>{
       let responseJoke=await fetch(URL);
       let jsonResponse=await responseJoke.json();
       console.log(jsonResponse);
       setJoke({ setup:jsonResponse.setup, punchline:jsonResponse.punchline})
       }

       useEffect(()=>{
        async function getFirstJoke() {
       let responseJoke=await fetch(URL);
       let jsonResponse=await responseJoke.json();
       console.log(jsonResponse);
       setJoke({ setup:jsonResponse.setup, punchline:jsonResponse.punchline}) 
       } getFirstJoke()
    },
       
        [])

    
    return(
        <>
            <h3>Joke!.</h3>
            <h5>{joke.setup}</h5>
            <h5>{joke.punchline}</h5>
            <button onClick={getNewJokes}>Get Joke</button>
        </>
    )
}