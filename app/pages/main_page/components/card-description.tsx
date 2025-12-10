
export interface CardDescriptionProps {
  title: string,
  description: Array<string>,
  bacground?: string,
  borderColor?: string
}

export const CardDescription = ({ title, description, bacground, borderColor }: CardDescriptionProps) => {
  return (
    <div style={{
      background: bacground ? bacground : 'linear-gradient(246.99deg, #00E4F0 3.34%, rgba(0, 0, 0, 0) 75.22%)',
      borderRadius: '8px',
      width: '563px',
      height: '277px',
      marginBottom: '12px',
      border: borderColor ? borderColor : '1px solid #00E4F0',

      padding: '12px 21px',
      boxSizing: 'border-box',

    }}>
      <h1 style={{

        fontWeight: 400,
        fontFamily: 'Arial, sans-serif',
        marginTop: 0,
        marginBottom: '39px',
      }}>{title}</h1>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {description.map((desc, index) => (
          <div key={index} style={{
            fontFamily: 'Arial, sans-serif',
            lineHeight: '1.5'
          }}>{desc}</div>
        ))}
      </div>

    </div>
  )
}