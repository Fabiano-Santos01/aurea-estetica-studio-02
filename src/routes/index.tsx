import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { scrollScrubScenes, scrollScrubTheme } from "@/scroll-scrub-scenes";

export const Route = createFileRoute("/")({ component: Index });

const treatments = [
  { title: "Qualidade da pele", text: "Protocolos de cuidado facial pensados para textura, viço e equilíbrio, sempre após avaliação individual.", tag: "Pele" },
  { title: "Contorno e harmonia", text: "Abordagens personalizadas que consideram proporções, características e objetivos de cada pessoa.", tag: "Harmonia" },
  { title: "Tecnologias estéticas", text: "Recursos selecionados conforme indicação, histórico e avaliação profissional. A tecnologia acompanha o cuidado, não o contrário.", tag: "Tecnologia" },
  { title: "Bem-estar e prevenção", text: "Rotinas e orientações para cuidar da pele de forma consistente, consciente e possível no dia a dia.", tag: "Continuidade" },
];
const questions = [
  ["Como funciona a primeira avaliação?", "A conversa inicial é dedicada a entender suas necessidades, histórico e expectativas. A indicação de qualquer procedimento depende de avaliação profissional."],
  ["Os tratamentos são definidos na primeira visita?", "Não necessariamente. O plano é individual e pode exigir avaliação complementar. Nenhum procedimento deve ser realizado sem indicação e consentimento."],
  ["Os resultados são iguais para todas as pessoas?", "Não. Resposta, indicação e evolução variam de pessoa para pessoa. Não existe resultado universal ou garantido."],
  ["Como faço para agendar?", "Use o formulário demonstrativo desta página. Nesta versão de portfólio, os dados não são enviados nem armazenados."],
];

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setSent(true); }
  return (
    <main className="aurea-site">
      <header className="site-nav">
        <a className="brand-lockup" href="#top" aria-label="AURÉA, início"><span className="brand-mark">A</span><span>AURÉA<small>ESTÉTICA CONTEMPORÂNEA</small></span></a>
        <nav aria-label="Navegação principal"><a href="#filosofia">Filosofia</a><a href="#tratamentos">Tratamentos</a><a href="#espaco">O espaço</a><a href="#duvidas">Dúvidas</a><a href="#contato">Contato</a></nav>
        <a className="nav-cta" href="#agendar">Agendar avaliação <span>↗</span></a>
      </header>

      <div id="top" className="journey-wrap"><ScrollScrub scenes={scrollScrubScenes} theme={scrollScrubTheme} /><div className="hero-bottom"><span>BELEZA COM INTENÇÃO</span><a href="#filosofia">Conheça a AURÉA <span>↓</span></a></div></div>

      <section id="filosofia" className="manifesto section-pad">
        <div className="manifesto-index">AURÉA / NOSSA FILOSOFIA</div>
        <div className="manifesto-copy"><p className="manifesto-lead">A estética começa quando alguém realmente <em>escuta.</em></p><div className="manifesto-foot"><p>Mais do que seguir tendências, acreditamos em escolhas conscientes. Cada rosto tem história, cada pele tem seu tempo e cada plano merece ser pensado com atenção.</p></div></div>
      </section>

      <section id="tratamentos" className="treatments section-pad">
        <div className="section-heading"><div><span className="eyebrow">CUIDADO COM CRITÉRIO</span><h2>Um plano para<br/><em>cada pessoa.</em></h2></div><p>Conheça nossas frentes de cuidado. A indicação é sempre individual e acontece após avaliação profissional.</p></div>
        <div className="treatment-list">{treatments.map((t) => <article className="treatment-row"><div><h3>{t.title}</h3><p>{t.text}</p></div><span className="treatment-tag">{t.tag}</span><a href="#agendar" aria-label={`Consultar sobre ${t.title}`} className="row-arrow">↗</a></article>)}</div>
        <div className="treatment-image"><img src="/assets/aurea/hires/skincare-4x.webp" alt="Composição editorial de cuidados com a pele sobre pedra mineral"/><div className="image-note">O cuidado está nos detalhes.</div></div>
      </section>

      <section className="method section-pad">
        <div className="method-top"><span className="eyebrow">NOSSO MÉTODO</span><h2>Presença em<br/><em>cada etapa.</em></h2></div>
        <div className="method-steps"><article><span>01</span><h3>Escutar</h3><p>Entender sua história, rotina e expectativas antes de qualquer indicação.</p></article><article><span>02</span><h3>Avaliar</h3><p>Considerar características individuais, possibilidades e limites com transparência.</p></article><article><span>03</span><h3>Acompanhar</h3><p>Construir uma jornada responsável, com orientação e acompanhamento adequados.</p></article></div>
      </section>

      <section id="espaco" className="space-section"><div className="space-image"><img src="/assets/aurea/hires/reception-4x.webp" alt="Recepção contemporânea da clínica AURÉA"/></div><div className="space-copy"><span className="eyebrow">UM ESPAÇO PARA VOCÊ</span><h2>O tempo desacelera. <em>O cuidado acontece.</em></h2><p>Um ambiente pensado para acolher com privacidade, tranquilidade e atenção aos detalhes.</p><a className="text-link" href="#agendar">Conhecer a experiência <span>↗</span></a></div><div className="space-detail"><img src="/assets/aurea/hires/treatment-room-4x.webp" alt="Sala de atendimento com arquitetura em tons minerais e verde profundo"/><span>MATÉRIA, LUZ E ACOLHIMENTO</span></div></section>

      <section id="duvidas" className="faq-section section-pad"><div className="faq-intro"><span className="eyebrow">ANTES DE COMEÇAR</span><h2>Suas dúvidas<br/><em>importam.</em></h2><p>Informação clara também faz parte do cuidado.</p></div><div className="faq-list">{questions.map(([q,a],i)=><article className={`faq-item ${openFaq===i?"is-open":""}`} key={q}><button type="button" aria-expanded={openFaq===i} onClick={()=>setOpenFaq(openFaq===i?null:i)}><span>{q}</span><b>{openFaq===i?"−":"+"}</b></button>{openFaq===i&&<p>{a}</p>}</article>)}</div></section>

      <section id="contato" className="contact-section section-pad">
        <div className="contact-heading"><span className="eyebrow">CANAIS DE ATENDIMENTO</span><h2>Estamos por<br/><em>perto.</em></h2><p>Escolha seu canal preferido para acompanhar a AURÉA e iniciar uma conversa.</p></div>
        <div className="contact-content">
          <a className="contact-whatsapp" href="https://wa.me/5511972307705" target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"><span className="contact-whatsapp-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9a8.4 8.4 0 1 1 16.2-3.8Z"/><path d="M8.8 8.1c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.5.9 1.2 1.5 2.1 2 .3.2.5.2.7-.1l.8-.9c.2-.2.4-.3.7-.2l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.8-2 .7-1.1-.1-2.5-.7-4.1-2.1-1.3-1.2-2.2-2.7-2.5-3.8-.3-1.1.1-1.9.6-2.2Z"/></svg></span><span><strong>Conversar pelo WhatsApp</strong><small>Atendimento e agendamento</small></span><span className="contact-arrow">↗</span></a>
          <div className="contact-socials"><span className="contact-social-label">ACOMPANHE A AURÉA</span><div className="social-links" aria-label="Redes sociais">
            <a className="social-icon" href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.8" r=".8" className="icon-fill"/></svg></a>
            <a className="social-icon" href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H8v3h2.6v8Z"/></svg></a>
            <a className="social-icon" href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h3c.2 2 1.3 3.5 3.5 4v3.1a8.5 8.5 0 0 1-3.5-1.2v6.2a6 6 0 1 1-6-6h.7v3.2a2.8 2.8 0 1 0 2.3 2.8Z"/></svg></a>
          </div></div>
        </div>
      </section>

      <section id="agendar" className="booking-section section-pad"><div className="booking-art"><img src="/assets/aurea/hires/consultation-4x.webp" alt="Profissional conversando com uma cliente durante uma avaliação"/><div className="booking-art-caption">ESCUTA ANTES DE QUALQUER ESCOLHA</div></div><div className="booking-copy"><span className="eyebrow">SEU PRÓXIMO PASSO</span><h2>Vamos conversar<br/><em>com calma.</em></h2><p>Conte como podemos entrar em contato. A primeira etapa é entender o que faz sentido para você.</p><form onSubmit={submit} className="booking-form"><label htmlFor="name">Seu nome</label><input id="name" name="name" autoComplete="name" placeholder="Como podemos chamar você?" required/><label htmlFor="contact">E-mail ou telefone</label><input id="contact" name="contact" autoComplete="email" placeholder="Seu melhor contato" required/><label htmlFor="interest">O que gostaria de conhecer?</label><select id="interest" name="interest" defaultValue=""><option value="" disabled>Selecione uma opção</option><option>Qualidade da pele</option><option>Contorno e harmonia</option><option>Tecnologias estéticas</option><option>Quero conversar primeiro</option></select><button className="submit-cta" type="submit">Solicitar contato <span>↗</span></button>{sent&&<p className="form-success" role="status">Esta é uma demonstração do portfólio. Nenhum dado foi enviado ou armazenado.</p>}<small>Formulário demonstrativo. Nenhuma informação é transmitida ou armazenada.</small></form></div></section>

      <footer className="site-footer"><a className="footer-brand" href="#top">AURÉA<span>ESTÉTICA CONTEMPORÂNEA</span></a><p>Naturalidade não é um padrão.<br/>É respeitar o que faz você ser você.</p><div className="footer-links"><a href="#filosofia">Filosofia</a><a href="#tratamentos">Tratamentos</a><a href="#agendar">Agendamento</a><a href="#contato">Contato</a></div><span className="copyright">© 2026 AURÉA. MARCA FICTÍCIA PARA PORTFÓLIO.</span></footer>
      <a className="wa-float" href="https://wa.me/5511972307705" target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9a8.4 8.4 0 1 1 16.2-3.8Z"/><path d="M8.8 8.1c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.5.9 1.2 1.5 2.1 2 .3.2.5.2.7-.1l.8-.9c.2-.2.4-.3.7-.2l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.8-2 .7-1.1-.1-2.5-.7-4.1-2.1-1.3-1.2-2.2-2.7-2.5-3.8-.3-1.1.1-1.9.6-2.2Z"/></svg><span className="wa-float-badge" aria-hidden="true">1</span></a>
    </main>
  );
}
