props.name = "New Name" -> this i not possible in react js so state comes in picture

Props -> immutable, Passed to component, like parameters passed to a function

State -> can be changed, contained inside component, like variable declared in function

# Counter Component

let counter = 0;

function change() {
  counter = counter + 1;
}

return(
  <>
    <h2>Count : {counter}</h2>
    <butto onclick={chang}>Click</button>
  </>
)

in above case count get increament, but on web page it will still show Count : 0 even if we Click button
for this we need to convert counter to state variable

---------------------------------------------------------------------------------------

Normal variable   -> let index = 0;                         ->index = index + 1;
State variable    -> const[index, setIndex] = useState(0);  ->setindex(index + 1);

index - state variable
setIndex - state setter function - update the variable and render the component again
useState - A component's memory useState(0) will do -> index = 0;

useState(false)
useState("Test")
useState(["red", "green", "blue"])
useState({name:"john", age:25})

--------------------------------------------------------------------------------------------
1)import {useState} from 'react';
2)const[index, setIndex] = useState(0);
3)function handleClick() {
    steIndex(index + 1);
  }
4)<button onClick={handleClick}>Click</button>
5)<h2>Count : {index}</h2>
----------------------------------------------------------------------------------------------

# Type of State Management

1) Local State    usseState()
2) Derived State  
3) Global State   useContext(), Redux
4) Server State   useEffect(), React Query
5) URL State      React Router

------------------------------------------------------------------------------------------------

# count component

import { useState } from 'React';

function Counter() {
  const[count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  }

  return(
    <div>
      <h1>Count : {count}</h1>
      <button onClick={increase}>Increases</button>
    </div>
  )
}

export default Counter;