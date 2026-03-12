import React from "react";

export default function AdminDashboard({ problems, setProblems }) {

function assignTechnician(id, technician){
setProblems(
problems.map(p =>
p.id === id ? { ...p, technician } : p
)
)
}

function setDate(id, date){
setProblems(
problems.map(p =>
p.id === id ? { ...p, date } : p
)
)
}

function changeStatus(id, status){
setProblems(
problems.map(p =>
p.id === id ? { ...p, status } : p
)
)
}

return(

<div>

<h2>Community Problems</h2>

<table border="1" cellPadding="10">

<thead>
<tr>
<th>Block</th>
<th>Room</th>
<th>User</th>
<th>Problem</th>
<th>Technician</th>
<th>Expected Date</th>
<th>Status</th>
<th>Phone</th>
</tr>
</thead>

<tbody>

{problems.map((p)=>(
<tr key={p.id}>

<td>{p.block}</td>
<td>{p.room}</td>
<td>{p.user}</td>
<td>{p.problem}</td>

{/* Technician */}
<td>
{p.technician ? (
p.technician
) : (
<select onChange={(e)=>assignTechnician(p.id,e.target.value)}>
<option>Select</option>
<option>Suresh</option>
<option>Ramesh</option>
<option>Mahesh</option>
</select>
)}
</td>

{/* Date */}
<td>
{p.date ? (
p.date
) : (
<input type="date" onChange={(e)=>setDate(p.id,e.target.value)} />
)}
</td>

{/* Status */}
<td>
{p.status === "Solved" ? (
"Solved"
) : (
<select
value={p.status}
onChange={(e)=>changeStatus(p.id,e.target.value)}
>
<option>Pending</option>
<option>In Progress</option>
<option>Solved</option>
</select>
)}
</td>

<td>{p.phone}</td>

</tr>
))}

</tbody>

</table>

</div>

)

}