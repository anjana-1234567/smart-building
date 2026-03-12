import "./style.css"

function ProblemCard({problem}){

return(

<div className="problem-card">

<h3>{problem.problem}</h3>

<p>Block: {problem.block}</p>

<p>Room: {problem.room}</p>

<p>Expected Date: {problem.date}</p>

<p className="problem-status">
Status: {problem.status}
</p>

</div>

)

}

export default ProblemCard