# Custom Hook

-Naming convetion -> use.... e.g useGreeting()
-Custom Hook -> Always return value/functions
-Component -> return HTML

e.g

import { useState } from "react";

export default function useGreeting() {
  const [name, setName] = useState("");;
  const greeting = name ? `Welcome to ${name} !` : "Enter your name";
  return { name, setName, greeting }; -> Always return value/functions
}

//Using this custom hook in component

import useGreeting from "./useGreeting";

function GreetingComponent() {
  const { name, setName, greeting } = useGreeting();

  return (
    <div>
      <input 
        type="text" 
        placeholder="Enter name" 
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h1> { greeting } </h1>
    </div>
  )
}

Benefits

-Reuse logic across multiple components
  ~Fetching data
  ~Managing forms
  ~Toggling values
  ~Handling LocalStorage
  ~Timer logic
  ~Authentication logic

-Keep components clean and small

-Avoid duplicate code

Note :-
-Start with use
-Returns value/functions
-Does not return JSX
-Uses other React Hooks inside it