-useEffect()
-useEffectEvent()

# Component Life cycle

1)Mount  useEffect(() => {...}, [])
2)Update  useEffect(() => {}, [dependencies])
3)Unmount return () => {...}

# Why useEffectEvent()

const [count, setCount] = useState(0);

useEffect(() => {
  const id = setInterval(() => {
    console.log("Tick :",count);  ------------> This count will not print updated value each time it will print only first val each time
    setCount(c => c + 1);
  }, 1000);

  return () => cleaInterval(id);
}, []);

retun(
  <div><h1>Count : {count}</h1></div> --------> This count will print uptated value correctly each time
)

# use of useEffectEvent

-Timer
-Auto-save
-WebSocket
-API polling