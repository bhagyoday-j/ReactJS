import { useLayoutEffect, useState, useRef } from 'react'

function Example1() {

  const BoxRef = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    setHeight(BoxRef.current.clientHeight);
  },[]);
  
  return (
    <>
      <div ref={BoxRef} style={{width:"200px", padding:"20px", background:"#eee"}}>
        Hello World! Measure Me
      </div>
      <p>Height : {height}</p>
    </>
  )
}

export default Example1