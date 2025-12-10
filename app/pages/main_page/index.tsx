"use client"

import { BusinessInternetPromo } from "@/app/pages/main_page/widget/BusinessInternetPromo"
import { Card } from './components/card';
import { ReactNode } from "react"
import { Carousel } from "./widget/Carousel";
import Image from "next/image";
import { CardInfo } from "./components/card-info";
import { GroupPhoto } from "./components/photo-titile";
import { CardDescription } from "./components/card-description";
import { ScrollCard } from "./components/scroll-card";
import { Form } from "./widget/Form";

export interface CardsProps {
  icons: ReactNode,
  text: string,
}

export interface CarouselProps {
  icons: Array<ReactNode>,
}

interface CardsScrollDescriptionProps {
  id: number,
  headerCompanyName: string,
  headerCompanyOwner: string,
  jobTitle?: Array<string>,
  cardDescription: Array<string>
}

export const MainPage = () => {

  const card_inner: Array<CardsProps> = [
    {
      icons: <svg width="82" height="60" viewBox="0 0 82 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M37.4025 52.9429V60H44.4598V52.9429H37.4025Z" fill="url(#paint0_linear_6097_1288)" />
        <path d="M64.3269 33.0667L69.3461 28.0476C61.5606 21.489 51.571 17.6916 40.9313 17.6916C30.2916 17.6916 20.3215 21.4743 12.5457 28.0182L17.565 33.0374C24.0261 27.7837 32.2123 24.7536 40.9313 24.7536C49.6503 24.7536 57.8561 27.7934 64.3269 33.0667Z" fill="url(#paint1_linear_6097_1288)" />
        <path d="M56.8248 40.5685C52.3383 37.2062 46.801 35.2855 40.9313 35.2855C35.0616 35.2855 29.5536 37.1964 25.0719 40.5441L30.1352 45.6072C33.2582 43.5253 36.9921 42.3475 40.9313 42.3475C44.8705 42.3475 48.6239 43.5351 51.7567 45.6365L56.8248 40.5685Z" fill="url(#paint2_linear_6097_1288)" />
        <path d="M5.00461 20.4724C14.8819 11.8759 27.5938 7.06198 40.9313 7.06198C54.2688 7.06198 67.01 11.8808 76.8873 20.5017L81.8919 15.4973C70.6902 5.56651 56.1944 0 40.9313 0C25.6682 0 11.2017 5.55673 0 15.4679L5.00461 20.4724Z" fill="url(#paint3_linear_6097_1288)" />
        <defs>
          <linearGradient id="paint0_linear_6097_1288" x1="3.13998e-06" y1="42.757" x2="67.89" y2="15.9492" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4C00" />
            <stop offset="0.52" stopColor="#B38BCE" />
            <stop offset="1" stopColor="#00E4F0" />
          </linearGradient>
          <linearGradient id="paint1_linear_6097_1288" x1="3.13998e-06" y1="42.757" x2="67.89" y2="15.9492" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4C00" />
            <stop offset="0.52" stopColor="#B38BCE" />
            <stop offset="1" stopColor="#00E4F0" />
          </linearGradient>
          <linearGradient id="paint2_linear_6097_1288" x1="3.13998e-06" y1="42.757" x2="67.89" y2="15.9492" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4C00" />
            <stop offset="0.52" stopColor="#B38BCE" />
            <stop offset="1" stopColor="#00E4F0" />
          </linearGradient>
          <linearGradient id="paint3_linear_6097_1288" x1="3.13998e-06" y1="42.757" x2="67.89" y2="15.9492" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4C00" />
            <stop offset="0.52" stopColor="#B38BCE" />
            <stop offset="1" stopColor="#00E4F0" />
          </linearGradient>
        </defs>
      </svg>
      ,
      text: "НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ"
    },
    {
      icons: <svg width="106" height="60" viewBox="0 0 106 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M27.956 7.16381H21.0709V0H14.0098V7.16381H7.12469C3.19804 7.16381 0 10.3619 0 14.2934V21.0073C0 24.934 3.19804 28.132 7.12469 28.132H14.0098V49.4132H21.0709V28.132H27.956C31.8826 28.132 35.0807 24.934 35.0807 21.0073V14.2934C35.0807 10.3619 31.8826 7.1687 27.956 7.1687V7.16381ZM28.2347 21.0024C28.2347 21.1589 28.1076 21.2812 27.956 21.2812H7.12469C6.96822 21.2812 6.84597 21.154 6.84597 21.0024V14.2885C6.84597 14.132 6.97311 14.0098 7.12469 14.0098H27.956C28.1125 14.0098 28.2347 14.1369 28.2347 14.2885V21.0024ZM84.6015 52.9389H91.6626V60H84.6015V52.9389ZM14.0098 52.9389H21.0709V60H14.0098V52.9389ZM56.3667 7.06112H49.3056V0H56.3667V7.06112ZM98.5917 7.1687H91.6577V0H84.5966V7.16381H77.6626C73.7604 7.16381 70.5819 10.3423 70.5819 14.2445V21.0513C70.5819 24.9535 73.7555 28.132 77.6626 28.132H84.5966V49.4132H91.6577V28.132H98.5917C102.494 28.132 105.672 24.9535 105.672 21.0513V14.2445C105.672 10.3423 102.499 7.16381 98.5917 7.16381V7.1687ZM98.8264 21.0513C98.8264 21.1785 98.7237 21.2861 98.5917 21.2861H77.6675C77.5403 21.2861 77.4328 21.1834 77.4328 21.0513V14.2445C77.4328 14.1174 77.5355 14.0098 77.6675 14.0098H98.5917C98.7188 14.0098 98.8264 14.1125 98.8264 14.2445V21.0513ZM63.2029 31.8729H56.3667V10.5526H49.3056V31.8729H42.4694C38.5134 31.8729 35.2958 35.0905 35.2958 39.0465V45.6577C35.2958 49.6137 38.5134 52.8313 42.4694 52.8313H49.3056V59.9951H56.3667V52.8313H63.2029C67.1589 52.8313 70.3765 49.6137 70.3765 45.6577V39.0465C70.3765 35.0905 67.1589 31.8729 63.2029 31.8729ZM63.5306 45.6626C63.5306 45.8435 63.3839 45.9902 63.2029 45.9902H56.3667V45.8826H49.3056V45.9902H42.4694C42.2885 45.9902 42.1418 45.8435 42.1418 45.6626V39.0513C42.1418 38.8704 42.2885 38.7237 42.4694 38.7237H63.2029C63.3839 38.7237 63.5306 38.8704 63.5306 39.0513V45.6626Z" fill="url(#paint0_linear_6097_1289)" />
        <defs>
          <linearGradient id="paint0_linear_6097_1289" x1="4.05179e-06" y1="42.757" x2="80.3921" y2="1.79426" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4C00" />
            <stop offset="0.52" stopColor="#B38BCE" />
            <stop offset="1" stopColor="#00E4F0" />
          </linearGradient>
        </defs>
      </svg>,
      text: "КОНТРОЛЬ ВСЕЙ СЕТИ ЧЕРЕЗ ГИБКУЮ НАСТРОЙКУ"
    },
    {
      icons: <svg width="64" height="60" viewBox="0 0 64 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M28.231 26.4595H35.3169V33.5454H28.231V26.4595ZM21.145 6.87004V0H0V21.145H6.87004V11.7281L22.2589 27.117L27.117 22.2589L11.7281 6.87004H21.145ZM22.2589 32.883L6.87004 48.2719V38.855H0V60H21.145V53.13H11.7281L27.117 37.7411L22.2589 32.883ZM42.398 0V6.87004H51.8148L36.4259 22.2589L41.284 27.117L56.6729 11.7281V21.145H63.543V0H42.398ZM56.6729 48.2719L41.284 32.883L36.4259 37.7411L51.8148 53.13H42.398V60H63.543V38.855H56.6729V48.2719Z" fill="url(#paint0_linear_6097_1291)" />
        <defs>
          <linearGradient id="paint0_linear_6097_1291" x1="2.43643e-06" y1="42.757" x2="55.6663" y2="25.7011" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF4C00" />
            <stop offset="0.52" stopColor="#B38BCE" />
            <stop offset="1" stopColor="#00E4F0" />
          </linearGradient>
        </defs>
      </svg>,
      text: "ЕДИНЫЙ ИНСТРУМЕНТ ДЛЯ МАСШТАБИРОВАНИЯ  ПО ВСЕЙ СТРАНЕ"
    }
  ];

  const carouselImages = [
    '/aircraft.svg',
    '/alenka.svg',
    '/buy_svg.svg',
    '/circle_frame.svg',
    '/krasny.svg',
    '/optk.svg',
    '/nadezda_farm.svg',
  ];

  const items = [
    {
      text: "не балансируем",
      img_url: "/old_train.svg",
    },
    {
      text: "а суммируем",
      img_url: "/modern_train.svg",
    }
  ]

  const cardDescriptionItems = [
    {
      id: 1,
      name: "мониторинг",
      description: ["Графики потребления трафика", "Просмотр подключенных к мультироутеру сетевых устройств"]
    },
    {
      id: 2,
      name: "тонкая настройка",
      description: ["Настройка тоннелей PPTP, L2TP, GRE, IPIP", "Настройка пробросов портов"]
    }
  ];

  const cardDescriptionItemsResolve = [
    {
      id: 1,
      name: "Ценим ваше время",
      description: ["Подключите мультироутер с быстрым интернетом всего за 7 минут. Наши устройства работают по принципу Plug'n'Play (подключи и пользуйся). ", "Вы получаете надёжную связь и отсутствие головной боли в виде договоров с разными провайдерами"],
      backgroundTheme: 'linear-gradient(246.99deg, #FF4C00 3.34%, rgba(0, 0, 0, 0) 75.22%)',
      borderColor: "1px solid #FF4C00",
    },
    {
      id: 2,
      name: "Безграничные возможности",
      description: ["Подберём оборудование для новых точек и оперативно подключим к интернету по любому адресу.", "Всё это — без необходимости заключения дополнительных контрактов"],
      backgroundTheme: 'linear-gradient(246.99deg, #FF4C00 3.34%, rgba(0, 0, 0, 0) 75.22%)',
      borderColor: "1px solid #FF4C00",
    },
    {
      id: 3,
      name: "Индивидуальный подход",
      description: ["Мы всегда идем навстречу клиенту, предлагая оптимальное по стоимости решение.", "Заполните заявку, и в рабочее время мы за 1 час сделаем расчёт"],
      backgroundTheme: 'linear-gradient(246.99deg, #FF4C00 3.34%, rgba(0, 0, 0, 0) 75.22%)',
      borderColor: "1px solid #FF4C00",
    }
  ]




  const cardScrollDescription: Array<CardsScrollDescriptionProps> = [
    {
      id: 1,
      headerCompanyName: "Шоколадница",
      headerCompanyOwner: "Чистяков Марк",
      jobTitle: ["Начальник управления", "Управление эксплуатации и развития ИТ-сервисов"],
      cardDescription: ["Мы обратились к mrnet, поскольку нам было необходимо обеспечить стабильный сигнал для видеонаблюдения, эквайринга и работы кафе в проблемных точках. Сотрудники компании предложили отличное решение: разделить сигнал на офис и зал, что повысило качество и отказоустойчивость. Сейчас мультироутеры mrnet стали основным интернет-каналом в некоторых точках, а в других локациях mrnet рассматривается в качестве резервного канала для надежности. На наш взгляд, ребята предлагают... "]
    },
    {
      id: 2,
      headerCompanyName: "Ермолино",
      headerCompanyOwner: "Тараканов Михаил",
      jobTitle: ["Руководитель", "СИТ АО «Подмосковия»"],
      cardDescription: ["У нас много торговых точек, и стабильный интернет — постоянная проблема. Мы пробовали разные решения, но это только усложняло ситуацию, добавляя путаницу со счетами с увеличением количества контрагентов. С mrnet мы смогли упорядочить документооборот и организовать управление оборудованием в одном удобном личном кабинете. Оперативная техническая поддержка стала для нас надежным помощником. Теперь более 150 наших точек продаж используют mrnet как основной канал связи, и это только начало!"]
    },
    {
      id: 3,
      headerCompanyName: "Аптеки 36,6",
      headerCompanyOwner: "Константин Старцев",
      jobTitle: [],
      cardDescription: ["Когда бизнес расширяется, особенно важна скорость партнёров и готовность помочь. Когда у провайдера в Великом Новгороде случилась авария, mrnet за несколько часов доставили мультироутер и удаленно настроили соединение в 8 из 12 наших аптек. Удобство подключения, возможность удаленного контроля всех точек из одного кабинета  и реактивная поддержка в telegram — важные преимущества mrnet!"]
    }

  ];

  return (
    <main className="bg-black" style={{
      marginLeft: '36px',
      marginRight: '37px',
      marginBottom: '113px',
      color: 'white'
    }}>
      <BusinessInternetPromo />
      <div style={{ display: 'flex', flexDirection: 'row', gap: '80px', marginTop: '20px' }}>
        {card_inner.map((card, index) => (
          <Card key={index} iconAttribute={card.icons} text={card.text} />
        ))}
      </div>

      <section style={{ marginTop: '50px', overflow: 'hidden' }}>
        <h2 style={{
          textAlign: 'left',
          color: 'white',
          fontSize: '32px',
          marginBottom: '30px',
          fontFamily: 'Arial, sans-serif'
        }}>
          500+ клиентов уже с нами
        </h2>

        <div style={{ overflow: 'hidden', width: '100%' }}>
          <Carousel carouselImages={carouselImages} />
        </div>
      </section>

      <section>
        <h2 style={{
          textAlign: 'left',
          color: 'white',
          fontSize: '32px',
          marginBottom: '30px',
          marginTop: '50px',
          fontFamily: 'Arial, sans-serif',
          textTransform: 'uppercase'

        }}>
          Технологии
        </h2>
        <div style={{ display: 'flex', flexDirection: 'row', gap: '12px', marginTop: '20px', }}>
          <Image src="/g-R06-levitating4.jpg" alt="levitating image" width={1024} height={308} style={{
            borderRadius: '8px'
          }} />

          <CardInfo />
        </div>
      </section>

      <section>
        <GroupPhoto items={items} />
      </section>

      <section>
        <h2 style={{
          textAlign: 'left',
          color: 'white',
          fontSize: '32px',
          lineHeight: '40px',
          letterSpacing: '0.5',
          fontFamily: 'Arial, sans-serif'

        }}>
          Настраивайте сеть и управляйте всеми<br />устройствами через единый личный кабинет
        </h2>
        <div style={{
          display: 'flex',
          gridTemplateColumns: '1fr 1fr',
          marginTop: '36px',
          alignItems: 'start',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {cardDescriptionItems.map((item) => (
              <CardDescription key={item.id} title={item.name.toUpperCase()} description={item.description} />
            ))}
          </div>
          <div style={{
            flex: 1,
            display: 'flex',
          }}>
            <Image src="/laptop.svg" alt="laptop image" width={1060} height={580} style={{
              borderRadius: '8px'
            }} />
          </div>
        </div>
      </section>
      <section style={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: '32px',
      }}>
        <button style={{
          borderRadius: 16,
          width: 334,
          height: 36,
          backgroundColor: '#00E4F0',
          color: 'black',
          borderStyle: 'none',
          textTransform: 'uppercase'
        }}>испытать все возможности</button>
      </section>

      <section>
        <h2 style={{
          textAlign: 'left',
          color: 'white',
          fontSize: '32px',
          lineHeight: '40px',
          letterSpacing: '0.5',
          fontFamily: 'Arial, sans-serif',
          marginTop: '73px',
          paddingBottom: '40px'
        }}>Решение, созданное айтишниками <br />для айтишников</h2>

        <section style={{ display: 'flex', gap: '12px' }}>
          {cardDescriptionItemsResolve.map((item) => (
            <CardDescription key={item.id} title={item.name.toUpperCase()} description={item.description} bacground={item.backgroundTheme} borderColor={item.borderColor} />
          ))}
        </section>

        <section style={{
          display: 'flex', gap: '12px', height: '398px'
        }}>
          <div style={{
            borderRadius: '8px',
            background: "linear-gradient(68.23deg, #FF4C00 9.46%, #B38BCE 52.36%, #00E4F0 91.95%)",
            flex: 1,
            display: 'flex',
            flexDirection: 'column'
          }}>

            <h1 style={{
              textTransform: 'uppercase', paddingLeft: '30px', paddingTop: '18px', fontSize: '45px', lineHeight: '53px', fontFamily: 'Arial, sans-serif', fontWeight: 500, color: 'black', margin: 0
            }}>Попробуйте<br />14 дней бесплатно</h1>

            <p style={{
              textTransform: 'capitalize',
              marginLeft: '30px',
              marginRight: '35px',
              fontSize: '24px',
              color: 'black',
              fontFamily: 'Arial, sans-serif',
              marginTop: '157px'
            }}>
              Развивайте свою инфру с mrnet. Без лишних<br />затрат и костылей. Высокоскоростной интернет —<br />удобно, эффективно!
            </p>
          </div>
          <div style={{ flex: 1, position: 'relative', minHeight: '398px' }}>
            <Image src="/RO6code.svg" alt="router" fill sizes="(max-width: 768px) 100 vw, 50vw" style={{
              objectFit: 'cover',
              borderRadius: '8px'
            }} />
          </div>


        </section>

        <div style={{
          marginTop: '34px',
          display: 'flex',
          justifyContent: 'center',

        }}>
          <button style={{
            border: 'none',
            width: '335px', height: '52px', borderRadius: '16px', padding: "16 8", background: "linear-gradient(252.6deg, #FF4C00 20.57%, #B38BCE 60.25%, #00E4F0 86.93%)"
          }} onClick={() => { console.log('button clicked') }}><a style={{ textTransform: 'uppercase' }}>Начать!</a></button>
        </div>

        <section style={{
          marginTop: '66px'
        }}>
          <h1 style={{ fontSize: '45px', lineHeight: '53px', fontFamily: 'Arial, sans-serif', fontWeight: 500, marginBottom: '50px' }}>
            95% клиентов выбирают mrnet<br />после тест-драйва
          </h1>
          <section style={{ display: 'flex', gap: '12px' }}>
            {cardScrollDescription.map((item) => {
              const jobTitle = item.jobTitle ? item.jobTitle : [""];
              return <ScrollCard key={item.id} headerCompanyName={item.headerCompanyName} headerCompanyOwner={item.headerCompanyOwner} jobTitle={jobTitle} cardDescription={item.cardDescription} />
            })}
          </section>
          <section style={{
            marginTop: '31px',
            display: 'flex',
            justifyContent: 'space-between',
          }}>
            <Image src="/icon_to_left.svg" alt="icon to left" width={50} height={50} />
            <Image src="/nav-dots.svg" alt="nav dots" width={50} height={50} />
            <Image src="/icon_to_right.svg" alt="icon to right" width={50} height={50} />
          </section>

          <h1 style={{
            fontSize: '32px',
            lineHeight: '40px',
            letterSpacing: '5%',
            fontFamily: 'Arial, sans-serif',
            transform: 'uppercase',
            marginTop: '72px',
          }}>
            Подключаем к стабильному интернету по всей России
          </h1>

          <section style={{
            border: '1px solid',
            borderRadius: '8px',
            borderColor: '#FF4C00'
          }}>
            <Image src="/Russia_map.svg" alt="map of russia" width={1530} height={1024} />
          </section>

          <section style={{
            display: 'flex', justifyContent: 'center', gap: '23px', fontFamily: 'Arial, sans-serif'
          }}>
            <section style={{
              display: 'flex',
              marginTop: '39px',
              marginBottom: '79px'
            }}>
              <div style={{
                width: '10px',
                height: '10px',
                backgroundColor: '#FF4C00',
                transform: 'rotate(45deg)',
                display: 'inline-block',
                marginRight: '8px', marginTop: '3px'
              }} />
              <p>Наши клиенты</p>
            </section>
            <section style={{
              display: 'flex', marginTop: '39px',
              marginBottom: '79px'
            }}>
              <div style={{
                width: '10px',
                height: '10px',
                backgroundColor: '#fff',
                display: 'inline-block',
                marginRight: '8px', marginTop: '3px'
              }} />
              <p>Отделы продаж</p>
            </section>
          </section>
        </section>
      </section>
      <section style={{ display: 'flex', gap: '12px' }}>
        <div style={{
          width: '448px',
          height: '493px',
          background: 'linear-gradient(68.23deg, #FF4C00 9.46%, #B38BCE 52.36%, #00E4F0 91.95%)',
          borderRadius: '8px',
        }}>
          <h1
            style={{
              fontFamily: 'Arial, sans-serif',
              transform: 'uppercase',
              color: 'black',
              fontSize: '32px',
              lineHeight: '40px',
              marginLeft: '21px',
              marginTop: '10px'
            }}
          >Хотите узнать больше, рассчитать стоимость или забрать устройство на бесплатный тест?</h1>
        </div>
        <Form />
      </section>
    </main>
  );
}