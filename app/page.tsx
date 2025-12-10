import { Header } from "./shared/components/header";
import './css/main.css';
import { MainPage } from "./pages/main_page";
import { Footer } from "./shared/components/footer";

export default function Home() {
  return (
    <div style={{ backgroundColor: 'black' }}>
      <Header />
      <MainPage />
      <Footer />
    </div>
  );
}
