export default function Profile(){

  const username =
    localStorage.getItem("username") || "User";

  return(

    <div style={{padding:"20px"}}>

      <h2>User Profile</h2>

      <div style={{
        background:"#ecf0f1",
        padding:"20px",
        width:"300px",
        marginTop:"20px"
      }}>

        <p><b>Name:</b> {username}</p>
        <p><b>Role:</b> Resident</p>
        <p><b>Building:</b> Smart Residency</p>

      </div>

    </div>
  );
}