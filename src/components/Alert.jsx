// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Alert(props) {
    return(
        <div css={css`
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            margin: 15 px;
            border-radius: 10px;
            background: ${props.backgroundColor};
            color: #2b2b2b;
            font-weight: 600;
        `}>
            <img src={props.icon}/>
            <span>{props.label}</span>
        </div>
    )
}

export default Alert;