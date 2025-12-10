import React, { CSSProperties } from "react"


export interface ButtonProps {
  color?: string,
  backgroundColor?: string,
  text: string,
  onClick?: () => void;
  style?: CSSProperties;
}

export const Button: React.FC<ButtonProps> = (props) => {

  return (
    <button onClick={props.onClick} style={{
      backgroundColor: props.backgroundColor,
      width: '334px',
      height: '36px',
      borderRadius: '30px',
      borderStyle: 'none',
    }}>
      <p
        style={{
          fontSize: '14px',
          fontWeight: 500,
          lineHeight: '140%',
          letterSpacing: '7%'
        }}
      >{props.text}</p>
    </button>
  )

}