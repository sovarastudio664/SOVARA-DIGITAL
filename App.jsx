import React from "react";
import { useState } from "react";
import {
  ArrowUpRight, ArrowDown, Menu, X, Sparkles,
  Code2, Palette, ShoppingBag, Monitor, Instagram,
  Facebook, Globe, ArrowRight, Send
} from "lucide-react";

const PROJECTS = [
  {
    name: "AL BADR FURNITURE",
    category: "Furniture & Interior",
    number: "01",
    description: "A premium digital experience for a custom furniture brand.",
    style: "badr"
  },
  {
    name: "YOUR NEXT PROJECT",
    category: "Coming Soon",
    number: "02",
    description: "A new creative experience is on its way.",
    style: "next"
  }
];

export default function App() {
  const [lang, setLang] = useState("en");
  const [menu, setMenu] = useState(false);
  const ar = lang === "ar";

  const t = {
    nav: ar
      ? ["الرئيسية", "من نحن", "الخدمات", "أعمالنا", "تواصل"]
      : ["Home", "About", "Services", "Work", "Contact"],
    heroTag: ar ? "استوديو إبداعي رقمي" : "INDEPENDENT CREATIVE DIGITAL STUDIO",
    heroTitle: ar ? "نصنع أفكارك، ونحولها إلى تجارب رقمية." : "WE CREATE IDEAS. WE BUILD DIGITAL EXPERIENCES.",
    heroDesc: ar
      ? "نصمم ونطور مواقع إلكترونية تجمع بين الإبداع والتكنولوجيا، وتمنح مشروعك حضورًا مختلفًا على الإنترنت."
      : "We design and develop distinctive digital experiences that bring brands to life through creativity and technology.",
    work: ar ? "شاهدي أعمالنا" : "EXPLORE OUR WORK",
    start: ar ? "ابدئي مشروعك" : "START A PROJECT",
    aboutTag: ar ? "من نحن" : "01 / WHO WE ARE",
    aboutTitle: ar ? "التفاصيل الصغيرة تصنع الفرق الكبير." : "THE DETAILS MAKE THE DIFFERENCE.",
    aboutDesc: ar
      ? "SOVARA DIGITAL هي مساحة تجمع التصميم والتطوير والإبداع. نساعد الأفراد والشركات على بناء حضور رقمي يعبر عن هويتهم ويترك انطباعًا حقيقيًا."
      : "SOVARA DIGITAL is a creative space where design, development and imagination come together. We help brands build a digital presence that feels uniquely theirs.",
    servicesTag: ar ? "خدماتنا" : "02 / WHAT WE DO",
    servicesTitle: ar ? "من الفكرة إلى تجربة متكاملة." : "IDEAS INTO EXPERIENCES.",
    portfolioTag: ar ? "أعمال مختارة" : "03 / SELECTED WORK",
    portfolioTitle: ar ? "مشاريعنا تتحدث عنا." : "MADE TO STAND OUT.",
    processTag: ar ? "طريقة العمل" : "04 / OUR PROCESS",
    processTitle: ar ? "أربع خطوات. تجربة واحدة مميزة." : "FOUR STEPS. ONE GREAT EXPERIENCE.",
    contactTag: ar ? "تواصلي معنا" : "05 / LET'S CONNECT",
    contactTitle: ar ? "عندك فكرة؟ لنصنعها معًا." : "HAVE AN IDEA? LET'S MAKE IT REAL.",
    contactDesc: ar
      ? "احكيلنا عن مشروعك، وهنبدأ نحوله إلى تجربة رقمية مميزة."
      : "Tell us about your project and let's create something meaningful together."
  };

  const services = [
    {
      icon: Palette,
      title: ar ? "تصميم المواقع" : "Website Design",
      desc: ar ? "واجهات إبداعية تعبر عن هوية علامتك." : "Creative interfaces that reflect your brand identity."
    },
    {
      icon: Code2,
      title: ar ? "تطوير المواقع" : "Web Development",
      desc: ar ? "مواقع سريعة ومتجاوبة بأحدث التقنيات." : "Fast, responsive websites built with modern technology."
    },
    {
      icon: ShoppingBag,
      title: ar ? "المتاجر الإلكترونية" : "E-commerce",
      desc: ar ? "تجربة تسوق احترافية لمنتجاتك." : "Professional online shopping experiences."
    },
    {
      icon: Monitor,
      title: ar ? "مواقع الشركات" : "Business Websites",
      desc: ar ? "حضور رقمي قوي واحترافي لنشاطك." : "A strong digital presence for your business."
    }
  ];

  const steps = [
    [ar ? "01" : "01", ar ? "نفهم فكرتك" : "DISCOVER", ar ? "نتعرف على مشروعك وأهدافك." : "We understand your vision and goals."],
    ["02", ar ? "نرسم التجربة" : "DESIGN", ar ? "نصمم شكل الموقع وتجربته." : "We create your visual direction."],
    ["03", ar ? "نبني الموقع" : "DEVELOP", ar ? "نحول التصميم إلى موقع حقيقي." : "We turn the design into a working website."],
    ["04", ar ? "نطلق المشروع" : "LAUNCH", ar ? "نختبر الموقع ونجهزه للنشر." : "We test, refine and launch."]
  ];

  function submitForm(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const message = [
      "SOVARA DIGITAL - New Project Inquiry",
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Business: ${form.get("business")}`,
      `Service: ${form.get("service")}`,
      `Budget: ${form.get("budget")}`,
      `Details: ${form.get("details")}`
    ].join("\n");

    // أضيفي رقم واتساب الدولي بدون علامة + بعد تأكيده.
    const whatsappNumber = "";

    if (!whatsappNumber) {
      alert(ar ? "نموذجك جاهز، لكن يلزم إضافة رقم واتساب قبل الإرسال." : "The form is ready. Add your WhatsApp number to activate sending.");
      return;
    }

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className="app" dir={ar ? "rtl" : "ltr"}>
      <div className="grain" />

      <header className="header">
        <a className="brand" href="#home">
          <span className="brand-mark">S<span>.</span></span>
          <span>SOVARA <b>DIGITAL</b></span>
        </a>

        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">
          {menu ? <X /> : <Menu />}
        </button>

        <nav className={menu ? "navigation open" : "navigation"}>
          {["home", "about", "services", "work", "contact"].map((id, i) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{t.nav[i]}</a>
          ))}
        </nav>

        <button className="lang-button" onClick={() => setLang(ar ? "en" : "ar")}>
          <Globe size={15} /> {ar ? "EN" : "AR"}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="glow glow-a" />
          <div className="glow glow-b" />

          <div className="hero-copy">
            <div className="eyebrow"><span /> {t.heroTag}</div>
            <h1>{t.heroTitle.split(ar ? "،" : ".")[0]} <span>{ar ? "ونحولها إلى تجارب رقمية." : "WE BUILD DIGITAL EXPERIENCES."}</span></h1>
            <p>{t.heroDesc}</p>
            <div className="hero-buttons">
              <a className="primary-btn" href="#work">{t.work} <ArrowUpRight size={18} /></a>
              <a className="text-btn" href="#contact">{t.start} <ArrowUpRight size={17} /></a>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-circle circle-one" />
            <div className="art-circle circle-two" />
            <div className="art-shape"><span>S</span></div>
            <div className="art-spark spark-one">✳</div>
            <div className="art-spark spark-two">✦</div>
            <div className="art-caption">CREATIVITY<br />HAS NO LIMITS</div>
          </div>

          <div className="hero-footer">
            <span>SCROLL TO DISCOVER <ArrowDown size={13} /></span>
            <span>DESIGN / DEVELOP / CREATE</span>
            <span>EST. 2026</span>
          </div>
        </section>

        <div className="marquee">
          <div className="marquee-content">
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>THINK DIFFERENT <b>✳</b> CREATE BOLDLY <b>✳</b> BUILD THE FUTURE <b>✳</b></span>
            ))}
          </div>
        </div>

        <section className="section about" id="about">
          <div className="section-label"><span>{t.aboutTag}</span><span>CREATIVE MINDS. DIGITAL FUTURES.</span></div>
          <div className="about-layout">
            <h2>{t.aboutTitle}</h2>
            <div className="about-content">
              <Sparkles className="sparkle-icon" size={37} />
              <p>{t.aboutDesc}</p>
              <a href="#contact" className="under-link">{t.start} ↗</a>
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-label"><span>{t.servicesTag}</span><span>WHAT WE CREATE</span></div>
          <h2 className="section-title">{t.servicesTitle}</h2>
          <div className="services-grid">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.title}>
                  <div className="service-top"><span>0{i + 1}</span><Icon size={29} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <ArrowUpRight className="service-arrow" />
                </article>
              );
            })}
          </div>
        </section>

        <section className="section portfolio" id="work">
          <div className="section-label"><span>{t.portfolioTag}</span><span>SELECTED PROJECTS</span></div>
          <h2 className="section-title">{t.portfolioTitle}</h2>
          <div className="projects-grid">
            {PROJECTS.map(project => (
              <article className="project" key={project.number}>
                <div className={`project-image ${project.style}`}>
                  <div className="project-image-top">{project.name} <span>{project.number}</span></div>
                  {project.style === "badr" ? (
                    <div className="badr-art">
                      <span>AL BADR</span>
                      <strong>CRAFTED<br />FOR LIFE.</strong>
                      <i />
                    </div>
                  ) : (
                    <div className="next-art"><span>YOUR<br />IDEA.</span><Sparkles size={70} /></div>
                  )}
                  <div className="project-image-bottom">{project.category}</div>
                </div>
                <div className="project-description">
                  <div><h3>{project.name}</h3><p>{project.description}</p></div>
                  <span className="project-number">{project.number} ↗</span>
                </div>
              </article>
            ))}
          </div>
          <p className="portfolio-note">{ar ? "سيتم إضافة المزيد من المشاريع قريبًا." : "MORE CREATIVE PROJECTS COMING SOON."}</p>
        </section>

        <section className="section process">
          <div className="section-label"><span>{t.processTag}</span><span>OUR CREATIVE JOURNEY</span></div>
          <h2 className="section-title">{t.processTitle}</h2>
          <div className="steps-grid">
            {steps.map(step => (
              <article className="step" key={step[0]}>
                <span>{step[0]}</span><h3>{step[1]}</h3><p>{step[2]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-glow" />
          <div className="section-label"><span>{t.contactTag}</span><span>LET'S CREATE SOMETHING</span></div>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactDesc}</p>

          <form className="contact-form" onSubmit={submitForm}>
            <input name="name" placeholder={ar ? "اسمك" : "YOUR NAME"} required />
            <input name="email" type="email" placeholder={ar ? "بريدك الإلكتروني" : "YOUR EMAIL"} required />
            <input name="business" placeholder={ar ? "اسم النشاط أو الشركة" : "BUSINESS NAME"} />
            <select name="service" defaultValue="" required>
              <option value="" disabled>{ar ? "الخدمة المطلوبة" : "SELECT A SERVICE"}</option>
              <option>Website Design</option>
              <option>Website Development</option>
              <option>E-commerce</option>
              <option>Business Website</option>
              <option>Other</option>
            </select>
            <select name="budget" defaultValue="">
              <option value="" disabled>{ar ? "الميزانية التقريبية" : "PROJECT BUDGET"}</option>
              <option>Under $300</option>
              <option>$300 - $700</option>
              <option>$700 - $1500</option>
              <option>$1500+</option>
              <option>Not decided</option>
            </select>
            <textarea name="details" rows="5" placeholder={ar ? "احكيلنا عن فكرتك..." : "TELL US ABOUT YOUR PROJECT..."} required />
            <button className="primary-btn submit-btn" type="submit">{ar ? "إرسال طلب المشروع" : "SEND PROJECT INQUIRY"} <Send size={17} /></button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#home">SOVARA<span>.</span></a>
        <p>CREATIVE MINDS. DIGITAL EXPERIENCES.</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
        <div className="footer-bottom">
          <span>© 2026 SOVARA DIGITAL. ALL RIGHTS RESERVED.</span>
          <span>DESIGNED WITH CREATIVITY ✳</span>
        </div>
      </footer>
    </div>
  );
}