import { useEffect, useState } from "react";

export default function MyProblems() {

  const [myProblems, setMyProblems] = useState([]);

  useEffect(() => {

    const allProblems =
      JSON.parse(localStorage.getItem("problems")) || [];

    // get logged in user
    const currentUser =
      localStorage.getItem("username") ||
      localStorage.getItem("user");

    // filter problems reported by this user
    const filteredProblems = allProblems.filter(
      (problem) =>
        problem.user === currentUser ||
        problem.username === currentUser
    );

    setMyProblems(filteredProblems);

  }, []);

  return (
    <div style={{ padding: "20px" }}>

      <h2>My Reported Problems</h2>

      <table
        border="1"
        width="100%"
        style={{ marginTop: "20px", textAlign: "center" }}
      >

        <thead>
          <tr>
            <th>ID</th>
            <th>Block</th>
            <th>Description</th>
            <th>Status</th>
            <th>Technician</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {myProblems.length === 0 ? (
            <tr>
              <td colSpan="6">
                No problems reported by you
              </td>
            </tr>
          ) : (

            myProblems.map((problem) => (
              <tr key={problem.id}>
                <td>{problem.id}</td>
                <td>{problem.block}</td>
                <td>{problem.description}</td>
                <td>{problem.status}</td>
                <td>{problem.technician}</td>
                <td>{problem.date}</td>
              </tr>
            ))

          )}

        </tbody>

      </table>

    </div>
  );
}