import { useState } from "react";
import Display from "./Display";
import ButtonGrid from "./ButtonGrid";
import History from "./History";

function Calculator() {
  const [display, setDisplay] = useState("");
  const [history, setHistory] = useState([]);

  const handleButtonClick = (value) => {
    if (value === "C") {
      setDisplay("");
    } 

    else if (value === "⌫") {
      setDisplay(display.slice(0, -1));
    } 

    else if (value === "=") {
    try {
        let expression = display
        .replace(/²/g, "**2")
        .replace(/³/g, "**3");

        const result = eval(expression);

        setDisplay(result);

        // 🔥 save to backend
        fetch("http://localhost:5000/save", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            expression,
            result
        })
        });

        // 🔥 update local history UI also
        setHistory(prev => [
        ...prev,
        `${display} = ${result}`
        ]);

    } catch {
        setDisplay("Error");
    }
    }

    else if (value === "x²") {
      setDisplay(display + "²");
    } 
    else if (value === "x³") {
      setDisplay(display + "³");
    } 
    else {
      setDisplay(display + value);
    }
  };

  return (
    <div className="calculator">
      <Display value={display} />
      <ButtonGrid onButtonClick={handleButtonClick} />
      <History history={history} />
    </div>
  );
}

export default Calculator;