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