"use client"
import { githubData } from "@/app/page";
import { useMemo, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";



export default function Calendar({data,total}:{data:githubData,total:number}) {
 const [current,setCurrent] = useState<{date:string,count:number} | null>(null)
 const text = useMemo(()=>{
  if (!current){
    return `${total} contributions in 2025`
  }
  return `${current.count} contributions on ${current.date}`
 },[current])


  return (
    <ActivityCalendar
      data={data.contributions}
      colorScheme="dark"
      totalCount={total}
      hideColorLegend={false}
      blockSize={9}
      eventHandlers={{ onMouseEnter: (e) => (activity) => setCurrent(activity),
      onMouseLeave: (e) => (activity) => {
        setCurrent(null)
      }}}
      labels={{
        totalCount: text,
      }}
      style={{ overflowX: "hidden", padding: "1rem" }}
    />
  );
}
