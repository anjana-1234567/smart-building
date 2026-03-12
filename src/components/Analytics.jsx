import { Bar } from "react-chartjs-2";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

export default function Analytics({ problems }) {

const blocks = ["A","B","C","D"];

const solved = blocks.map(block =>
problems.filter(p => p.block === block && p.status === "Solved").length
);

const pending = blocks.map(block =>
problems.filter(p => p.block === block && p.status !== "Solved").length
);

const data = {
labels: blocks,
datasets: [
{
label: "Solved Problems",
data: solved,
backgroundColor: "green"
},
{
label: "Pending Problems",
data: pending,
backgroundColor: "red"
}
]
};

const options = {
responsive: true,
plugins: {
legend: {
position: "top"
},
title: {
display: true,
text: "Block Wise Problem Status"
}
}
};

return(
<div>
<h2>Community Problem Analytics</h2>

<Bar data={data} options={options}/>

</div>
);

}