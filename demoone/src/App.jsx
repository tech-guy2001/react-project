import { useState } from 'react'
import { Chatbot } from 'supersimpledev'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import robotimg from './assets/robot.jpg'
import './App.css'

import  Chatinput from './components/Chatinput'



// function Chatinput({chatmesseges,setchatmesseges}){

//   const [inputs,setinput]=useState("")
//   function saveinput(event){
 
//    setinput(event.target.value)

   
//   }
//   function getmsg(){
 

//    const response = Chatbot.getResponse(inputs);
//   const newmessage=[...chatmesseges,{ msg : inputs,
//                sender : "user",
//                 id:"id5"}]

//    setchatmesseges([...newmessage,{msg :response,
//                sender : "robot",
//                 id:"id5"}])

                
//   }

//    return(<div className="chat-box" > <input placeholder="ask question"  onChange={saveinput} size="30" /> <button  onClick={getmsg}  >Sent</button> </div> );
// }




 function Message({msg,sender})
{
   return (<div className={sender==='user' ? 'chat-message-user' : 'chat-message-robot'} >{sender==="user" && (  <img src="users.png" width="70"  alt=""/> )}
      <div className="msg-text" > {msg}</div>
       {sender==="robot" && (<img src={robotimg} width="70"  alt=""/> )} 
   </div> );
}


function ChatMessegess({chatmesseges}){
const msgcompontents= chatmesseges.map((msgss)=>{
return(
   <Message  msg={msgss.msg} sender={msgss.sender} />
) 
})
return(<>{msgcompontents}</>);

}

function App() {
 
const [chatmesseges,setchatmesseges]=useState([ 
  {
      msg : "hello chnat",
      sender : "user",
      id : "id1"
  },
  {
      msg : "wellcome to our website",
      sender : "robot",
      id:"id2"
  }
  ,
  {
      msg : "i need one help",
      sender : "user",
      id:"id3"
  },
  {
      msg : "how can i help you",
      sender : "robot",
      id:"id4"
  }
])


 return <>
  <Chatinput chatmesseges={chatmesseges} setchatmesseges={setchatmesseges} /> 
 
  <ChatMessegess  chatmesseges={chatmesseges} />
  </>
}

export default App
