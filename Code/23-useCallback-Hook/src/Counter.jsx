import { useState, useCallback } from 'react'

function Counter() {

  const [count, setCount] = useState(0);

  // const increment = () => {  // when count incremented each time this function will created
  //   setCount((prev) => prev + 1);
  // }

  const increment = useCallback(() => {
      setCount((prev) => prev + 1);
    },
    []
  )

  return (
    <div>
      <button onClick={increment}>Increase</button>
      <p>Count : {count}</p>
    </div>
  )
}

export default Counter