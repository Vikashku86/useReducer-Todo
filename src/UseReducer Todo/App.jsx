import React, { useEffect, useReducer, useState } from "react";
import Reducer from "./Reducer";
import InitialStage from "./InitialStage";
import List from "./List";
import "./App.css";

const App = () => {
  const [text, setText] = useState("");
  const [editid, setEditid] = useState(null);
  const [state, dispatch] = useReducer(Reducer, InitialStage);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(state.todos));
  }, [state.todos]);

  function handle() {
    if (text.trim() === "") return;

    if (editid) {
      dispatch({
        type: "EDIT",
        payload: { id: editid, value: text },
      });
    } else {
      dispatch({
        type: "ADD",
        payload: text,
      });
    }

    setText("");
    setEditid(null);
  }

  return (
    <div className="app">
      <div className="card">
        <h2 className="title">useReducer Todo</h2>

        <div className="inputRow">
          <input
            className="input"
            value={text}
            type="text"
            placeholder="Type your todo..."
            onKeyDown={(e) => {
              if (e.key === "Enter") handle();
            }}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="btn primary" onClick={handle}>
            {editid ? "Update" : "Add"}
          </button>
          <button
            className="btn ghost"
            onClick={() => dispatch({ type: "RESET" })}
          >
            Reset
          </button>
        </div>

        <List
          setEditid={setEditid}
          setText={setText}
          todos={state.todos}
          dispatch={dispatch}
        />
      </div>
    </div>
  );
};

export default App;
