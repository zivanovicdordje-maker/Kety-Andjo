import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { VisinskiRadoviPage } from './pages/VisinskiRadoviPage';
import { SanacijaCurenjaPage } from './pages/SanacijaCurenjaPage';
import { GipsarskiRadoviPage } from './pages/GipsarskiRadoviPage';
import { MolerajPage } from './pages/MolerajPage';
import { KontaktPage } from './pages/KontaktPage';
import { SavetiPage } from './pages/SavetiPage';
import { SanacijaKrovaZgradaPage } from './pages/SanacijaKrovaZgradaPage';
import { ProkisnjavanjeKrovaPlafonaPage } from './pages/ProkisnjavanjeKrovaPlafonaPage';
import { PopravkaOlukaPage } from './pages/PopravkaOlukaPage';
import { SanacijaPukotinaPage } from './pages/SanacijaPukotinaPage';
import { PopunjavanjeRupaPage } from './pages/PopunjavanjeRupaPage';
import { UklanjanjeBudjiPage } from './pages/UklanjanjeBudjiPage';
import { SanacijaCurenjaKrovFasadaPage } from './pages/SanacijaCurenjaKrovFasadaPage';
import { VisinskiStambeneZajednicePage } from './pages/VisinskiStambeneZajednicePage';
import { GipsarskiSpusteniPlafoniPage } from './pages/GipsarskiSpusteniPlafoniPage';
import { GletovanjeKrecenjeStanovaPage } from './pages/GletovanjeKrecenjeStanovaPage';
import { GuideTopicPage } from './pages/GuideTopicPage';
import { LOCAL_SERVICE_PAGES } from './data/localServicePages';
import { PROBLEM_GUIDE_PAGES } from './data/problemGuidePages';

const ALL_TOPIC_GUIDE_PAGES = [...LOCAL_SERVICE_PAGES, ...PROBLEM_GUIDE_PAGES];

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/visinski-radovi" element={<VisinskiRadoviPage />} />
          <Route path="/sanacija-curenja" element={<SanacijaCurenjaPage />} />
          <Route path="/gipsarski-radovi" element={<GipsarskiRadoviPage />} />
          <Route path="/moleraj" element={<MolerajPage />} />
          <Route path="/saveti" element={<SavetiPage />} />
          <Route path="/sanacija-curenja-krov-fasada" element={<SanacijaCurenjaKrovFasadaPage />} />
          <Route path="/visinski-radovi-stambene-zajednice" element={<VisinskiStambeneZajednicePage />} />
          <Route path="/gipsarski-radovi-spusteni-plafoni" element={<GipsarskiSpusteniPlafoniPage />} />
          <Route path="/gletovanje-krecenje-stanova" element={<GletovanjeKrecenjeStanovaPage />} />
          <Route path="/sanacija-krova-na-zgradi" element={<SanacijaKrovaZgradaPage />} />
          <Route path="/prokisnjavanje-krova-i-plafona" element={<ProkisnjavanjeKrovaPlafonaPage />} />
          <Route path="/popravka-oluka-na-visini" element={<PopravkaOlukaPage />} />
          <Route path="/sanacija-pukotina-u-zidu" element={<SanacijaPukotinaPage />} />
          <Route path="/popunjavanje-rupa-u-zidu" element={<PopunjavanjeRupaPage />} />
          <Route path="/uklanjanje-budji-sa-zidova" element={<UklanjanjeBudjiPage />} />
          {ALL_TOPIC_GUIDE_PAGES.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={<GuideTopicPage page={page} />}
            />
          ))}
          <Route path="/kontakt" element={<KontaktPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
