export const submitProblem = async (username, problemText) => {
  const response = await fetch("http://localhost:8080/SmartBuildingBackend/ProblemServlet", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ username, problem: problemText })
  });
  return response.json();
};