
export interface CardInfoProps {
  onClick?: () => void,

}


export const CardInfo = ({ onClick }: CardInfoProps) => {
  return (
    <div style={{
      borderRadius: '8px',
      background: 'linear-gradient(65.76deg, rgba(0, 0, 0, 0) 32.61%, #FF4C00 97.02%)',
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid #FF4C00',
      width: 586
    }}>
      <a style={{
        fontSize: 24,
        font: 'Grato Grotesk', fontFamily: 'Arial, sans-serif',
        marginLeft: '21px',
        marginTop: '14px',
        marginRight: '26px',
        marginBottom: '75px',
      }}>
        Прокачайте свой интернет<br />с высокоскоростными технологиями mrnet.<br />Наш мультироутер суммирует несколько<br />каналов связи в один (технология бондинг),<br />значительно повышая устойчивость<br />и скорость соединения!
      </a>

      <button onClick={onClick} style={{
        width: 334,
        height: 36,
        backgroundColor: '#00E4F0',
        color: 'black',
        borderRadius: 16,
        border: 'none',
        fontWeight: 'bold',
        marginLeft: '21px',
      }}>
        УЗНАТЬ БОЛЬШЕ
      </button>
    </div>
  )
}