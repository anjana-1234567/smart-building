import { useState } from "react";
import "./Login.css";

export default function Login({ setRole, setLoggedIn }) {

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRoleState] = useState("");

  function handleLogin(e){
    e.preventDefault();

    if(username && password && role){
      setRole(role);
      setLoggedIn(true);
    }
  }

  return(

    <div className="login-container">

      <div className="login-card">

        <h2>Welcome Back</h2>
        <p>Sign in to access your dashboard</p>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <select
            value={role}
            onChange={(e)=>setRoleState(e.target.value)}
          >
            <option value="">Select Role</option>
            <option value="user">User</option>
            
            <option value="admin">Admin</option>
          </select>

          <button type="submit">Sign In</button>

        </form>

      </div>

    </div>

  );
}