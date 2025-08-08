/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Alert(props) {
    return (
      <div css={css`
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        margin: 15px;
        border-radius: 10px;
        background: ${props.backgroundColor};
        color: #2b2b2b;
        width: 650px;
        height: 60px;
      `}>
        <img
          src={props.icon}
          alt="alert icon"
          css={css`
            width: 24px;
            height: 24px;
          `}
        />
        <span css={css`
          font-family: 'Kanit', sans-serif;
          font-weight: 700;
          font-size: 20px;
        `}>
          {props.label}
        </span>
      </div>
    );
  }

export default Alert;
