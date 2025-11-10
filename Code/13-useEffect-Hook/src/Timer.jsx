import { useState, useEffect } from 'react'

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)

    return () => { // If we not write this return counting will be 0,2,4,.........
      clearInterval(interval)
      console.log("Timer Cleared.")
    }
  }, [])

  return (
    <div>
      <h2>Seconds : {seconds}</h2>
    </div>
  )
}

export default Timer