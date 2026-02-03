const items =JSON.parse(localStorage.getItem('todos'))||[]
const InitialStage = {
  name: "todo",
  todos: items || []
}

export default InitialStage;
