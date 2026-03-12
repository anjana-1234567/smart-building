import { useState } from "react";

export default function ReportProblem() {
  const [block, setBlock] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const currentUser = localStorage.getItem("username") || "Anonymous";

    // Prepare problem data
    const newProblem = {
      id: Date.now(),
      block: block,
      description: description,
      status: "Pending",
      technician: "Not Assigned",
      date_reported: new Date().toISOString().split("T")[0],
      user: currentUser
    };

    try {
      // Send data to your servlet
      const res = await fetch(
        "http://localhost:8080/SmartBuildingBackend/ProblemServlet",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newProblem),
        }
      );

      if (res.ok) {
        alert("Problem Reported Successfully");
        setBlock("");
        setDescription("");
      } else {
        alert("Error submitting problem!");
      }
    } catch (err) {
      console.error(err);
      alert("Server connection failed!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Report Problem</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Block</label>
          <br />
          <select
            value={block}
            onChange={(e) => setBlock(e.target.value)}
            required
          >
            <option value="">Select Block</option>
            <option value="A">Block A</option>
            <option value="B">Block B</option>
            <option value="C">Block C</option>
            <option value="D">Block D</option>
          </select>
        </div>

        <br />

        <div>
          <label>Description</label>
          <br />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <br />

        <button type="submit">Submit Problem</button>
      </form>
    </div>
  );
}