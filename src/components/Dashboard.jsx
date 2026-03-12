export default function Dashboard({problems}){

return(

<div>

<h2>Community Problems</h2>

<table>

<thead>

<tr>

<th>Block</th>
<th>Room</th>
<th>User</th>
<th>Problem</th>
<th>Status</th>
<th>Technician</th>
<th>Phone</th>
<th>Date</th>

</tr>

</thead>

<tbody>

{problems.map((p)=>(

<tr key={p.id}>

<td>{p.block}</td>
<td>{p.room}</td>
<td>{p.user}</td>
<td>{p.problem}</td>
<td>{p.status}</td>
<td>{p.technician || "-"}</td>
<td>{p.phone || "-"}</td>
<td>{p.date || "-"}</td>

</tr>

))}

</tbody>

</table>

</div>

)

}