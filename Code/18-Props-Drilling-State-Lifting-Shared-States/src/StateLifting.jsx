import { useState } from 'react'

function Parent() {
  const [text, setText] = useState("")

  return (
    <div>
      <InputBox onChange={setText}></InputBox>
      <h3>Typed : {text}</h3>
    </div>
  )
}

function InputBox({ onChange }) {
  return <input type="text" onChange={(e) => onChange(e.target.value)} />
}

function StateLifting() {
  return (
    <>
      <h1>State Lifting</h1>
      <Parent></Parent>
    </>
  )
}

export default StateLifting