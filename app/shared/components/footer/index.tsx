import "@/app/css/footer.css";
import Image from "next/image";
import { CSSProperties } from "react";
// Компоненты для структуры
const Container = ({ children }: { children: React.ReactNode }) => (
  <div className="footer-container">{children}</div>
);

const Stack = ({ children, gap = "20px" }: { children: React.ReactNode; gap?: string }) => (
  <div className="stack" style={{ gap }}>{children}</div>
);

const Row = ({ children, style }: { children: React.ReactNode, style?: CSSProperties }) => (
  <div className="row" style={style ? style : undefined}>{children}</div>
);

const Column = ({ children, width }: { children: React.ReactNode; width?: string }) => (
  <div className="column" style={{ width }}>{children}</div>
);

// Основной компонент футера
export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        {/* Заголовок "Дефолтный подвал" - отдельно над всем */}
        <div className="footer-header">
          <h1 style={{
            fontFamily: 'Arial, sans-serif',
            textTransform: 'uppercase',
            margin: '0 0 40px 0',
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#fff',
            textAlign: 'left'
          }} className="company-name">Дефолтный подвал</h1>
        </div>

        {/* Основное содержимое - ТРИ КОЛОНКИ */}
        <div className="footer-columns">

          {/* ПЕРВАЯ КОЛОНКА - Информация о компании */}
          <Column width="25%">
            <Stack gap="30px">
              <Row>
                <div className="company-info">
                  <h3 className="company-title">ООО «Ньюжон Джеррбакшн»</h3>
                  <p className="company-details">
                    ОГРН: 120770420784<br />
                    Юридический адрес:<br />
                    110017, Российская Федерация,<br />
                    г. Москва, ул. Большая Ордынка,
                    д. 54 стр. 2
                  </p>
                </div>
              </Row>
              <Row>
                <div>
                  <Image src="/footer_logo.svg" alt="footer logo" width={185} height={41.26} />
                </div>
              </Row>
            </Stack>
          </Column>

          {/* ВТОРАЯ КОЛОНКА - Контакты */}
          <Column width="25%">
            <Stack gap="20px">
              <Row>
                <div className="contact-block">
                  <h4>Контакты:</h4>
                  <div className="contact-item">
                    <span className="contact-label">Почта:</span>
                    <span className="contact-value">info@mmet.ru</span>
                  </div>
                  <div className="contact-item">
                    <span className="contact-label">График работы:</span>
                    <span className="contact-value">по будним с 9:00 до 19:00 по Москве</span>
                  </div>
                </div>
              </Row>
              <Row>
                <div className="support-block">
                  <h4>Служба поддержки:</h4>
                  <div className="contact-item">
                    <span className="contact-label">Тел:</span>
                    <span className="contact-value">8 (495) 308-41-51</span>
                  </div>
                  <div className="contact-item">
                    <span className="contact-label">Тел:</span>
                    <span className="contact-value">8 (800) 600-35-38</span>
                  </div>
                  <div className="contact-item">
                    <span className="contact-label">Почта:</span>
                    <span className="contact-value">ledadeid@mmet.ru</span>
                  </div>
                  <div className="contact-item">
                    <span className="contact-label">График работы:</span>
                    <span className="contact-value">24/7</span>
                  </div>
                </div>
              </Row>
              <Row>

                <div className="copyright">
                  © 2025 mmet.ru Все права защищены
                </div>
              </Row>
            </Stack>
          </Column>

          {/* ТРЕТЬЯ КОЛОНКА - Документы и инструкции (самая широкая) */}
          <Column width="50%">
            <div className="docs-grid">
              {/* Блок соглашений */}
              <Stack gap="15px">
                <Row>
                  <ul className="footer-links wide-links" style={{
                    textDecoration: 'underline'
                  }}>
                    <Row style={{ marginBottom: '10px' }}>
                      <li><a href="#" className="footer-link">Пользовательское соглашение</a></li>
                      <li><a href="#" className="footer-link">Политика в отношении обработки персональных данных</a></li>
                      <li><a href="#" className="footer-link">Соглашение об обработке данных</a></li>
                      <li><a href="#" className="footer-link">Соглашение о порядке оказания услуг</a></li>
                      <li><a href="#" className="footer-link">Соглашение о технической поддержке</a></li>
                      <li><a href="#" className="footer-link">Требования по эксплуатации оборудования mrnet</a></li>
                      <li><a href="#" className="footer-link">Требования к серверным ресурсам для установки ПО</a></li>
                    </Row>
                    <Row>
                      <li><a href="#" className="footer-link">Инструкция по работе с личным кабинетом</a></li>
                      <li><a href="#" className="footer-link">Инструкция по эксплуатации мультироутера 04</a></li>
                      <li><a href="#" className="footer-link">Инструкция по эксплуатации мультироутера 05</a></li>
                      <li><a href="#" className="footer-link">Инструкция по эксплуатации мультироутера 06</a></li>
                      <li><a href="#" className="footer-link">Инструкция по эксплуатации мультироутера 07</a></li>
                      <li><a href="#" className="footer-link">Инструкция по эксплуатации клинического СМ</a></li>
                      <li><a href="#" className="footer-link">Инструкция по эксплуатации клинического QS</a></li>
                      <li><a href="#" className="footer-link">Инструкция по эксплуатации клинического QD</a></li>
                      <li><a href="#" className="footer-link">Инструкция по эксплуатации клинического QT</a></li>
                    </Row>

                  </ul>
                </Row>
              </Stack>

            </div>
          </Column>

        </div>

        {/* Нижняя часть футера */}
        <div className="footer-bottom">
        </div>
      </Container>
    </footer>
  );
};