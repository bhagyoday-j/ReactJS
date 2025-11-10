In normal JS

<input type="text" id="name"/>

let name = document.querySelector("#name").value;
console.log(name)

---------------------------------------------------------------------

In jsx

1) Controlled Components -> When variable changes it reload complete component in which this variable is decleared
  -const[name, setName] = useState("");
  -const[email, setEmail] = useState("");

2) Uncontrolled Components -> Not reload, this is like normal variables in JS
  -const nameRef = useRef();
  -const emailRef = useRef();

  <input type="text" ref={nameRef}/>
  <input type="email" ref={emailRef}/>