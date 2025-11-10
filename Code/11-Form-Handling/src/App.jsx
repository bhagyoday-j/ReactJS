import AdvancedForm from "./AdvancedForm"
import MultiInputForm from "./MultiInputForm"
import SimpleForm from "./SimpleForm"
import UncontrolledForm from "./UncontrolledForm"
import BasicValidationForm from "./BasicValidationForm"


function App() {

  return (
    <>
      <SimpleForm></SimpleForm>
      <br />
      <br />
      <MultiInputForm></MultiInputForm>
      <br />
      <br />
      <AdvancedForm></AdvancedForm>
      <br />
      <br />
      <UncontrolledForm></UncontrolledForm>
      <br />
      <br />
      <BasicValidationForm></BasicValidationForm>
    </>
  )
}

export default App
