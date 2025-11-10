import React from "react";

// RaskMedia.dk - Single-file React component (clean, production-safe)
// Instructions:
// - Replace LOGO_SRC with the path to your logo (e.g. "/logo.svg").
// - Replace HERO_IMAGE with your public image URL or a path in the public folder.
// - Replace BOOK_ME_LINK with your SimplyBooking or Calendly link.
// - Replace CONTACT_EMAIL with your contact email.

const LOGO_SRC = "/logo.svg";
const HERO_IMAGE = "https://image2url.com/images/1762779875177-6f8ccd6e-d618-4290-8508-de12a07cc392.png";
const BOOK_ME_LINK = "https://raskmediadk.simplybooking.io/v2/";
const CONTACT_EMAIL = "kontakt@raskmedia.dk";

// Small helper: safeLink ensures we always pass a string URL to href attributes
function safeLink(url) {
  if (typeof url === "string") return url;
  return "#";
}

function Header() {
  return (
    <header style={{borderBottom: "1px solid #e5e7eb"}}>
      <div style={{maxWidth: 1100, margin: "0 auto", padding: "18px 24px", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <div style={{display: "flex", alignItems: "center", gap: 12}}>
          <img src={LOGO_SRC} alt="RaskMedia logo" style={{height: 40, width: "auto"}} />
          <span style={{fontWeight: 600, color: "#111827"}}>RaskMedia</span>
        </div>
        <nav style={{display: "flex", gap: 18}}>
          <a href="#home" style={{textDecoration: "none", color: "#374151"}}>Forside</a>
          <a href="#services" style={{textDecoration: "none", color: "#374151"}}>Services</a>
          <a href="#about" style={{textDecoration: "none", color: "#374151"}}>Om os</a>
          <a href="#contact" style={{textDecoration: "none", color: "#374151"}}>Kontakt</a>
          <a href={safeLink(BOOK_ME_LINK)} target="_blank" rel="noreferrer" style={{padding: "8px 12px", border: "1px solid #d1d5db", borderRadius: 6, textDecoration: "none", color: "#111827"}}>Book møde</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" style={{background: "#ffffff", color: "#111827"}}>
      <div style={{maxWidth: 1100, margin: "0 auto", padding: "48px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "center"}}>
        <div>
          <h1 style={{fontSize: 40, lineHeight: 1.05, margin: 0, fontWeight: 800}}>Vi gør små brands store.</h1>
          <p style={{marginTop: 18, color: "#6b7280", maxWidth: 560}}>RaskMedia hjælper små virksomheder med at blive synlige gennem målrettet marketing — professionel video, content og SO-ME strategier. Moderne. Effektivt. Troværdigt.</p>
          <div style={{marginTop: 22, display: "flex", gap: 12}}>
            <a href="#services" style={{padding: "10px 16px", border: "1px solid #111827", borderRadius: 8, textDecoration: "none", fontWeight: 600, color: "#111827"}}>Se vores services</a>
            <a href={safeLink(BOOK_ME_LINK)} target="_blank" rel="noreferrer" style={{padding: "10px 16px", borderRadius: 8, textDecoration: "none", fontWeight: 600, color: "#111827", background: "#f9fafb"}}>Book møde</a>
          </div>
        </div>

        <div style={{borderRadius: 12, overflow: "hidden", background: "#f3f4f6", height: 360, display: "flex", alignItems: "center", justifyContent: "center"}}>
          {/* Use an <img> with a string URL only - prevents passing objects to JSX */}
          <img src={HERO_IMAGE} alt="Hero visual" style={{width: "100%", height: "100%", objectFit: "cover"}} />
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" style={{background: "#f9fafb", color: "#111827"}}>
      <div style={{maxWidth: 1100, margin: "0 auto", padding: "48px 24px", textAlign: "center"}}>
        <h2 style={{fontSize: 28, margin: 0, fontWeight: 700}}>Vores services</h2>
        <p style={{marginTop: 12, color: "#6b7280"}}>Tre skræddersyede pakker designet til små virksomheder.</p>

        <div style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginTop: 28}}>
          <div style={{background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #e5e7eb", textAlign: "left"}}>
            <div style={{fontSize: 22}}>🎥</div>
            <h3 style={{marginTop: 10, marginBottom: 8}}>Videoproduktion</h3>
            <p style={{color: "#6b7280"}}>Vi laver professionelle videoer — fra koncept og optagelse til færdig redigering. Perfekt til website, SoMe og annoncer.</p>
            <a href={safeLink(BOOK_ME_LINK)} target="_blank" rel="noreferrer" style={{display: "inline-block", marginTop: 12, padding: "8px 12px", border: "1px solid #111827", borderRadius: 8, textDecoration: "none", fontWeight: 600}}>Book videooptagelse</a>
          </div>

          <div style={{background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #e5e7eb", textAlign: "left"}}>
            <div style={{fontSize: 22}}>📸</div>
            <h3 style={{marginTop: 10, marginBottom: 8}}>Content & Posts</h3>
            <p style={{color: "#6b7280"}}>Fotografering, billedbehandling og content-planlægning til dine opslag — skalerbar og professionel visuel kommunikation.</p>
            <a href="#contact" style={{display: "inline-block", marginTop: 12, padding: "8px 12px", border: "1px solid #111827", borderRadius: 8, textDecoration: "none", fontWeight: 600}}>Kontakt os</a>
          </div>

          <div style={{background: "#fff", padding: 20, borderRadius: 12, border: "1px solid #e5e7eb", textAlign: "left"}}>
            <div style={{fontSize: 22}}>🚀</div>
            <h3 style={{marginTop: 10, marginBottom: 8}}>SO-ME Strategier</h3>
            <p style={{color: "#6b7280"}}>Vi hjælper jer med strategier til sociale medier (SO-ME), så I selv kan løfte jeres brand og engagere kunderne.</p>
            <a href={safeLink(BOOK_ME_LINK)} target="_blank" rel="noreferrer" style={{display: "inline-block", marginTop: 12, padding: "8px 12px", border: "1px solid #111827", borderRadius: 8, textDecoration: "none", fontWeight: 600}}>Se ledige tider & book</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{background: "#ffffff", color: "#111827"}}>
      <div style={{maxWidth: 900, margin: "0 auto", padding: "48px 24px", textAlign: "center"}}>
        <h2 style={{fontSize: 28, margin: 0, fontWeight: 700}}>Om RaskMedia</h2>
        <p style={{marginTop: 12, color: "#6b7280"}}>Vi er et lille, dedikeret team med erfaring i videoproduktion, content creation og udvikling af SO-ME strategier. Vores mission er at løfte små virksomheder med ærlige, effektive og målbare løsninger.</p>
      </div>
    </section>
  );
}

function Contact() {
  // make sure email is a string before rendering
  const email = typeof CONTACT_EMAIL === "string" ? CONTACT_EMAIL : "";

  return (
    <section id="contact" style={{background: "#f9fafb", color: "#111827"}}>
      <div style={{maxWidth: 700, margin: "0 auto", padding: "48px 24px", textAlign: "center"}}>
        <h2 style={{fontSize: 24, margin: 0, fontWeight: 700}}>Kontakt</h2>
        <p style={{marginTop: 12, color: "#6b7280"}}>Skriv til os — vi svarer typisk inden for 1-2 hverdage.</p>

        <form action={"mailto:" + email} method="POST" encType="text/plain" style={{marginTop: 18, display: "grid", gap: 12}}>
          <label style={{display: "flex", flexDirection: "column", textAlign: "left"}}>
            <span style={{fontSize: 14, color: "#374151"}}>Navn</span>
            <input name="name" required style={{marginTop: 6, padding: 10, borderRadius: 8, border: "1px solid #e5e7eb"}} />
          </label>

          <label style={{display: "flex", flexDirection: "column", textAlign: "left"}}>
            <span style={{fontSize: 14, color: "#374151"}}>E-mail</span>
            <input name="email" type="email" required style={{marginTop: 6, padding: 10, borderRadius: 8, border: "1px solid #e5e7eb"}} />
          </label>

          <label style={{display: "flex", flexDirection: "column", textAlign: "left"}}>
            <span style={{fontSize: 14, color: "#374151"}}>Besked</span>
            <textarea name="message" rows={5} required style={{marginTop: 6, padding: 10, borderRadius: 8, border: "1px solid #e5e7eb"}} />
          </label>

          <div style={{display: "flex", gap: 12, justifyContent: "center", marginTop: 6}}>
            <button type="submit" style={{padding: "10px 16px", borderRadius: 8, border: "1px solid #111827", background: "white", fontWeight: 700}}>Send</button>
            <a href={safeLink(BOOK_ME_LINK)} target="_blank" rel="noreferrer" style={{alignSelf: "center", textDecoration: "underline"}}>Eller book et møde</a>
          </div>
        </form>

        <div style={{marginTop: 18, color: "#6b7280"}}>E-mail: <span style={{fontWeight: 600, color: "#111827"}}>{email}</span></div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{background: "#ffffff", color: "#6b7280", borderTop: "1px solid #e5e7eb"}}>
      <div style={{maxWidth: 1100, margin: "0 auto", padding: "24px", display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        <div style={{fontSize: 13}}>© {new Date().getFullYear()} RaskMedia — Alle rettigheder forbeholdes</div>
        <div style={{fontSize: 13}}>
          <a href="#" style={{textDecoration: "none", color: "#6b7280"}}>Privatliv</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial"}}>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
