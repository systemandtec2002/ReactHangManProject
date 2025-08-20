
import TextInputForm from './components/TextInputForm/TextInputForm'

function App(){
  return (
    <div>
      <TextInputForm onSubmit={(value) => console.log('value coming from the hidden form is',value)}/>
    </div>
  );
}

export default App;



