/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Button(props) {
    return(
        <button
          css={css`
            padding: 8px 16px;
            border-radius: 4px;
            border: 16px;
            margin: 20px;
            width: 172px;
            height: 50px;
            font-size: 16px;
            color: white;
            background-color: ${props.backgroundColor};
            `}
        >{props.label}</button>
    )
}

export default Button;