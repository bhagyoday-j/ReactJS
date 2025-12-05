import useToggle from "./hooks/useToggle";

function ToggleTest() {

  const [isOpen, toggleOpen] = useToggle();
  const [isTest, toggleTest] = useToggle();

  return (
    <div>
      <div>
        <button onClick={toggleOpen}>Toggle</button>
        {isOpen && <p>Hello, this visible !</p>}
      </div>
      <div>
        <button onClick={toggleTest}>Toggle</button>
        {isTest && <p>Hello, this visible !</p>}
      </div>
    </div>
  )
}

export default ToggleTest;