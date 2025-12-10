

export const Form = () => {

  const inputStyle = {
    border: '1px solid',
    borderRadius: '30px',
    backgroundColor: '#000',
    borderColor: '#00E4F0',
    height: '52px',
    paddingLeft: '29px',
    fontSize: '18px',

  }

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif', background: 'linear-gradient(246.99deg, #00E4F0 3.34%, rgba(0, 0, 0, 0) 75.22%)', paddingTop: '24px', paddingLeft: '40px', paddingRight: '42px', paddingBottom: '32px', borderRadius: '16px', width: '909px',
      border: '1px solid',
      boxSizing: 'border-box',
      borderColor: '#00E4F0',
      height: '493px'
    }}>
      <h1 style={{
        marginBottom: '23px'
      }}>Услуга доступна только для юридических лиц</h1>
      <form style={{ display: 'flex', flexDirection: 'column' }}>
        <input type="text" style={inputStyle} placeholder="Ваше имя*"></input>

        <p style={{
          marginTop: '16px',
          marginBottom: '29px',
          marginLeft: '33px'
        }}>Оставьте ваши контакты</p>
        <input style={inputStyle} type="number" placeholder="Ваш телефон +7 (___)___-__-__ *" ></input>
        <div style={{
          marginBottom: '12px'
        }} />
        <input style={inputStyle} type="text" placeholder="Ваш ник в tg"></input>

        <section style={{ display: 'flex' }}>
          <input style={inputStyle} type="checkbox" placeholder="Я даю согласие на обработку моих персональных данных в форме обращения на странице сайта. Ознакомиться с условиями Политики обработки персональных данных ООО «НЬЮКОМ ДИСТРИБЬЮШН»" />
          <div style={{
            marginTop: '17px', marginLeft: '9px', color: '#B0B0B0'
          }}>
            Я даю <u>согласие</u> на обработку моих персональных данных в форме обращения на странице сайта. Ознакомиться с условиями <u>Политики обработки персональных данных ООО «НЬЮКОМ ДИСТРИБЬЮШН»</u>
          </div>
        </section>

        <p style={{
          paddingBottom: '8px',
          paddingLeft: '8px',
          fontWeight: 400,
          lineHeight: '22.2px',
          fontSize: '12px',
          color: '#B0B0B0'
        }}>*Поля, обязательные для заполнения</p>

        <div style={{ width: '335px', }}>
          <button type="submit" style={{
            width: '335px',
            height: '52px',
            borderRadius: '20px',
            border: 'none',
            marginTop: '13px',
            cursor: 'pointer',
            background: 'linear-gradient(252.6deg, #FF4C00 20.57%, #B38BCE 60.25%, #00E4F0 86.93%)'
          }}>
            <b style={{
              fontSize: '20px',
              lineHeight: '140%',
              textTransform: 'uppercase',
              color: '#000'
            }}>Начать!</b></button>
        </div>
      </form>
    </div>

  )

}