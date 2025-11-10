import { useState } from 'react'

function Parent() {
  const [text, setText] = useState("")

  return (
    <div>
      <InputBox onChange={setText}></InputBox>
      {/* <h3>Typed : {text}</h3> */}
      <Display value={text}></Display>
    </div>
  )
}

function InputBox({ onChange }) {
  return <input type="text" onChange={(e) => onChange(e.target.value)} />
}

function Display({ value }) {
  return <h3>Typed : {value}</h3>
}

function StateLifting() {
  return (
    <>
      <h1>Shred State</h1>
      <Parent></Parent>
    </>
  )
}

export default StateLifting