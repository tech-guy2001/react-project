import { useState } from 'react'
import { Chatbot } from 'supersimpledev'

import './Chatinput.css'

function Chatinput({chatmesseges,setchatmesseges}){

    const [inputs,setinput]=useState("")
    function saveinput(event){
   
     setinput(event.target.value)
  
     
    }
    function getmsg(){
   
  
     const response = Chatbot.getResponse(inputs);
    const newmessage=[...chatmesseges,{ msg : inputs,
                 sender : "user",
                  id:"id5"}]
  
     setchatmesseges([...newmessage,{msg :response,
                 sender : "robot",
                  id:"id5"}])
  
                  
    }
  
     return(<div className="chat-box" > <input placeholder="ask question"  onChange={saveinput} size="30" /> <button  onClick={getmsg}  >Sent</button> </div> );
  }





  export default Chatinput
  
  