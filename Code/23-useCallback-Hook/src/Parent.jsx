import { useState, useCallback } from 'react'
import Child from './Child';

function Parent() {

  const [count, setCount] = useState(0);

  // const increment = () => {  // when count incremented each time this function will created
  //   setCount((prev) => prev + 1);
  // }

  console.log("Parent render")

  const handleClick = useCallback(() => {
      console.log("Button Clicked");
    },
    []
  )

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Parent Button to Increment</button>
      <p>Count : {count}</p>
      <button onClick={handleClick}>Parent Button</button>
      <Child click={handleClick}></Child>
    </div>
  )
}

export default Parent