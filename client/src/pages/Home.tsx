/**
 * Direção visual: Arquivo de Texturas — editorial beauty minimalism, luxo discreto,
 * composição assimétrica, cachos como matéria de marca e Âmbar de Fibra como assinatura.
 * Este arquivo concentra conteúdo facilmente editável e mantém os dados ausentes como placeholders.
 */
import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  MoveUpRight,
  X,
} from "lucide-react";

const ASSETS = {
  hero: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/jzqhrAtqBDSoKFqV.jpg",
  editorial: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/YylrpJFCfwqxoFiO.jpg",
  detail: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/oOrKfPXNHAtczxQa.jpg",
  space: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/FTcUUXaJEWjDUnOD.jpg",
  mark: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/xMBKNQFdSzsIdaas.png",
};

const CONTACT = {
  whatsappUrl:
    "https://wa.me/SEU_NUMERO_WHATSAPP?text=Ol%C3%A1%2C%20quero%20agendar%20meu%20hor%C3%A1rio.",
  instagramUrl: "https://www.instagram.com/SEU_INSTAGRAM/",
  mapsUrl: "https://www.google.com/maps",
};

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];

const services = [
  {
    index: "01",
    title: "Corte personalizado",
    description: "Um corte pensado para valorizar movimento, textura e identidade.",
  },
  {
    index: "02",
    title: "Cuidados para cachos",
    description: "Técnicas e cuidados voltados para valorizar a beleza natural dos cabelos cacheados.",
  },
  {
    index: "03",
    title: "Finalização",
    description: "Definição e acabamento para destacar o melhor de cada textura.",
  },
  {
    index: "04",
    title: "Tratamentos capilares",
    description: "Cuidados personalizados para manter a saúde e beleza dos fios.",
  },
  {
    index: "05",
    title: "Transformação de estilo",
    description: "Uma experiência pensada para quem busca renovação sem perder sua identidade.",
  },
];

const steps = [
  ["01", "Conheça", "Um atendimento que começa entendendo você e seu cabelo."],
  ["02", "Planeje", "Técnica e cuidado para encontrar a melhor proposta."],
  ["03", "Transforme", "Uma experiência personalizada do início ao fim."],
  ["04", "Valorize", "Um resultado que respeita sua identidade e sua beleza natural."],
];

const gallery = [
  { src: ASSETS.editorial, alt: "Cachos volumosos em retrato editorial", label: "Textura / volume / 01", className: "gallery-tall" },
  { src: ASSETS.detail, alt: "Detalhe de fios cacheados em definição", label: "Definição / fibra / 02", className: "gallery-detail" },
  { src: ASSETS.hero, alt: "Perfil de mulher com cachos naturais em movimento", label: "Movimento / densidade / 03", className: "gallery-wide" },
  { src: ASSETS.space, alt: "Interior sofisticado do espaço Luca Belo Conceito", label: "Cuidado / espaço / 04", className: "gallery-space" },
  { src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/ListaffgHwqKvafD.jpg", alt: "Retrato editorial de pessoa ruiva", label: "Ruivo / presença / 05", className: "" },
  { src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/zpLrYSJnCAvRsAIH.jpg", alt: "Retrato editorial de pessoa loira", label: "Loiro / luz / 06", className: "" },
  { src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/dNIevjjaxurtILoU.jpg", alt: "Retrato editorial de pessoa branca", label: "Clareza / identidade / 07", className: "" },
  { src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/eMnEsIWBlwQrXbeL.jpg", alt: "Mulher negra com cachos volumosos em retrato editorial", label: "Volume / raiz / 08", className: "" },
  { src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/exGWfyhrgBnjjXic.jpg", alt: "Mulher de pele morena com cachos volumosos", label: "Textura / amplitude / 09", className: "" },
  { src: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663911480749/zQxGJbakQeUXquEx.jpg", alt: "Mulher branca com cabelos castanhos cacheados e volumosos", label: "Cachos / presença / 10", className: "" },
];

function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, href: string, closeMenu?: () => void) {
  if (href.startsWith("#")) {
    event.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    closeMenu?.();
  }
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonialState = useMemo(
    () => ({
      label: "Depoimentos",
      title: "A voz de quem vive a experiência.",
      body: "Depoimentos reais serão publicados aqui quando forem fornecidos e autorizados.",
    }),
    [],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const changeTestimonial = (direction: number) => {
    setActiveTestimonial((current) => (current + direction + 3) % 3);
  };

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand-lockup" href="#inicio" onClick={(event) => scrollToSection(event, "#inicio")} aria-label="Luca Belo Conceito, início">
          <img className="brand-mark" src={ASSETS.mark} alt="" />
          <span className="brand-name">
            Luca Belo
            <small>Conceito</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={(event) => scrollToSection(event, item.href)}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
          Agendar horário <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>

        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)}>
          <span className="sr-only">{menuOpen ? "Fechar menu" : "Abrir menu"}</span>
          {menuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>

        <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} id="mobile-menu">
          <div className="mobile-menu-inner">
            <p className="eyebrow">Navegação / Luca Belo Conceito</p>
            {navigation.map((item, index) => (
              <a key={item.href} href={item.href} onClick={(event) => scrollToSection(event, item.href, () => setMenuOpen(false))}>
                <span>0{index + 1}</span>
                {item.label}
              </a>
            ))}
            <a className="mobile-menu-cta" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
              Agendar pelo WhatsApp <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <img className="hero-image" src={ASSETS.hero} alt="Mulher com cabelos cacheados naturais em movimento" />
          <div className="hero-scrim" />
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="hero-content container">
            <div className="hero-kicker" data-reveal>
              <span className="eyebrow">Estúdio de beleza natural</span>
              <span className="eyebrow-rule" />
              <span className="eyebrow">São Paulo / Brasil</span>
            </div>
            <div className="hero-copy" data-reveal>
              <p className="hero-index">01 — Identidade em movimento</p>
              <h1>
                Cachos não
                <em> se domam.</em>
                <br />
                <span>Se valorizam.</span>
              </h1>
              <p className="hero-description">Técnica, cuidado e personalidade para valorizar a beleza única de cada cabelo.</p>
              <div className="hero-actions">
                <a className="button button-light" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
                  Agendar horário <ArrowUpRight size={16} />
                </a>
                <a className="text-link light-link" href="#experiencia" onClick={(event) => scrollToSection(event, "#experiencia")}>
                  Conhecer a experiência <ArrowDown size={15} />
                </a>
              </div>
            </div>
          </div>
          <div className="hero-footer container">
            <span>Scroll para explorar</span>
            <span className="hero-footer-line" />
            <span>01 / 08</span>
          </div>
        </section>

        <section className="manifesto-section" id="sobre">
          <div className="manifesto-stamp" data-reveal>
            <img src={ASSETS.mark} alt="" />
            <span>Desde<br />a raiz</span>
          </div>
          <div className="container manifesto-layout">
            <div className="section-meta" data-reveal>
              <span className="section-number">02</span>
              <span className="section-label">Sobre / Autoridade</span>
            </div>
            <div className="manifesto-heading" data-reveal>
              <p className="eyebrow">Cada cacho conta uma história.</p>
              <h2>Beleza que<br /><em>tem textura.</em></h2>
            </div>
            <div className="manifesto-image-wrap" data-reveal>
              <img src={ASSETS.editorial} alt="Retrato editorial de cabelo cacheado com volume natural" />
              <span className="image-caption">Arquivo de texturas / 02</span>
            </div>
            <div className="manifesto-copy" data-reveal>
              <p>Não existe um cabelo igual ao outro. Por isso, cada atendimento é pensado respeitando textura, movimento, identidade e as características únicas de cada pessoa.</p>
              <a className="text-link dark-link" href="#servicos" onClick={(event) => scrollToSection(event, "#servicos")}>
                Conheça nosso olhar <MoveUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section className="services-section" id="servicos">
          <div className="container">
            <div className="section-intro services-intro" data-reveal>
              <div className="section-meta"><span className="section-number">03</span><span className="section-label">Serviços / Precisão</span></div>
              <h2>Cuidado em<br /><em>cada detalhe.</em></h2>
              <p>Uma proposta desenhada para acompanhar a sua textura — não para uniformizá-la.</p>
            </div>
            <div className="services-list">
              {services.map((service) => (
                <article className="service-row" key={service.index} data-reveal>
                  <span className="service-index">{service.index}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-arrow"><ArrowUpRight size={18} strokeWidth={1.4} /></span>
                </article>
              ))}
            </div>
            <div className="services-note" data-reveal>
              <span className="eyebrow">Arquivo / sem tabela genérica</span>
              <p>O valor de cada proposta é construído a partir do que o seu cabelo precisa. Consulte disponibilidade pelo WhatsApp.</p>
            </div>
          </div>
        </section>

        <section className="experience-section" id="experiencia">
          <div className="experience-image-column" data-reveal>
            <img src={ASSETS.detail} alt="Detalhe de cachos definidos e fios naturais" />
            <div className="vertical-caption">Técnica / movimento / cuidado</div>
          </div>
          <div className="container experience-content">
            <div className="section-meta" data-reveal><span className="section-number">04</span><span className="section-label">Experiência / Método</span></div>
            <div className="experience-heading" data-reveal>
              <p className="eyebrow">Um processo, quatro movimentos.</p>
              <h2>Seu cabelo.<br /><em>Sua identidade.</em></h2>
              <p className="experience-lead">Cada textura possui características próprias. Cada movimento importa. Cada detalhe faz parte do resultado.</p>
            </div>
            <div className="steps-list">
              {steps.map(([number, title, copy]) => (
                <div className="step-item" key={number} data-reveal>
                  <span className="step-number">{number}</span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gallery-section" id="galeria">
          <div className="container gallery-header" data-reveal>
            <div className="section-meta"><span className="section-number">05</span><span className="section-label">Galeria / Arquivo visual</span></div>
            <div><p className="eyebrow">Olhe de perto</p><h2>Cachos reais.<br /><em>Identidades únicas.</em></h2></div>
            <p className="gallery-intro">Texturas, cortes, definição e bastidores de uma beleza que não precisa ser traduzida.</p>
          </div>
          <div className="container gallery-grid">
            {gallery.map((item) => (
              <figure className={`gallery-item ${item.className}`} key={item.src} data-reveal>
                <img src={item.src} alt={item.alt} />
                <figcaption><span>{item.label}</span><ArrowUpRight size={16} /></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="voices-section" aria-labelledby="voices-title">
          <div className="container voices-layout">
            <div className="voices-side" data-reveal>
              <div className="section-meta"><span className="section-number">06</span><span className="section-label">{testimonialState.label} / Escuta</span></div>
              <span className="voices-mark">“</span>
              <p>Uma experiência construída com tempo, presença e respeito pela beleza que já existe em você.</p>
            </div>
            <div className="voices-card" data-reveal>
              <p className="eyebrow">{testimonialState.label}</p>
              <h2 id="voices-title">{testimonialState.title}</h2>
              <div className="voice-empty-state">
                <span className="voice-index">0{activeTestimonial + 1} / 03</span>
                <p>{testimonialState.body}</p>
                <span className="demo-note">Conteúdo reservado para relatos reais.</span>
              </div>
              <div className="carousel-controls">
                <button type="button" aria-label="Depoimento anterior" onClick={() => changeTestimonial(-1)}><ChevronLeft size={18} /></button>
                <div className="carousel-dots" aria-hidden="true">{[0, 1, 2].map((item) => <span className={item === activeTestimonial ? "active" : ""} key={item} />)}</div>
                <button type="button" aria-label="Próximo depoimento" onClick={() => changeTestimonial(1)}><ChevronRight size={18} /></button>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-glow" aria-hidden="true" />
          <div className="container cta-inner" data-reveal>
            <div className="section-meta"><span className="section-number">07</span><span className="section-label">Próximo movimento / WhatsApp</span></div>
            <p className="eyebrow">O seu cabelo já sabe o caminho.</p>
            <h2>Seus cachos merecem<br /><em>ser valorizados.</em></h2>
            <p>Agende seu horário e viva uma experiência pensada para respeitar a beleza e a identidade do seu cabelo.</p>
            <a className="button button-amber" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">Agendar meu horário <ArrowUpRight size={17} /></a>
          </div>
        </section>

        <section className="instagram-section" aria-labelledby="instagram-title">
          <div className="container instagram-head" data-reveal>
            <div className="section-meta"><span className="section-number">08</span><span className="section-label">Instagram / Acompanhe</span></div>
            <div><p className="eyebrow">Bastidores do conceito</p><h2 id="instagram-title">Acompanhe nossa<br /><em>identidade.</em></h2></div>
            <a className="text-link dark-link" href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">Seguir no Instagram <Instagram size={15} /></a>
          </div>
          <div className="container instagram-grid" data-reveal>
            {[ASSETS.hero, ASSETS.detail, ASSETS.editorial, ASSETS.space].map((src, index) => (
              <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className="instagram-tile" key={src} aria-label={`Abrir Instagram — imagem ${index + 1}`}>
                <img src={src} alt={["Cachos naturais em movimento", "Definição de fios cacheados", "Retrato de textura natural", "Ambiente do estúdio"][index]} />
                <span><Instagram size={14} /> 0{index + 1}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="container contact-layout">
            <div className="contact-copy" data-reveal>
              <p className="eyebrow">Contato / Vamos conversar</p>
              <h2>Agende sua<br /><em>experiência.</em></h2>
              <p>O próximo passo é simples. Escolha o canal que faz sentido para você e vamos encontrar o melhor momento.</p>
              <a className="button button-dark" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">Agendar pelo WhatsApp <MessageCircle size={16} /></a>
            </div>
            <div className="contact-links" data-reveal>
              <a className="contact-link" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer"><span><small>01 / Canal direto</small>WhatsApp</span><ArrowUpRight size={19} /></a>
              <a className="contact-link" href={CONTACT.instagramUrl} target="_blank" rel="noreferrer"><span><small>02 / Acompanhe</small>Instagram</span><ArrowUpRight size={19} /></a>
              <a className="contact-link" href={CONTACT.mapsUrl} target="_blank" rel="noreferrer"><span><small>03 / Visite nosso espaço</small>Localização</span><MapPin size={19} /></a>
            </div>
            <div className="contact-place" data-reveal><span className="eyebrow">Onde estamos</span><strong>[ENDEREÇO]</strong><span>[HORÁRIO DE FUNCIONAMENTO]</span><a href={CONTACT.mapsUrl} target="_blank" rel="noreferrer">Como chegar <ArrowUpRight size={14} /></a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-top">
          <a className="brand-lockup footer-brand" href="#inicio" onClick={(event) => scrollToSection(event, "#inicio")}>
            <img className="brand-mark" src={ASSETS.mark} alt="" />
            <span className="brand-name">Luca Belo<small>Conceito</small></span>
          </a>
          <p className="footer-essence">Identidade.<br />Técnica.<br /><em>Beleza.</em></p>
          <div className="footer-nav"><span className="eyebrow">Explorar</span>{navigation.map((item) => <a key={item.href} href={item.href} onClick={(event) => scrollToSection(event, item.href)}>{item.label}</a>)}</div>
          <div className="footer-nav"><span className="eyebrow">Conectar</span><a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">Instagram</a><a href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a><a href={CONTACT.mapsUrl} target="_blank" rel="noreferrer">[ENDEREÇO]</a></div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Luca Belo Conceito.</span><span>Todos os direitos reservados.</span><span>Feito para valorizar o que é seu.</span></div>
      </footer>

      <a className="whatsapp-float" href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Agendar pelo WhatsApp"><MessageCircle size={22} strokeWidth={1.7} /><span>WhatsApp</span></a>
    </div>
  );
}
