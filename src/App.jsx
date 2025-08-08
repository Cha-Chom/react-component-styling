/** @jsxImportSource @emotion/react */
import "./App.css";
import Button from "./components/Button";
import { css } from '@emotion/react';
import Alert from "./components/Alert";
import frownIcon from "./assets/frown.png";
import alertTriangle from "./assets/alert-triangle.png";
import alertCircle from "./assets/alert-circle.png";
import checkCircle from "./assets/check-circle.png";

function App() {
  return (
    <div className="App">
      <div className="button-components-section" css = {css`
               display: flex;
               flex-direction: column;
               alignItems: center; 
               gap: 20px;
          `}>
        <div>
          <span>Primary</span>
          <Button backgroundColor="#074ee8" label="Large"/>
        </div>
        <div>
          <span>Secondary</span>
          <Button backgroundColor="#07a4e8" label="Large"/>
        </div>
      </div>
      <hr />
      <div className="alert-components-section" css={css`
           display: flex;
           flex-direction: column;
           gap: 20px;
        `}>
        {/* Render ตัว Alert 4 แบบ */}
        <Alert backgroundColor="#ffa9a9" icon={frownIcon}  label="This is error alert box"/>
        <Alert backgroundColor="#fbd4ad" icon={alertTriangle} label="This is error alert box"/>
        <Alert backgroundColor="#fef3cd" icon={alertCircle} label="This is error alert box"/>
        <Alert backgroundColor="#c8ead1" icon={checkCircle} label="This is error alert box"/>
      </div>
    </div>
  );
}

export default App;
