"use client"
import { githubData } from "@/app/page";
import { useMemo, useState } from "react";
import { Activity, ActivityCalendar } from "react-activity-calendar";



export default function Calendar({data}:{data:githubData}) {
 const [current,setCurrent] = useState<{date:string,count:number} | null>(null)
 const text = useMemo(()=>{
  if (!current){
    return `${data.total} contributions in 2024`
  }
  return `${current.count} contributions on ${current.date}`
 },[current])

  return (
    <ActivityCalendar
      data={data.data}
      colorScheme="dark"
      totalCount={data.total}
      hideColorLegend={false}
      blockSize={9}
      eventHandlers={{ onMouseEnter: (e) => (activity) => setCurrent(activity),
      onMouseLeave: (e) => (activity) => {
        setCurrent(null)
      }}}
      labels={{
        totalCount: text
      }}
      style={{ overflowX: "hidden", padding: "1rem" }}
    />
  );
}
