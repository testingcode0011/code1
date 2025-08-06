import React from "react";
import Board from "./components/Board";

function App() {
  return (
    <Board stages={["Backlog", "To Do", "Ongoing", "Done"]} />
  );
}

export default App;
