import { useState } from "react";

function ToggleExample() {
  const [showItems, setShowItems] = useState(false);

  const handleToggleItems = () => {
    console.log("handleToggleItems called");
    setShowItems(!showItems); // toggle ON/OFF
  };

  return (
    <div>
      <button onClick={handleToggleItems}>
        {showItems ? "Hide Items" : "Show Items"}
      </button>

      {showItems && (
        <ul>
          <li>🍎 Apple</li>
          <li>🍌 Banana</li>
          <li>🍇 Grapes</li>
        </ul>
      )}
    </div>
  );
}

export default ToggleExample;
