# useLayoutEffect

-this is similar to useEffect() only difference is useEffect triger when complete component get rendered, but useLayoutEffect triger before component renders.

When to use useLayoutEffect()
-Used for DOM measurement
-Used for Layout adjustments
-Prevents flicker/jumping

When Should You NOT Use useLayoutEffect()
-API calls & Fetching data
-Event listeners
-Local state updates
-Anything NOT related to DOM measurement or layout

Syntax :-
useLayoutEffect(setup, dependencies?)
-setup        -> function
-dependencies -> optional

1) Run after every Render
   useLayoutEffect(() => {
    console.log("Hello!");
   });

2) Run Once
   useLayoutEffect(() => {
    console.log("Hello!");
   })

3) Run with Dependency
   useLayoutEffect(() => {
    console.log("Hello!");
   }, [count]);

