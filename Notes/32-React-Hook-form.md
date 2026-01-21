# Form Handling

=> React Hook form -> 3rd party library for form handling
-Form State Mangement
-Form Submission
-Form Validation

Benifits
-Extremely High Preformance -> useRef()
-Minimal Re-renders
-Clean and Minimal Code
-very small bundle size
-Powerful validation system (Zod / Yup)
-Easy integraion with UI libraries (Material UI, Ant Design, Chakra UI)
-Advanced Form control
-Scales Well for Large Applications
-Great for API-Driven Forms
-Built for Modern React

const [email, setEmail] = useState(""); ❌
<input {...register( "email" ) }/>      ✔️


# Dev tool for testing of react hook form 
on npm - @hookform/devtools -> only for testing

-npm i @hookform/devtools
