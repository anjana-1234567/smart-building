import React, { useState } from "react";

function Feedback() {

const [problems, setProblems] = useState([
{ id: 1, problem: "Water leakage in Block A", status: "Solved", feedback: "" },
{ id: 2, problem: "Street light not working", status: "Pending", feedback: "" }
]);

const handleFeedbackChange = (id, value) => {

setProblems(problems.map(p =>
p.id === id ? { ...p, feedback: value } : p
));

};

return (

<div>

<h2>Your Raised Problems</h2>

<table>

<thead>
<tr>
<th>Problem ID</th>
<th>Problem</th>
<th>Status</th>
<th>Feedback</th>
</tr>
</thead>

<tbody>

{problems.map((p) => (

<tr key={p.id}>

<td>{p.id}</td>
<td>{p.problem}</td>
<td>{p.status}</td>

<td>

{p.feedback ? (

p.feedback

) : (

<select
onChange={(e) => handleFeedbackChange(p.id, e.target.value)}
>

<option value="">Select</option>
<option value="Satisfied">Satisfied</option>
<option value="Not Satisfied">Not Satisfied</option>
<option value="Partially Solved">Partially Solved</option>

</select>

)}

</td>

</tr>

))}

</tbody>

</table>

</div>

);

}

export default Feedback;