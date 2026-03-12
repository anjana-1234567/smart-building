function BlockMap({problems}){

const count = (block)=>{
return problems.filter(p=>p.block===block).length
}

return(

<div className="blockmap">

<div className="block">A Block<br/>Issues: {count("A")}</div>
<div className="block">B Block<br/>Issues: {count("B")}</div>
<div className="block">C Block<br/>Issues: {count("C")}</div>
<div className="block">D Block<br/>Issues: {count("D")}</div>

</div>

)

}

export default BlockMap