import React, { useEffect, useState } from "react";
import "./Form.css";
import { toast, ToastContainer } from "react-toastify";
const Form = () => {
  const [task, setTask] = useState("");
  const [todo, setTodo] = useState([]);

  function handleType(e) {
    // console.log(e.target.value);
    setTask(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTodo([
      ...todo,
      {
        title: task,
        completed: false,
      },
    ]);
    setTask("")
  }

  return (
    <>
      {/* <ToastContainer position="top-right" autoClose={1000}/> */}
      <section>
        <form onSubmit={handleSubmit}>
          <input type="text" value={task} onChange={handleType} />
          <button>
            <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        </form>

        <ul>
          {todo.map((t, i) => (
            <li>
              {t.completed ? (
                <p>
                  <strike>{t.title}</strike>
                </p>
              ) : (
                <p>{t.title}</p>
              )}
              <button>
                <i class="fa-solid fa-check"></i>
              </button>
              <button>
                <i class="fa-solid fa-trash"></i>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};
export default Form;
