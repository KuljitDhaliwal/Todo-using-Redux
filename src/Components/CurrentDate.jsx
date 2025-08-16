import React, { useEffect, useState } from "react"

export const CurrentDate = () =>{
    const [currentDate, setCurrentDate] = useState();
    useEffect(()=>{
        const today = new Date();
        const date = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`
        setCurrentDate(date);
        console.log(new Date());
    },[])
    return(
        <>
            <b>{currentDate}</b>
        </>
    )
}

