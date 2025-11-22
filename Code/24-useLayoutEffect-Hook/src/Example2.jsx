import { useEffect, useLayoutEffect, useRef } from 'react'

function Example2() {

  const BoxRef = useRef(null);

  useLayoutEffect(() => {
    const el = BoxRef.current;

    const width = el.offsetWidth;

    el.style.transform = `translateX(${width}px)`
  },[]);
  
  return (
    <>
      <div ref={BoxRef} 
        style={{
          padding:"30px", 
          background:"#9ee2f3ff",
          transition:"3s"
        }}>
        Animated Box
      </div>
    </>
  )
}

export default Example2