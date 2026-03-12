import { useState } from "react";
import "./App.css";

import Login from "./components/Login";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import MyProblems from "./components/MyProblems";
import ReportProblem from "./components/ReportProblem";
import Feedback from "./components/Feedback";
import AdminDashboard from "./components/AdminDashboard";
import Analytics from "./components/Analytics";
import Technicians from "./components/Technicians";
import BuildingMap from "./components/BuildingMap";

import { problemsData } from "./data/problems";

export default function App() {

const [role,setRole] = useState("");
const [loggedIn,setLoggedIn] = useState(false);
const [page,setPage] = useState("dashboard");

const [problems,setProblems] = useState(problemsData);

const currentUser = "Anjana";


function addProblem(block,room,problem){

setProblems([
...problems,
{
id: Date.now(),
block,
room,
user: currentUser,
problem,
status: "Pending",
technician: "",
phone: "",
date: ""
}
])

}


if(!loggedIn){
return <Login setRole={setRole} setLoggedIn={setLoggedIn}/>
}


return(

<div className="container">

<Sidebar role={role} setPage={setPage} setLoggedIn={setLoggedIn}/>

<div className="main">


{/* USER DASHBOARD */}
{role==="user" && page==="dashboard" &&
<Dashboard problems={problems}/>
}


{/* REPORT PROBLEM */}
{role==="user" && page==="report" &&
<ReportProblem addProblem={addProblem}/>
}


{/* MY PROBLEMS */}
{role==="user" && page==="my" &&
<MyProblems problems={problems} currentUser={currentUser}/>
}


{/* BUILDING MAP */}
{role==="user" && page==="buildingmap" &&
<BuildingMap problems={problems}/>
}


{/* FEEDBACK */}
{role==="user" && page==="feedback" &&
<Feedback problems={problems} currentUser={currentUser}/>
}


{/* PRESIDENT / ADMIN DASHBOARD */}
{role==="admin" && page==="dashboard" &&
<AdminDashboard problems={problems} setProblems={setProblems}/>
}


{/* ANALYTICS */}
{role==="admin" && page==="analytics" &&
<Analytics problems={problems}/>
}


{/* TECHNICIANS */}
{role==="admin" && page==="technicians" &&
<Technicians/>
}


</div>

</div>

)

}