

import { Route, Routes } from 'react-router-dom';

import PlayGame from './Pages/PlayGame/PlayGame';
import StartGame from './Pages/StartGame/StartGame';

function App(){
  return (
  
<>
<div>Navbar</div>
 <Routes>

      <Route path="/play" element={<PlayGame />} />
          <Route path="/start" element={<StartGame/>} />
           <Route path="*" element={<div>not found</div>} />
            
    </Routes>
</>
   
   
  );
}

export default App;



