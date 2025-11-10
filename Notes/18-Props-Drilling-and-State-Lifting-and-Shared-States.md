# Props Drilling -> Parent to Child data transfer

-Parent component :-
  function Parent() {
    return <Child name="Bhayoday"/>;
  }
      
-Child component 1 :-
  function Child1(props) {
    return <h2>Hello, {props.name} !</h2>
  }

-Child component 2 :-
  function Child2({ name }) {
    return<GrandChild name={name}/>;
  }

-GrandChild
  function GrandChild({ name }) {
    return <h2>Hello, {name} !</h2>
  }

when their are multiple components and if we want to change pass data we need to makes changes in all components so new hooks comes in useContext which we will see in next lecture

# State Lifting -> Child to Parent data transfer

-Parent
  const [text, setText] = useState("");
  return <Child onChange={setText}> //here onChange is not an event it just prop

-Child
  function Child({ onChange }) {
    return <input type="text" onChange={ (e) => onChange(e.target.value) }/>;
  }

# Shared State 

-> e.g variable in Parent component, setVariable in ChildA component, display variable in ChildB component

-Parent
  const [count, setCount] = useState(0);
  return (
    <div>
      <ChildA setCount={setCount}/>
      <ChildB count={count}>
    </div>
  )

-ChildA
  function ChildA(props) {
    const handleClick = () => {
      props.setCount(prvCount => prevCount + 1);
    };

    return <button onClick={handleClick}>Increment</button>;
  }

-ChildB
  function ChildB(props) {
    return <h1>Count : {props.count}</h1>;
  }