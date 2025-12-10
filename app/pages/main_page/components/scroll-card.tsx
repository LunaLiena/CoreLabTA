
export interface ScrollCardProps {
  headerCompanyName: string,
  headerCompanyOwner: string,
  jobTitle: Array<string>,
  cardDescription: Array<string>
}

export const ScrollCard = ({ headerCompanyName, headerCompanyOwner, jobTitle, cardDescription }: ScrollCardProps) => {
  return (
    <div style={{
      width: '563px',
      height: '360px',
      borderRadius: '16px',
      background: 'linear-gradient(246.99deg, #00E4F0 3.34%, rgba(0, 0, 0, 0) 75.22%)',
      justifyContent: 'center',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
      border: '#00E4F0 1px solid',
    }}>

      <div style={{ display: 'flex', }}>
        <div style={{
          fontSize: '12px',
          width: '126px',
          height: '76px',
          lineHeight: '19px',
          letterSpacing: '5%',
          color: ' #00E4F0',
          marginLeft: '24px',
          marginTop: '24px',
          fontFamily: 'Arial, sans-serif'

        }}>
          <p style={{ textTransform: 'uppercase' }}>{headerCompanyName}</p>
          <p style={{ textTransform: 'capitalize' }}>{headerCompanyOwner}</p>
        </div>
        <div style={{
          marginTop: '24px',

        }}>
          <p>
            {jobTitle.map((title, index) => (
              <span key={index}>
                {title}
                <br />
              </span>
            ))}
          </p>
        </div>
      </div>

      <div style={{
        marginLeft: '24px',

      }}>
        {cardDescription.map((paragraph, index) => (
          <p key={index} style={{
            fontFamily: 'Arial, sans-serif'
          }}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );

}

