import React from "react";

export default function Technicians() {

const technicians = [
{ id:1, name:"Suresh", phone:"9876543210", skill:"Electrical"},
{ id:2, name:"Ramesh", phone:"9123456780", skill:"Plumbing"},
{ id:3, name:"Mahesh", phone:"9001122334", skill:"AC Repair"},
{ id:4, name:"Kiran", phone:"9988776655", skill:"Lift Maintenance"}
];

return (

<div>

<h2>Technicians</h2>

<table border="1" cellPadding="10">

<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Phone</th>
<th>Skill</th>
</tr>
</thead>

<tbody>

{technicians.map((t)=>(
<tr key={t.id}>
<td>{t.id}</td>
<td>{t.name}</td>
<td>{t.phone}</td>
<td>{t.skill}</td>
</tr>
))}

</tbody>

</table>

</div>

);

}