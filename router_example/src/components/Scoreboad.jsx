import { useState,useEffect } from 'react'
function  Scoreboad(){
const [score,setscore]=useState(0);
const [ball,setball]=useState(0);
const [over,setover]=useState(0);


function addscore(s){
    setscore(score+s)
    setball(ball+1)

}


useEffect(() => {

    if(ball>6)
    {
     setover(over+1)
     setball(0)
    }
    {
        console.log("over is not finshed")
    }
   
  },[ball]);



    return <>
    <h1>nnadha</h1>
    <h1>Score card</h1>
    <h2>run: {score}</h2>
    <h2>balls: {ball}</h2>
    <h2>over: {over}</h2>
    
    <button onClick={() => addscore(1)}>1</button>
<button onClick={() => addscore(2)}>2</button>
<button onClick={() => addscore(3)}>3</button>
<button onClick={() => addscore(4)}>4</button>
<button onClick={() => addscore(6)}>6</button>
    {/* <button  onClick={wicket_count()}>wicket</button> */}
    </>

}



export default  Scoreboad;