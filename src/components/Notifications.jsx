import { useEffect, useState } from "react";

export default function Notifications(){

  const [notifications,setNotifications] = useState([]);

  useEffect(()=>{

    const problems =
      JSON.parse(localStorage.getItem("problems")) || [];

    const solved = problems.filter(
      p => p.status === "Solved"
    );

    setNotifications(solved);

  },[]);

  return(

    <div style={{padding:"20px"}}>

      <h2>Notifications</h2>

      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (

        notifications.map((p)=>(
          <div
            key={p.id}
            style={{
              background:"#ecf0f1",
              padding:"10px",
              marginTop:"10px"
            }}
          >
            Problem in Block {p.block} is solved by {p.technician}
          </div>
        ))

      )}

    </div>
  );
}