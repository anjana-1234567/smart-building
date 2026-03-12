import "./Sidebar.css";

export default function Sidebar({role,setPage,setLoggedIn}){

return(

<div className="sidebar">

<h2>Menu</h2>

<button onClick={()=>setPage("dashboard")}>Dashboard</button>

{role==="user" && (
<button onClick={()=>setPage("report")}>Report Problem</button>
)}

{role==="user" && (
<button onClick={()=>setPage("my")}>My Problems</button>
)}

{role==="user" && (
<button onClick={()=>setPage("buildingmap")}>Building Map</button>
)}

{role==="user" && (
<button onClick={()=>setPage("feedback")}>Feedback</button>
)}

{role==="admin" && (
<button onClick={()=>setPage("technicians")}>Technicians</button>
)}

{role==="admin" && (
<button onClick={()=>setPage("analytics")}>Analytics</button>
)}

<button onClick={()=>setLoggedIn(false)}>Logout</button>

</div>

)

}