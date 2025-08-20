
import { useState } from 'react';
import Button from '../Button/Button';
import TextInput from '../TextInput/TextInput';


function TextInputForm({onSubmit}) {

  const[value, setValue] = useState('');
  

  function handleFormSubmit(event){
    event.preventDefault();
    console.log('Form submitted',value);
    onSubmit?.(value); //if onSubmit is defined, call it with the  value

  }


function handleTextInputChange(event){
  console.log('Text input changed'); console.log(event.target.value);
  setValue(event.target.value); //whenever we type something it will update the value
}



  return (
    <>
      <form className="flex" onSubmit={handleFormSubmit}>

        <div className="mr-2 flex-1">
 <TextInput 
 label={"Enter a word or phrase here"}
 type="password"
 value={value}
 onChange={handleTextInputChange}
  />


  
        </div>

        <div className="flex">
  <Button
  text="ok"
  type="submit"
  
  />  
  </div>
      </form>
    </>
  );
}

export default TextInputForm;
