// container component for TextInputForm
import { useState } from "react";
import TextInputForm from "./TextInputForm";


function TextInputFormContainer({onSubmit}) {
   const [value, setValue] = useState("");
  const [inputType, setInputType] = useState("password");

  function handleFormSubmit(event) {
    event.preventDefault();
    console.log("Form submitted", value);
    onSubmit?.(value); //if onSubmit is defined, call it with the  value
  }

  function handleTextInputChange(event) {
    console.log("Text input changed");
    console.log(event.target.value);
    setValue(event.target.value); //whenever we type something it will update the value
  }
  return (
    // calling presentation layer
    <TextInputForm
      handleFormSubmit={handleFormSubmit}
      handleTextInputChange={handleTextInputChange}
      inputType={inputType}
      value={value}
      setInputType={setInputType}
    />
  );
}


export default TextInputFormContainer