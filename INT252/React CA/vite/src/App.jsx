import { useState } from "react";
function Report({ data }) {
  return (
    <div>
      <p>Average Marks: {data.average}</p>
      <p>Overall Grade: {data.grade}</p>
    </div>
  );
}
function App() {
  const [mark, setMarks] = useState("");
  const [marksList, setMarksList] = useState([]);
  const [report, setReport] = useState(null);

  const generateReport = () => {
    const total = marksList.reduce((a, b) => a + b, 0);
    const average = (total / marksList.length).toFixed(2);
    let grade = "";
    if (average >= 90) grade = "A";
    else if (average >= 80) grade = "B";
    else if (average >= 70) grade = "C";
    else if (average >= 60) grade = "D";
    else grade = "F";

    setReport({ average, grade });
  };
  return (
    <>
      <h2 class="text-center font-bold text-5xl mt-2">Student Report</h2>
      <div class="flex justify-center space-x-4 mt-4">

        <input class="border-2 text-center rounded-md" placeholder="Enter Marks" value={mark} onChange={(e) => setMarks(e.target.value)}/>

        <button class="border-2 p-2 rounded-md" onClick={()=>{setMarksList([...marksList, Number(mark)]);
          setMarks("");}}>Add</button>
        <button class="border-2 p-2 rounded-md" onClick={generateReport}>Generate Report</button>

      </div>
      <div class="text-center mt-4 border-2 p-4 rounded-md ml-96 mr-96 bg-white">
        Result Appears Below:
        {report && <Report data={report} />}
      </div>
    </>
  );
}
export default App;
