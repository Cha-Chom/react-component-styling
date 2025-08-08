/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import "./App.css";

import Button from "./components/Button";
import Alert from "./components/Alert";
import frownIcon from "./assets/frown.png";
import alertTriangle from "./assets/alert-triangle.png";
import alertCircle from "./assets/alert-circle.png";
import checkCircle from "./assets/check-circle.png";

function App() {
  return (
    <div className="App">

    {/* Render ตัว Button 2 แบบ */}
    <div className="button-components-section" css={css`
        display: flex;
        flex-direction: column;
        align-items: center; 
        gap: 20px;
      `}>
      {/* Button 1*/}
        <div css={css`
          display: flex;
          justify-content: space-between;
          align-items: center; 
          width: 100%;
          max-width: 400px;
        `}>
    
      <span>Primary</span>
      <Button backgroundColor="#074ee8" label="Large" />
      </div>

      {/* Button 2*/}
        <div css={css`
          display: flex;
          justify-content: space-between;
          align-items: center; 
          width: 100%;
          max-width: 400px;
        `}>
      
      <span>Secondary</span>
      <Button backgroundColor="#07a4e8" label="Large" />
      </div>
    </div>

      <hr />
        
        {/* Render ตัว Alert 4 แบบ */}
        <div className="alert-components-section" css={css`
           display: flex;
           flex-direction: column;
           gap: 20px;
        `}>
        <Alert backgroundColor="#F9C8C8" icon={frownIcon}  label="This is error alert box"/>
        <Alert backgroundColor="#F9D9C8" icon={alertTriangle} label="This is warning alert box"/>
        <Alert backgroundColor="#F9EBC8" icon={alertCircle} label="This is info alert box"/>
        <Alert backgroundColor="#CEF7CD" icon={checkCircle} label="This is success alert box"/>
    </div>
    </div>
  );
}

export default App;
