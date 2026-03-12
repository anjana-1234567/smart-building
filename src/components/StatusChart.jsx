import {Bar} from "react-chartjs-2"
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js"

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
)

export default function StatusChart({problems}){

const solved =
problems.filter(p=>p.status==="Solved").length

const pending =
problems.filter(p=>p.status==="Pending").length

const data = {

labels:["Solved","Pending"],

datasets:[{

label:"Problems",

data:[solved,pending]

}]

}

return(

<div style={{width:"400px"}}>

<Bar data={data}/>

</div>

)
}