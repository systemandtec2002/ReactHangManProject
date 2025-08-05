import "./App.css";
import Button from "./components/Button/Button";

function App() {
  return (
    <>
    <h1>hello world</h1>
      <Button text="primary" buttonType="submit" styleType="primary" 
      onClickHandler={() => console.log("primary click")}
      />


      <Button 
      text="secondary" 
      buttonType="button" 
      styleType="secondary" 
      onClickHandler={() => console.log("secondary click")}
      />

      <Button 
      text="warning" 
      buttonType="button" 
      styleType="warning" 
      onClickHandler={() => console.log("warning click")}
      />

      <Button 
      text="error" 
      buttonType="button" 
      styleType="error" 
      onClickHandler={() => console.log("error click")}
      />


      
     
    </>
  );
}

export default App;
