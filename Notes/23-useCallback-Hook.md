# useCallback()

-useMemo()      -> memoizes values
-useCallback()  -> memoizes function


# Component 

const [counter, setCounter] = useState(0);

function Test() { // Normal function which will create every time when component ger rerender -> less efficient
  ...code;
}

const Test = useCallback(() => { // This is function created when depndencys changes -> make websites more faster
    ...function code
  },
  [dependency1, dependency2, ..] //dependencys are state variable, props , etc
);

return (
  <>
    <button onClick={Test}>Click</button>
    <Child click={Test}/>
  </>
)

Benefits of useCallback() Hook
-Performance Optimization
-Preventing unnecessary re-renders React.memo
-Stable function References useEffect()

Real life e.g
-Use to fatch API at one time

Note:-Do not use it more time, becaue it require more memory, if user devise has less RAM it not good 