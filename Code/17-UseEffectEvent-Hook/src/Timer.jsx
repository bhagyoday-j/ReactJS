import { useState, useEffect, useEffectEvent } from 'react'

function Timer() {
  const [count, setCount] = useState(0);

  const onTick = useEffectEvent(() => {
    setCount(c => c + 1);
    console.log(count);
  })

  // Following onTick funtion will print 0 multiple time as count incremented
  // const onTick = () => {   
  //   setCount(c => c + 1);
  //   console.log(count);
  // }

  useEffect(() => {
    const id = setInterval(() => {
      onTick();
    }, 1000)

    return () => clearInterval(id);
  }, [])

  return (
    <div>
      <h1>Count : {count}</h1>
    </div>
  )
}

export default Timer