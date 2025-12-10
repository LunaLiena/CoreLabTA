import { ReactNode } from "react"

export interface CardProperties {
  iconAttribute: ReactNode,
  text: string,
}

export const Card: React.FC<CardProperties> = (props) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'space-between',

      textAlign: 'left',
      padding: '20px',
      borderRadius: '8px',
      background: 'linear-gradient(246.99deg, #00E4F0 3.34%, rgba(0, 0, 0, 0) 75.22%)', // Используем background вместо backgroundColor
      width: '448px',
      height: '220px',
    }}>
      <div style={{
      }}>
        {props.iconAttribute}
      </div>

      <p style={{
        fontWeight: 600,
        fontSize: "20px",
        fontFamily: 'Grato Grotesk, Arial'
      }}>{props.text}</p>
    </div>
  )
}