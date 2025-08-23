

import TextInputFormContainer from './components/TextInputForm/TextInputFormContainer';

function App(){
  return (
    <div>
      <TextInputFormContainer onSubmit={(value) => console.log('value coming from the hidden form is',value)}/>
    </div>
  );
}

export default App;



