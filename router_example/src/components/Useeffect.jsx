import React, { useEffect } from "react";
function Useeffect(){

    useEffect(()=>{
        console.log("Page Loaded");
    }, []);
    return <><h1>useEffect</h1></>
    }

export default  Useeffect;