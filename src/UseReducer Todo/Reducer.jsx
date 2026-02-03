

function Reducer (state,action){
    switch(action.type){
    case "ADD":{
        return{
            ...state,
        todos:[...state.todos,{id:Date.now(),value:action.payload}]
        }
    }

     case "EDIT":{
        return{
            ...state,
        todos:state.todos.map((ele)=>ele.id == action.payload.id?{...ele,value:action.payload.value}:ele)
        }
    }

    case "DELETE":{
        return{
            ...state,
            todos:state.todos.filter((todo)=>todo.id !== action.payload)
        }
    }

    case "RESET":{
        return{
             name:"todo",
             todos:[]
                    }   
        }
    

        default:{
            return state
        }


     }
    }


export default Reducer