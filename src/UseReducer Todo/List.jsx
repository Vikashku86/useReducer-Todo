import React from "react";

const List = ({ todos, dispatch, setText, setEditid }) => {
  return (
    <div className="list">
      {todos.length === 0 ? (
        <p className="empty">No todos yet 👀</p>
      ) : (
        todos.map((ele) => {
          return (
            <div className="todo" key={ele.id}>
              <span className="todoText">{ele.value}</span>

              <div className="actions">
                <button
                  className="btn danger"
                  onClick={() =>
                    dispatch({
                      type: "DELETE",
                      payload: ele.id,
                    })
                  }
                >
                  Delete
                </button>

                <button
                  className="btn warning"
                  onClick={() => {
                    setText(ele.value);
                    setEditid(ele.id);
                  }}
                >
                  Edit
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default List;
