import Parent from './Parent'
import WithoutUseMemo from './WithoutUseMemo'
import WithUseMemo from './WithUseMemo'

function App() {

  return (
    <>
      <WithoutUseMemo></WithoutUseMemo>
      <WithUseMemo></WithUseMemo>
      <Parent></Parent>
    </>
  )
}

export default App
