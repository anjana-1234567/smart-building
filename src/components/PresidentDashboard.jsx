import React from "react";

function PresidentDashboard() {
  return (
    <div style={{padding:"20px"}}>
      <h1>Community Problems</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Problem</th>
            <th>Location</th>
            <th>Status</th>
          </tr>
        </thead>
<tbody>
{problems.map((p) => (
<tr key={p.id}>
<td>{p.block}</td>
<td>{p.room}</td>
<td>{p.user}</td>
<td>{p.problem}</td>

<td>
<select>
<option>Assign Technician</option>
<option>Suresh</option>
<option>Ramesh</option>
<option>Mahesh</option>
</select>
</td>

<td>
<input type="date" />
</td>

<td>
<select defaultValue={p.status}>
<option>Pending</option>
<option>In Progress</option>
<option>Solved</option>
</select>
</td>

<td>{p.phone}</td>

</tr>
))}
</tbody>
      </table>
    </div>
  );
}

export default PresidentDashboard;