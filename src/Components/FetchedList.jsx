import { useSelector } from "react-redux"
import { ListCard } from "./ListCard"
import { useEffect, useState } from "react"
export const FetchedList = () =>{
    const listData = useSelector((state)=>state.addList.list);
    return(
        <>   
            {listData.length !== 0 && (
                <div className="w-full flex flex-wrap gap-3">
                    {listData.map((list, key)=>{
                        return <ListCard key={key} list={list}/>
                    })}
                </div>
            )}     
        </>
    )
}