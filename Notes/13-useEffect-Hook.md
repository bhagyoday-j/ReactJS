# ReactJS Hooks
-useState() -> allredy done
-useRef() -> allredy done
-useEffect()

# useEffect

-If we want to make a function such that, when a component is get render function inside it will automaticaly runs
-useEffect automaticaly runs when component returns html

Why we use useEffect() ? -> Side effects
-Fetching data from an API
-Updating the DOM manually
-Subscribing/unsubscribing to events
-Setting up timers(e.g setInterval, setTimeout)


Syntax : -

useEffect(setup, depindencies?)
setup -> functions
depindencies? -> when we want to run

1) Run after every Render
    useEffect(() => {
      console.log("Hello");
    });

2) Run Once -> first time
    useEffect(() => {
      console.log("Hello);
    }, []);

3) Run with Dependency
    useEffect(() => {
      console.log("Hello");
    }, [count]); -> here count is state variable or probs , when first time component renders it will run and whent value of count changes then also it will runs, [name, count]


----------------------------------------------------------------------------
e.g.
import { useState, useEffect } from 'react'

function First() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Hello");
    document.title = `Count : ${count}` // useEffect is also use to make change in other components of html
  }, [count])

  return (
    <div>
      <h2>Count : {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

export default First

-----------------------------------------------------------------

# StricMode: -

 <StrictMode>
 </StrictMode>

 -Detect unsafe lifecycles - Finds problemtic old patterns
 -Double-run effects - Exposes side effects that aren't cleaned
 -Warn deprecated APIs - Alerts you about outdated React code
 -Prepares for future React versions - Ensures your app will stay compatible
 -Development-only - No effect in production build

 Clenup Funtion 

 useEffect(() => {
  return () => {

  };
 }, [dependencies]);

 Purpose :
 -Clearing timers.
 -Unsubscribing from streams or APIs.
 -Removing event listeners.

