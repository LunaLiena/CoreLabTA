import { Button } from "../../../shared/components/button"
import Image from 'next/image';

export const BusinessInternetPromo = () => {

  return (
    <div style={{
      display: 'flex',
      width: '100%',
      gap: '12px'
    }}>

      <div style={{
        flex: 1,
        height: '525px',
        top: '136px',
        background: 'linear-gradient(246.99deg, #FF4C00 3.34%, rgba(0, 0, 0, 0) 75.22%)',
        backgroundImage: 'linear-gradient(246.99deg, #FF4C00 3.34%, transparent 75.22%)',
        borderRadius: '8px'
      }}>

        <div

          style={{

            paddingTop: '17px',
            paddingLeft: '21px',
            paddingRight: '25px',
          }}
        >

          <div style={{
            marginBottom: '22px',
          }}>
            <h1 style={{
              fontFamily: 'Grato Grotesk, Arial, sans-serif', // Fallback шрифты
              fontWeight: 400,
              fontSize: '50px',
              lineHeight: '55px',
              letterSpacing: '3%',
              marginBottom: '12px'
            }}>
              БЕСПРОВОДНОЙ<br />ИНТЕРНЕТ ДЛЯ БИЗНЕСА
            </h1>

            <h1 style={{
              fontFamily: 'Grato Grotesk, Arial',
              fontWeight: 200
            }}>
              от <strong><b>2 990</b></strong> рублей* в месяц!<br />Установка по любому адресу в РФ!
            </h1>
          </div>

          <div style={{ marginTop: '50px' }}>
            <Button text="ПОПРОБОВАТЬ" backgroundColor="#00E4F0" color="black" />
          </div>

          <ul style={{ marginLeft: '18px', marginTop: '50px', fontSize: '18px', fontWeight: 400, fontFamily: 'Grato Grotesk, Arial', }}>
            <li>
              Мультироутер с технологией суммирования нескольких каналов связи в один
            </li>
            <li>
              Высокая скорость и отказоустойчивость интернет-соединения
            </li>
            <li>
              Единый договор на ПО, оборудование и связь
            </li>
            <li>
              Простое подключение за 7 минут
            </li>
            <li>
              Моментальная техподдержка 24/7 в Telegram
            </li>
          </ul>

          <div style={{ paddingTop: 25 }}>
            <small >
              * Без учета стоимости оборудования, возможен выкуп оборудования или аренда, стоимость<br />будет зависеть от модели мультироутера
            </small>
          </div>

        </div>
      </div>
      <div>
        <Image src="/levitating.jpg" alt="levitating image" width={563} height={525} style={{
          borderRadius: '8px'
        }} />
      </div>
    </div>

  )
}