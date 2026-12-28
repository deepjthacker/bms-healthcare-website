import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Menu, X, ShieldCheck, PackageCheck, Stethoscope, ScanLine, PlayCircle, Phone, MapPin, ChevronDown, HeartPulse, Pill, Microscope } from 'lucide-react';
import './styles.css';
import bmsLogo from '../Graphics/BMS HEALTHCARE LOGO.png';
import assistMrCarton from '../Graphics/ASSIST MR 02.png';
import assistMrStrip from '../Graphics/ASSIST MR TAB.png';
import assistSpCarton from '../Graphics/ASSIST SP 02.png';
import assistSpStrip from '../Graphics/ASSIST SP TAB.png';
import rabeon20Carton from '../Graphics/RABEON 20 02.png';
import rabeon20Strip from '../Graphics/RABEON 20 TAB.png';
import rabeonDsrCarton from '../Graphics/RABEON DSR 02.png';
import rabeonDsrStrip from '../Graphics/RABEON DSR CAP.png';
import moxnetCarton from '../Graphics/MOXNET CV 625 02.png';
import moxnetStrip from '../Graphics/MOXNET CV 625 TAB.png';

const products = [
  { name: 'ASSIST MR', form: 'Tablet', composition: 'Aceclofenac 100 mg + Chlorzoxazone 250 mg + Paracetamol 325 mg', category: 'Pain & Muscle Relief', tone: 'violet', carton: assistMrCarton, strip: assistMrStrip },
  { name: 'ASSIST SP', form: 'Tablet', composition: 'Aceclofenac 100 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg', category: 'Pain & Muscle Relief', tone: 'crimson', carton: assistSpCarton, strip: assistSpStrip },
  { name: 'RABEON 20', form: 'Tablet', composition: 'Rabeprazole 20 mg', category: 'Gastro Care', tone: 'teal', carton: rabeon20Carton, strip: rabeon20Strip },
  { name: 'RABEON DSR', form: 'Capsule', composition: 'Rabeprazole 20 mg + Domperidone 30 mg', category: 'Gastro Care', tone: 'teal', carton: rabeonDsrCarton, strip: rabeonDsrStrip },
  { name: 'MOXNET CV 625', form: 'Tablet', composition: 'Amoxycillin 500 mg + Clavulanic Acid 125 mg', category: 'Anti-Infective', tone: 'amber', carton: moxnetCarton, strip: moxnetStrip }
];
const filters = ['All Products', 'Pain & Muscle Relief', 'Gastro Care', 'Anti-Infective'];
const faqs = [
  { q: 'Does BMS Healthcare manufacture its products?', a: 'BMS Healthcare operates on a third-party manufacturing model. Products are manufactured by appropriately licensed manufacturing partners and marketed by BMS Healthcare. Applicable manufacturer details are disclosed on product labels.' },
  { q: 'Can distributors or retailers contact BMS?', a: 'Yes. Trade partners can contact our team to discuss portfolio availability, commercial requirements and potential distribution relationships.' },
  { q: 'Where can I report a suspected adverse event?', a: 'Please use the contact details on the relevant product pack or contact the treating healthcare professional promptly. This website is not an emergency reporting channel.' }
];

function App() {
  const [filter, setFilter] = useState('All Products');
  const [menu, setMenu] = useState(false);
  const [faq, setFaq] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number] | null>(null);
  const [heroBack, setHeroBack] = useState(false);
  const visible = filter === 'All Products' ? products : products.filter(product => product.category === filter);

  useEffect(() => {
    if (!selectedProduct) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProduct(null);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [selectedProduct]);

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="topbar"><div className="container topinner"><span>Pharmaceutical marketing &amp; distribution · Gujarat, India</span><a href="tel:+918980043357"><Phone size={13} aria-hidden="true"/> +91 89800 43357 <span className="top-separator">·</span> Mundra, Kutch</a></div></div>
    <header className="header">
      <div className="container nav">
        <a className="brand" href="#home" aria-label="BMS Healthcare home"><img className="brandlogo" src={bmsLogo} alt="BMS Healthcare — Better Medical Solutions"/></a>
        <button className="toggle" type="button" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menu} aria-controls="primary-navigation">{menu ? <X/> : <Menu/>}</button>
        <nav id="primary-navigation" aria-label="Main navigation" className={menu ? 'links open' : 'links'} onClick={event => { if ((event.target as HTMLElement).closest('a')) setMenu(false); }}>
          <a href="#home">Home</a><a href="#about">About us</a><a href="#portfolio">Therapies</a><a href="#innovation">Smart packaging</a><a href="#education">Patient education</a><a href="#contact">Contact</a>
          <a className="navcta" href="#contact">Distributor inquiry <ArrowRight size={15}/></a>
        </nav>
      </div>
    </header>

    <main id="main-content">
      <section className="hero enterprise-hero" id="home">
        <div className="container herogrid">
          <div className="hero-copy">
            <div className="eyebrow light"><i/> BETTER MEDICAL SOLUTIONS</div>
            <h1>Smart pharmaceutical packaging.<br/><em>Trusted clinical care.</em></h1>
            <p>Purposeful pharmaceutical brands, thoughtful packaging and dependable partnerships for healthcare professionals and retail pharmacies.</p>
            <p className="hero-support">Designed around clear product information and 10 × 10 Alu-Alu strip formats.</p>
            <div className="actions"><a className="btn white" href="#portfolio">Explore portfolio <ArrowRight size={16}/></a><a className="simplelink" href="#education"><PlayCircle size={17}/> Watch patient guide</a></div>
            <div className="hero-assurance"><ShieldCheck size={18}/><span>Responsible partnerships <i/> Healthcare-professional focused <i/> India based</span></div>
          </div>
          <div className="heroart" aria-label="Interactive BMS product packaging showcase">
            <div className="hero-art-label"><span className="status-dot"/> PACKAGING, WITH PURPOSE</div>
            <div className={'showcase-scene' + (heroBack ? ' is-back' : '')}>
              <div className="showcase-card">
                <div className="showcase-face showcase-front" aria-hidden={heroBack}>
                  <div className="showcase-carton"><img src={assistMrCarton} alt="ASSIST MR carton artwork"/></div>
                  <div className="showcase-strip"><img src={assistMrStrip} alt="ASSIST MR Alu-Alu strip artwork"/></div>
                  <div className="showcase-caption"><b>ASSIST MR</b><span>TABLET · PACKAGING CONCEPT</span></div>
                </div>
                <div className="showcase-face showcase-reverse" aria-hidden={!heroBack}>
                  <div className="reverse-head"><span>BMS HEALTHCARE</span><PackageCheck size={18}/></div>
                  <div className="reverse-grid"><div><small>MORNING</small><b>As prescribed</b></div><div><small>AFTERNOON</small><b>As prescribed</b></div><div><small>EVENING</small><b>As prescribed</b></div></div>
                  <div className="reverse-note"><ShieldCheck size={18}/><span>Follow the directions provided by your healthcare professional.</span></div>
                  <div className="reverse-qr"><span className="qr-art"><i/><i/><i/><i/></span><span><b>Patient education</b><small>QR destination pending review</small></span><ScanLine size={19}/></div>
                  <small className="concept-note">ILLUSTRATIVE LAYOUT · NOT DOSAGE ADVICE</small>
                </div>
              </div>
            </div>
            <div className="showcase-toggle" role="group" aria-label="Packaging showcase view">
              <button type="button" className={!heroBack ? 'active' : ''} aria-pressed={!heroBack} onClick={() => setHeroBack(false)}>Front view</button>
              <button type="button" className={heroBack ? 'active' : ''} aria-pressed={heroBack} onClick={() => setHeroBack(true)}>Dosage guide &amp; QR concept</button>
            </div>
            <div className="hero-float"><ShieldCheck size={17}/><span><b>Quality led</b><small>Partner focused</small></span></div>
          </div>
        </div>
      </section>

      <section className="trust" aria-label="Packaging and portfolio highlights">
        <div className="container trustgrid">
          <div><span className="trust-number">10 × 10</span><b>Alu-Alu format focus</b><small>Designed around clear pack information</small></div>
          <div><span className="trust-number">4 / 6</span><b>Partial-strip concepts</b><small>Practical retail dispensing layouts</small></div>
          <div><span className="trust-number">QR</span><b>Patient education</b><small>Reviewed video hub in development</small></div>
          <div><span className="trust-number">5 / 3</span><b>Brands across therapies</b><small>Five formulations · three categories</small></div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-layout">
          <div><div className="eyebrow"><i/> ABOUT BMS HEALTHCARE</div><h2>Better connections across the healthcare ecosystem.</h2></div>
          <div className="about-copy"><p className="lead">BMS Healthcare is a pharmaceutical marketing and distribution company based in Mundra, Kutch, Gujarat.</p><p>We work with appropriately licensed third-party manufacturing partners and focus on a clear, dependable portfolio for healthcare professionals, retail pharmacies and distribution partners.</p><a className="inline" href="#contact">Meet our team <ArrowRight size={16}/></a></div>
        </div>
      </section>

      <section className="section portfolio" id="portfolio">
        <div className="container">
          <div className="section-heading"><div><div className="eyebrow"><i/> THERAPY-LED PORTFOLIO</div><h2>Focused brands. Clear product information.</h2></div><p>Trade and healthcare-professional portfolio overview. Refer to approved product information for complete details.</p></div>
          <div className="filters" role="group" aria-label="Filter products">{filters.map(item => <button type="button" className={filter === item ? 'selected' : ''} aria-pressed={filter === item} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>
          <div className="cards">{visible.map(product => <article className={'product ' + product.tone} key={product.name}>
            <div className="product-card-top"><span className="cat">{product.category}</span><span className="product-mark"><Pill size={17}/></span></div>
            <div className="product-visuals"><figure><img src={product.carton} alt={product.name + ' carton artwork'} loading="lazy"/><figcaption>OUTER CARTON</figcaption></figure><figure><img src={product.strip} alt={product.name + ' strip artwork'} loading="lazy"/><figcaption>STRIP / BLISTER</figcaption></figure></div>
            <div className="product-info"><h3>{product.name}</h3><span className="form-label">{product.form}</span><p>{product.composition}</p></div>
            <button className="product-detail-link" type="button" onClick={() => setSelectedProduct(product)}>View dosage &amp; details <ArrowRight size={16}/></button>
          </article>)}</div>
          <p className="disclaimer">Prescription medicines should be used only under the supervision of a registered medical practitioner. Product availability and promotion are subject to applicable approvals and laws.</p>
        </div>
      </section>

      {selectedProduct && <div className="product-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedProduct(null); }}>
        <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
          <button className="product-modal-close" type="button" aria-label="Close product details" onClick={() => setSelectedProduct(null)}><X size={22}/></button>
          <div className="product-modal-eyebrow">BMS HEALTHCARE · PRODUCT INFORMATION</div>
          <h3 id="product-modal-title">{selectedProduct.name}</h3><p className="product-modal-category">{selectedProduct.category} · {selectedProduct.form}</p>
          <div className="product-modal-images"><figure><img src={selectedProduct.carton} alt={selectedProduct.name + ' carton artwork'}/><figcaption>OUTER CARTON</figcaption></figure><figure><img src={selectedProduct.strip} alt={selectedProduct.name + ' strip artwork'}/><figcaption>STRIP / BLISTER</figcaption></figure></div>
          <div className="product-modal-composition"><small>COMPOSITION</small><p>{selectedProduct.composition}</p></div>
          <div className="modal-detail-grid"><div><small>INDICATION</small><p>Refer to the approved product information supplied with the pack.</p></div><div><small>MEAL TIMING</small><p>Follow the instructions of the registered medical practitioner.</p></div><div><small>STORAGE</small><p>Follow the storage directions printed on the approved pack.</p></div></div>
          <div className="modal-education"><ScanLine size={19}/><span><b>Patient education</b><small>Reviewed QR-linked resources will appear here when available.</small></span></div>
          <p className="product-modal-note">For healthcare-professional and trade information. This page does not replace approved labelling or prescribing information.</p>
        </section>
      </div>}

      <section className="innovation" id="innovation">
        <div className="container innovgrid">
          <div className="innovation-visual">
            <div className="blistervisual"><div className="blister"><b>BMS HEALTHCARE <span>+</span></b><div className="blisterpills">{Array.from({length: 10}, (_, index) => <i key={index}/>)}</div><div className="dosage"><span>MORNING</span><span>AFTERNOON</span><span>EVENING</span></div><small>AS DIRECTED BY YOUR DOCTOR</small></div></div>
            <div className="packaging-caption"><ScanLine size={16}/> Clear information, designed into the pack</div>
          </div>
          <div><div className="eyebrow light"><i/> SMART PACKAGING</div><h2>Small details. A more thoughtful medicine experience.</h2><p>Packaging concepts designed to help healthcare professionals and retail pharmacy teams find essential information quickly.</p>
            <ul><li><b>Dual-sided dosage guide concept</b><small>Clear morning, afternoon and evening fields, with directions set by the prescriber.</small></li><li><b>Practical partial-strip layouts</b><small>4 and 6 tablet dispensing formats explored to support retail workflows and reduce avoidable wastage.</small></li><li><b>QR-linked education</b><small>Direct access to reviewed videos and patient resources as the education hub is developed.</small></li></ul>
            <small className="note">Illustrative packaging concept. Final formats, instructions and artwork are subject to approved product labelling.</small>
          </div>
        </div>
      </section>

      <section className="section education" id="education">
        <div className="container education-layout">
          <div><div className="eyebrow"><i/> PATIENT EDUCATION HUB</div><h2>Clear information. Better conversations.</h2><p className="lead">Reviewed, accessible education can support conversations between people and their healthcare professionals.</p><p className="muted">The BMS video hub is being prepared. Content will focus on reading product information, safe use and when to seek professional advice.</p><a className="btn blue" href="#contact">Ask about education resources <ArrowRight size={16}/></a></div>
          <div className="video-hub">
            <div className="video-feature"><div className="video-feature-screen"><div className="video-orbit"><PlayCircle size={52}/></div><span>BMS HEALTHCARE · EDUCATION</span><b>SCAN &amp; UNDERSTAND</b></div><div className="video-feature-caption"><b>Patient education hub</b><small>Reviewed video guides coming soon</small></div></div>
            <div className="video-topics"><div><PlayCircle size={16}/><span><b>Uses &amp; product information</b><small>Coming soon</small></span></div><div><PlayCircle size={16}/><span><b>How to take medicines safely</b><small>Coming soon</small></span></div><div><PlayCircle size={16}/><span><b>Side effects &amp; safety</b><small>Coming soon</small></span></div></div>
          </div>
        </div>
      </section>

      <section className="faq" id="distribution">
        <div className="container faqgrid"><div><div className="eyebrow light"><i/> PARTNER WITH BMS</div><h2>Clear roles. Dependable distribution.</h2><p>We welcome conversations with licensed manufacturers, distributors and retail pharmacy partners.</p><a className="btn white" href="#contact">Distributor inquiry <ArrowRight size={16}/></a></div>
          <div>{faqs.map((item, index) => <div className="faqitem" key={item.q}><button type="button" aria-expanded={faq === index} aria-controls={'faq-panel-' + index} onClick={() => setFaq(faq === index ? -1 : index)}>{item.q}<ChevronDown aria-hidden="true" className={faq === index ? 'turn' : ''}/></button><div id={'faq-panel-' + index} hidden={faq !== index}><p>{item.a}</p></div></div>)}</div>
        </div>
      </section>

      <section className="contact" id="contact"><div className="container contact-layout"><div><div className="eyebrow light"><i/> CONTACT &amp; DISTRIBUTION</div><h2>Let’s build better healthcare connections.</h2><p>For distribution, retail, manufacturing and general business enquiries, contact our Mundra team.</p></div><div className="contactcard"><p><Phone/><span><small>CALL OUR TEAM</small><b>+91 89800 43357</b></span></p><p><MapPin/><span><small>VISIT US</small><b>K.R. Mansion, Near Bus Station, Baroi Road,<br/>Mundra, Kutch, Gujarat – 370421, India</b></span></p><a className="btn blue" href="tel:+918980043357">Distributor inquiry <ArrowRight size={16}/></a></div></div></section>
    </main>

    <footer><div className="container foot"><a className="brand" href="#home" aria-label="BMS Healthcare home"><img className="brandlogo" src={bmsLogo} alt="BMS Healthcare — Better Medical Solutions"/></a><p>Smart pharmaceutical packaging. Trusted clinical care.</p><div><a href="#about">About</a><a href="#portfolio">Therapies</a><a href="#innovation">Smart packaging</a><a href="#education">Patient education</a><a href="#contact">Contact &amp; distribution</a><a href="/bms-healthcare-website/privacy-policy/">Privacy policy</a></div></div><div className="container legal">© {new Date().getFullYear()} BMS Healthcare. Product information is not a substitute for advice from a registered medical practitioner.</div></footer>
  </>;
}
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element #root was not found.');
createRoot(rootElement).render(<App/>);
