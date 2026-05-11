import Button from "./Button";

function ButtonGrid({ onButtonClick }) {
  const buttons = [
    "1", "2", "3", "+", "x²",
    "4", "5", "6", "-", "x³",
    "7", "8", "9", "*", "⌫",
    "C", "0", ".", "/", "="
  ];

  return (
    <div className="buttons">
      {buttons.map((btn, index) => (
        <Button
          key={index}
          label={btn}
          onClick={onButtonClick}
        />
      ))}
    </div>
  );
}

export default ButtonGrid;