import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Text() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [sum, setSum] = useState(null);
  const navigate = useNavigate();

  const handleAdd = () => {
    setSum(Number(num1) + Number(num2));
  };

  return (
    <div className="page">
      <h2>Add Two Numbers</h2>
      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
      {sum !== null && <div className="output-box">Sum: {sum}</div>}

      <br />
      {/* Go back with Link */}
      <Link to="/">
        <button>Go Back (Link)</button>
      </Link>

      {/* Go back using navigate */}
      <button onClick={() => navigate("/App.jsx")}>Go Back (Navigate)</button>
    </div>
  );
}
