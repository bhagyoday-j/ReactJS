same use like useState

# useState ->  const[state, setState] = useState(initialState);
-Use for simple values, calculations


# useReducer
-Use for complex variables , Arrays, Objects

const[state, dispatch] = useReducer(reducer, initialArg);

-state -> state variable
-reducer -> State setter function, we pass old value in reducer function and it will return new value
            function reducer(state, action) {
              switch(action.type) {
                case "increment":
                case "decrement":
              }
            }
-initialArg -> Array or Object

-dispatch
  dispatch({ type:"increment" })
  dispatch({ type:"decrement" })