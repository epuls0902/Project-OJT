import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import AboutUs from '../components/AboutUs';
import Testimoni from '../components/Testimoni';
import Mitra from '../components/Mitra';
import ProgramKami from '../components/Programkami';

const IndexPage = () => {
  return (
    <>
      <Header />

      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="about-us">
          <AboutUs />
        </section>
        <section id="testimoni">
          <Testimoni />
        </section>
        <section id="mitra">
          <Mitra />
        </section>
        <section id="program">
          <ProgramKami />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default IndexPage;