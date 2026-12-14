import React, { useEffect, useState } from "react";
import { articles } from "./articles.js";

const initialData = {
  services: [
    { id: "s1", title: "Bireysel Danışmanlık", description: "Ergen ve yetişkinlerle; kişinin ihtiyaçlarına, kendi hızına ve bireysel farklılıklarına duyarlı görüşmeler.", price: "50 dakika · Yüz yüze / online", icon: "○" },
    { id: "s2", title: "BDT ve EMDR Odaklı Çalışmalar", description: "Bilişsel Davranışçı yaklaşım ve EMDR’yi mesleki çalışmalarıma dahil ederek kişiye uygun bir yol izliyorum.", price: "Bireysel görüşmeler", icon: "⌁" },
    { id: "s3", title: "Ergen Danışmanlığı", description: "Ergenlik dönemine uyum, kimlik gelişimi, sınav kaygısı ve akran ilişkileri üzerine bireysel görüşmeler.", price: "50 dakika · Yüz yüze / online", icon: "◇" },
    { id: "s4", title: "Sanat Temelli Grup Çalışmaları", description: "Sanat yoluyla kendini ifade etmeye ve içsel kaynakları keşfetmeye alan açan grup çalışmaları.", price: "Grup çalışmaları", icon: "⌁" },
    { id: "s5", title: "Yaratıcı Atölyeler", description: "Yaratıcılığı ve kendini keşfetmeyi odağına alan atölye buluşmaları.", price: "Atölye çalışmaları", icon: "✳" },
  ],
  posts: [
    { id: "p1", title: "Kendine şefkat göstermeyi öğrenmek", category: "İYİ OLMA HALİ", date: "12 MAYIS 2025", excerpt: "Kendimizle kurduğumuz ilişki, hayatımızdaki her ilişkiye eşlik eder. Peki bu ilişkiyi nasıl yumuşatabiliriz?" },
    { id: "p2", title: "Kaygı ile kalabilmek", category: "DUYGULAR", date: "28 NİSAN 2025", excerpt: "Kaygıyı susturmaya çalışmak yerine onu duymaya başladığımızda, bize anlatmak istediği şeyleri keşfedebiliriz." },
    { id: "p3", title: "Sınırlar, yakınlık ve kendimiz", category: "İLİŞKİLER", date: "04 NİSAN 2025", excerpt: "Sınır koymak uzaklaşmak değil; ilişkide kendimize de bir yer açabilmektir." },
  ],
  trainings: [
    { id: "t1", title: "EMDR Eğitimi", provider: "Türk Psikologlar Derneği" },
    { id: "t2", title: "Bilişsel Davranışçı Terapi Eğitimi", provider: "Prof. Dr. Itır Tarı Cömert" },
    { id: "t3", title: "Nörobilim Temelli Pozitif Psikoterapi Eğitimi", provider: "Üsküdar Üniversitesi" },
    { id: "t4", title: "Sanat Terapisi Eğitimi", provider: "Doç. Dr. Volkan Demir" },
    { id: "t5", title: "Aile Danışmanlığı Eğitimi", provider: "Üsküdar Üniversitesi" },
    { id: "t6", title: "Kısa Süreli Çözüm Odaklı Terapi Programı", provider: "Dr. Nevin Dölek" },
  ],
  appointments: [],
  settings: {
    email: "info@psikologbusecoskun.com",
    phone: "0530 299 41 64",
    address: "İstanbul / Suadiye · Yüz yüze ve online",
    hours: "Pazar hariç, 11.00 — 21.00",
    instagram: "psk.busecoskun",
    heroImage: "/buse-coskun.jpeg",
    aboutImage: "/buse-coskun.jpeg",
  },
};

function Brand({ footer = false, homeHref = "#home" }) {
  return footer ? (
    <a className="footer-brand" href={homeHref}>Buse <em>Coşkun</em></a>
  ) : (
    <a className="brand" href={homeHref} aria-label="Buse Coşkun, ana sayfa">
      <span className="brand-mark">b.</span><span className="brand-name">Buse Coşkun</span>
    </a>
  );
}

function Eyebrow({ children, className = "" }) {
  return <div className={`eyebrow ${className}`}>{children}</div>;
}

function ArrowIcon({ className = "" }) {
  return <svg className={className} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" /></svg>;
}

function SparkleIcon({ className = "" }) {
  return <svg className={className} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="m12 1.5 2.65 7.85L22.5 12l-7.85 2.65L12 22.5l-2.65-7.85L1.5 12l7.85-2.65L12 1.5Z" fill="currentColor" /></svg>;
}

function Reveal({ children, className = "", direction = "up", ...props }) {
  return <div className={`reveal reveal-${direction} ${className}`} {...props}>{children}</div>;
}

function Header({ isSubpage = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionHref = section => isSubpage ? `/#${section}` : `#${section}`;
  return (
    <header className="site-header">
      <div className="wrap nav">
        <Brand homeHref={isSubpage ? "/" : "#home"} />
        <nav className={`nav-links${menuOpen ? " open" : ""}`} id="nav-links">
          <a href={sectionHref("about")} onClick={() => setMenuOpen(false)}>Hakkımda</a>
          <a href={sectionHref("focus")} onClick={() => setMenuOpen(false)}>Uzmanlık alanlarım</a>
          <a href="/yazilar/" onClick={() => setMenuOpen(false)}>Yazılar</a>
          <a href={sectionHref("contact")} onClick={() => setMenuOpen(false)}>İletişim</a>
        </nav>
        <div className="nav-right">
          <a className="pill dark" href={sectionHref("contact")}>İlk adımı at <ArrowIcon className="arrow" /></a>
          <button className="menu-toggle" aria-label="Menüyü aç" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "×" : "☰"}</button>
        </div>
      </div>
    </header>
  );
}

function Marquee() {
  const line = <span key="line">Kendine alan aç <i><SparkleIcon /></i> Kendini duymaya başla <i><SparkleIcon /></i> Değişim içeriden başlar <i><SparkleIcon /></i></span>;
  return <div className="marquee" aria-label="Kendine alan aç"><div className="marquee-track">{[0, 1, 2, 3].map(i => <span key={i}>{line.props.children}</span>)}</div></div>;
}

function ArticleCard({ article }) {
  return (
    <article className="article-card">
      <Eyebrow>{article.category}</Eyebrow>
      <h3><a href={`/yazilar/${article.slug}/`}>{article.title}</a></h3>
      <p>{article.excerpt}</p>
      <a className="article-card-link" href={`/yazilar/${article.slug}/`}>Yazıyı oku <ArrowIcon className="inline-arrow-icon" /></a>
    </article>
  );
}

function ArticlesSection() {
  return (
    <section className="article-section" id="articles">
      <div className="wrap">
        <header className="article-section-heading">
          <Eyebrow>Psikoloji üzerine</Eyebrow>
          <h2>Merak ettiklerinize<br /><em>birlikte bakalım.</em></h2>
          <p>Psikolojik danışmanlık, duygular ve ilişkiler hakkında bilgilendirici yazılar.</p>
        </header>
        <div className="article-card-grid">{articles.slice(0, 6).map(article => <ArticleCard key={article.slug} article={article} />)}</div>
        <a className="pill dark article-archive-link" href="/yazilar/">Tüm yazıları gör <ArrowIcon className="arrow" /></a>
      </div>
    </section>
  );
}

function ArticleArchive() {
  return (
    <main className="article-archive wrap">
      <nav className="article-breadcrumb" aria-label="İçerik yolu"><a href="/">Ana sayfa</a><span aria-hidden="true">/</span><span>Psikoloji yazıları</span></nav>
      <header className="article-archive-heading">
        <Eyebrow>Kadıköy · İstanbul · Online</Eyebrow>
        <h1>Psikoloji üzerine <em>yazılar.</em></h1>
        <p>Duygular, ilişkiler ve danışmanlık süreci hakkında bilgilendirici içerikler.</p>
      </header>
      <div className="article-card-grid">{articles.map(article => <ArticleCard key={article.slug} article={article} />)}</div>
    </main>
  );
}

function ArticleDetail({ article }) {
  const relatedArticles = articles.filter(item => item.slug !== article.slug && item.category === article.category).slice(0, 3);
  return (
    <main className="article-detail wrap">
      <nav className="article-breadcrumb" aria-label="İçerik yolu"><a href="/">Ana sayfa</a><span aria-hidden="true">/</span><a href="/yazilar/">Psikoloji yazıları</a><span aria-hidden="true">/</span><span>{article.title}</span></nav>
      <article>
        <header className="article-detail-heading">
          <Eyebrow>{article.category}</Eyebrow>
          <h1>{article.title}</h1>
          <p className="article-lead">{article.excerpt}</p>
          <p className="article-byline">Uzman Klinik Psikolog Buse Coşkun <span aria-hidden="true">·</span> Bilgilendirme yazısı</p>
        </header>
        <div className="article-body">
          <p className="article-intro">{article.intro}</p>
          {article.sections.map(section => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <aside className="article-disclaimer">Bu içerik genel bilgilendirme amacı taşır; tanı, tedavi veya kişiye özel profesyonel değerlendirme yerine geçmez.</aside>
          <section className="article-contact-cta">
            <Eyebrow>İletişim · Kadıköy / Suadiye</Eyebrow>
            <h2>Merak ettiklerinizi<br /><em>konuşabiliriz.</em></h2>
            <p>Yüz yüze görüşme veya İstanbul genelinde online danışmanlık seçenekleri hakkında bilgi alın.</p>
            <a className="pill dark" href="/#contact">İletişime geç <ArrowIcon className="arrow" /></a>
          </section>
        </div>
      </article>
      {relatedArticles.length > 0 && <aside className="related-articles"><h2>İlgili yazılar</h2><div className="article-card-grid">{relatedArticles.map(item => <ArticleCard key={item.slug} article={item} />)}</div></aside>}
    </main>
  );
}

function ArticleMetadata({ article, archive, missing }) {
  useEffect(() => {
    const title = article ? article.seoTitle : archive
      ? "Psikoloji Yazıları | Kadıköy ve İstanbul | Buse Coşkun"
      : missing ? "Sayfa Bulunamadı | Buse Coşkun" : "Uzman Klinik Psikolog Buse Coşkun | Suadiye, İstanbul";
    const description = article?.description || (archive
      ? "Duygular, ilişkiler ve psikolojik danışmanlık süreci üzerine Uzman Klinik Psikolog Buse Coşkun’un bilgilendirici yazıları."
      : "İstanbul Suadiye’de Uzman Klinik Psikolog Buse Coşkun’dan ergen ve yetişkinlere yüz yüze ve online psikolojik danışmanlık.");
    const path = article ? `/yazilar/${article.slug}/` : archive ? "/yazilar/" : missing ? window.location.pathname : "/";
    const canonicalUrl = new URL(path, window.location.origin).href;
    document.title = title;

    const setMeta = (selector, attribute, value, content) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, value);
        document.head.appendChild(element);
      }
      element.content = content;
    };
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:type"]', "property", "og:type", article ? "article" : "website");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.articleSchema = "true";
    if (article) {
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.description,
        author: { "@type": "Person", name: "Buse Coşkun" },
        publisher: { "@type": "Person", name: "Buse Coşkun" },
        mainEntityOfPage: canonicalUrl,
        inLanguage: "tr-TR",
      }).replace(/</g, "\\u003c");
      document.head.appendChild(script);
    }
    return () => script.remove();
  }, [article, archive, missing]);
  return null;
}

function Hero({ imageUrl }) {
  return (
    <section className="wrap hero" id="home">
      <div className="hero-copy">
        <Eyebrow className="hero-kicker">Uzman Klinik Psikolog &nbsp;·&nbsp; İstanbul</Eyebrow>
        <h1><Reveal direction="down">Kendinle</Reveal><Reveal>temas kur</Reveal></h1>
        <Reveal direction="down"><p>Uzman Klinik Psikolog Buse Coşkun olarak İstanbul Suadiye’de yüz yüze ve online; ergen ve yetişkinlerle psikolojik danışmanlık görüşmeleri yürütüyorum. Çalışmalarımda BDT, EMDR ve sanat temelli yaklaşımlara yer veriyorum.</p></Reveal>
        <Reveal className="hero-actions"><a className="pill dark" href="#contact">Bir adım at <ArrowIcon className="arrow" /></a><a className="text-link" href="#about">Buse kimdir?</a></Reveal>
        <Reveal direction="down" className="hero-note">İnsana ve yaşantıya dair.</Reveal>
      </div>
      <div className="hero-image reveal" role="img" aria-label="Uzman Klinik Psikolog Buse Coşkun portresi" style={{ backgroundImage: `url("${imageUrl}")` }}>
        <div className="image-caption">Buse Coşkun &nbsp; / &nbsp; Uzman Klinik Psikolog</div>
      </div>
    </section>
  );
}

function FocusAreas() {
  const areas = [
    {
      icon: "◎",
      title: "Bireysel Danışmanlık",
      tags: ["Ergen", "Yetişkin", "BDT", "EMDR"],
      description: "Ergen ve yetişkinlerle bireysel danışmanlık; kişisel ihtiyaçlara ve kişinin kendi hızına duyarlı çalışma.",
      tone: "sage",
    },
    {
      icon: "✳",
      title: "Travma ve EMDR",
      tags: ["Travmatik yaşantılar ve travma sonrası stres"],
      description: "Travmatik yaşantılar ve sonrasındaki etkiler üzerine destekleyici bireysel danışmanlık çalışmaları.",
      tone: "rose",
    },
    {
      icon: "⌁",
      title: "Kaygı ve Duygu Durumu",
      tags: ["Anksiyete ve kaygı bozuklukları", "Depresyon ve duygu durum güçlükleri", "Panik bozukluk ve panik atak", "Duygu düzenleme güçlükleri"],
      description: "Kaygı, panik, depresif duygu durum ve duyguları düzenlemekte yaşanan güçlükler.",
      tone: "blue",
    },
    {
      icon: "◇",
      title: "Ergen Danışmanlığı",
      tags: ["Ergenlik dönemine uyum ve kimlik gelişimi", "Sınav kaygısı ve akademik stres", "Akran ilişkileri ve sosyal uyum sorunları"],
      description: "Ergenlik dönemine uyum, akademik stres ve sosyal ilişkiler üzerine çalışmalar.",
      tone: "mint",
    },
    {
      icon: "♡",
      title: "İlişkiler ve Benlik",
      tags: ["Kişilik örüntüleri ve kişilik bozuklukları", "Aile içi iletişim ve çatışmalar", "Özsaygı ve benlik algısı", "İlişki ve kişilerarası iletişim sorunları"],
      description: "Aile içi iletişim, kişilerarası ilişkiler ve benlik algısına yönelik bireysel danışmanlık.",
      tone: "lilac",
    },
  ];

  return (
    <section className="focus-section" id="focus">
      <div className="focus-wrap">
        <div className="focus-heading">
          <Reveal direction="down"><Eyebrow>02 &nbsp; / &nbsp; Uzmanlık alanları</Eyebrow></Reveal>
          <Reveal><h2>Size Özel Psikolojik Destek</h2></Reveal>
          <Reveal direction="down"><p>İstanbul Suadiye’de yüz yüze ve online olarak; ergen ve yetişkinlerle kaygı, travmatik yaşantılar, duygu durumu, ilişkiler ve benlik algısı üzerine kişiye özel danışmanlık çalışmaları yürütüyorum.</p></Reveal>
        </div>
        <div className="focus-list">{areas.map(area => (
          <article className={`focus-card focus-card-${area.tone} reveal reveal-up`} key={area.title}>
            <span className="focus-card-icon" aria-hidden="true">{area.icon === "✳" ? <SparkleIcon /> : area.icon}</span>
            <h3>{area.title}</h3>
            <ul>{area.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            <p>{area.description}</p>
          </article>
        ))}</div>
      </div>
    </section>
  );
}

function About({ imageUrl, trainings = [] }) {
  const areas = [
    "Travmatik yaşantılar ve travma sonrası stres",
    "Anksiyete ve kaygı bozuklukları",
    "Depresyon ve duygu durum güçlükleri",
    "Panik bozukluk ve panik atak",
    "Duygu düzenleme güçlükleri",
    "Kişilik örüntüleri ve kişilik bozuklukları",
    "Ergenlik dönemi ve kimlik gelişimi",
    "Sınav kaygısı ve akademik stres",
    "Akran ilişkileri ve sosyal uyum",
    "Aile içi iletişim ve çatışmalar",
    "Özsaygı ve benlik algısı",
    "İlişki ve kişilerarası iletişim",
  ];
  const principles = [
    "Gizlilik ve mahremiyet",
    "Yargısız ve güvenli alan",
    "Bilimsel ve etik yaklaşım",
    "Bireysel farklılıklara saygı",
    "Güven temelli ilişki",
  ];

  return (
    <section className="about-section" id="about">
      <div className="wrap about-wrap">
        <header className="about-heading about-heading-centered">
          <Reveal direction="down"><Eyebrow><SparkleIcon className="eyebrow-sparkle" /> &nbsp; Hakkımda &amp; mesleki yaklaşım</Eyebrow></Reveal>
          <Reveal><h2>İçsel yolculuğunuzda <em>güvenli</em> bir alan.</h2></Reveal>
          <Reveal><p>Uzman Klinik Psikolog Buse Coşkun olarak, ergen ve yetişkinlerin ihtiyaçlarını bilimsel ve etik ilkeler doğrultusunda ele alıyorum.</p></Reveal>
        </header>
        <div className="about-layout">
          <aside className="about-sidebar">
            <Reveal className="about-summary-card">
              <div className="about-summary-top">
                <div className="about-avatar" role="img" aria-label="Psikolog portre fotoğrafı" style={{ backgroundImage: `url("${imageUrl}")` }} />
                <div className="about-summary-name">
                  <span>Uzman Klinik Psikolog</span>
                  <h3>Buse Coşkun</h3>
                  <small>Klinik Psikoloji Yüksek Lisans</small>
                </div>
                <div className="about-badges"><span>İstanbul · Suadiye</span><span>Yüz yüze &amp; Online</span></div>
              </div>
              <div className="about-education">
                <Eyebrow>Eğitim geçmişi</Eyebrow>
                <div className="education-card"><span>01</span><div><strong>Üsküdar Üniversitesi</strong><small>Psikoloji Bölümü · Lisans</small></div></div>
                <div className="education-card"><span>02</span><div><strong>Üsküdar Üniversitesi</strong><small>Klinik Psikoloji · Yüksek lisans</small></div></div>
              </div>
              {trainings.length > 0 && <details className="about-training">
                <summary><span>Mesleki eğitimler</span><small>{trainings.length} program</small><span className="about-training-icon" aria-hidden="true">+</span></summary>
                <ul>{trainings.map(({ id, title, provider }) => <li key={id}><strong>{title}</strong><small>{provider}</small></li>)}</ul>
              </details>}
              <div className="about-methods">
                <Eyebrow>Çalışma yaklaşımları</Eyebrow>
                <ul>{["BDT", "EMDR", "Sanat temelli çalışmalar"].map(approach => <li key={approach}>{approach}</li>)}</ul>
              </div>
            </Reveal>
          </aside>
          <Reveal className="about-main-card">
            <div className="about-bio">
              <Eyebrow>Mesleki profil ve klinik yaklaşım</Eyebrow>
              <p>Üsküdar Üniversitesi Psikoloji Bölümü’nden mezun olduktan sonra aynı üniversitede Klinik Psikoloji yüksek lisans eğitimimi tamamladım. Mesleki çalışmalarımı Bilişsel Davranışçı yaklaşım (BDT), EMDR ve sanat temelli çalışmalar alanlarında sürdürüyorum.</p>
              <p>Ergen ve yetişkinlerle bireysel danışmanlığın yanı sıra sanat temelli grup çalışmaları ve yaratıcı atölyeler gerçekleştiriyorum.</p>
              <p>Danışmanlık sürecini; bireyin kendisini tanımasına, yaşantılarına farklı bir perspektiften bakabilmesine ve kendi içsel kaynaklarını keşfedebilmesine alan açan bir yolculuk olarak görüyorum. Her bireyin kendine özgü hikâyesine saygı duymayı, bilimsel ve etik ilkeler doğrultusunda güvene dayalı bir ilişki kurmayı önemsiyorum.</p>
            </div>
            <div className="about-topic-group">
              <Eyebrow>Çalışma alanları</Eyebrow>
              <ul>{areas.map(area => <li key={area}>{area}</li>)}</ul>
            </div>
            <div className="about-principle-group">
              <Eyebrow>Çalışma ilkeleri</Eyebrow>
              <ul>{principles.map(principle => <li key={principle}>{principle}</li>)}</ul>
            </div>
          </Reveal>
        </div>
        <Reveal className="about-cta"><a className="text-link" href="#contact">Birlikte çalışalım <ArrowIcon className="inline-arrow-icon" /></a></Reveal>
      </div>
    </section>
  );
}

function CounselingProcess() {
  const steps = [
    {
      title: "İletişim kurun",
      description: "Telefon, WhatsApp veya randevu formu aracılığıyla ulaşın; yüz yüze ya da online görüşme tercihinizi paylaşın.",
    },
    {
      title: "İhtiyaçlarınızı konuşalım",
      description: "İlk görüşmede sizi buraya getiren konuları, beklentilerinizi ve nasıl bir destek aradığınızı birlikte ele alalım.",
    },
    {
      title: "Size uygun bir yol belirleyelim",
      description: "Bireysel farklılıklarınızı ve ihtiyaçlarınızı gözeterek görüşmelerin odağını ve çalışma yaklaşımını birlikte şekillendirelim.",
    },
    {
      title: "Süreci birlikte değerlendirelim",
      description: "Görüşmeler ortalama 50 dakika sürer. İhtiyaçlarınızı ve sürecin nasıl ilerlediğini görüşmelerde birlikte ele alırız.",
    },
  ];
  const principles = [
    "Gizlilik ve mahremiyet",
    "Yargısız ve güvenli alan",
    "Bilimsel ve etik yaklaşım",
    "Bireysel farklılıklara saygı",
    "Güven temelli danışmanlık ilişkisi",
  ];

  return (
    <section className="process-section" id="process">
      <div className="wrap process-wrap">
        <header className="process-heading">
          <Reveal direction="down"><Eyebrow>04 &nbsp; / &nbsp; Danışmanlık süreci</Eyebrow></Reveal>
          <Reveal><h2>İlk görüşmeden itibaren,<br /><em>size özel</em> bir yol.</h2></Reveal>
          <Reveal><p>Her danışmanlık süreci kendine özgüdür. Görüşmelerin yönünü ihtiyaçlarınızı ve beklentilerinizi birlikte değerlendirerek belirleriz.</p></Reveal>
        </header>
        <ol className="process-steps">
          {steps.map((step, index) => (
            <li className="process-step reveal reveal-up" key={step.title}>
              <span className="process-step-number">0{index + 1}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </li>
          ))}
        </ol>
        <div className="process-principles">
          <Reveal className="principles-intro">
            <Eyebrow>Çalışma ilkelerim</Eyebrow>
            <h3>Güven, saygı ve<br /><em>özenle.</em></h3>
          </Reveal>
          <ul>{principles.map((principle, index) => (
            <li className="reveal reveal-up" key={principle}><span>0{index + 1}</span>{principle}</li>
          ))}</ul>
        </div>
      </div>
    </section>
  );
}

function FrequentlyAskedQuestions() {
  const questions = [
    {
      question: "Görüşmeler ne kadar sürüyor?",
      answer: "Görüşmeler ortalama 50 dakika sürmektedir.",
    },
    {
      question: "Yüz yüze ve online görüşme seçenekleri var mı?",
      answer: "Görüşmeler yüz yüze İstanbul / Suadiye’de veya online olarak gerçekleştirilebilir. Size uygun formatı iletişim sırasında belirtebilirsiniz.",
    },
    {
      question: "Kimlerle çalışıyorsunuz?",
      answer: "Ergen ve yetişkinlerle bireysel danışmanlık çalışmaları yürütüyorum. Ayrıca sanat temelli grup çalışmaları ve yaratıcı atölyeler gerçekleştiriyorum.",
    },
    {
      question: "İlk görüşmede neler konuşulur?",
      answer: "İlk görüşmede ihtiyaçlarınızı, sizi görüşmeye getiren konuları ve beklentilerinizi ele alır; nasıl bir yol izlenebileceğini birlikte değerlendiririz.",
    },
    {
      question: "Görüşmelerde paylaştıklarım gizli kalır mı?",
      answer: "Gizlilik ve mahremiyet temel çalışma ilkelerim arasındadır. Gizliliğin kapsamı ve mesleki çerçeve hakkında ilk görüşmede bilgi paylaşılır.",
    },
    {
      question: "Nasıl randevu oluşturabilirim?",
      answer: "İletişim bölümündeki randevu formunu doldurabilir veya telefon ve WhatsApp üzerinden ulaşabilirsiniz.",
    },
  ];

  return (
    <section className="faq-section" id="faq">
      <div className="wrap faq-wrap">
        <header className="faq-heading">
          <Reveal direction="down"><Eyebrow>05 &nbsp; / &nbsp; Sıkça sorulan sorular</Eyebrow></Reveal>
          <Reveal><h2>Aklınızdaki <em>sorular.</em></h2></Reveal>
          <Reveal><p>Görüşmeler ve danışmanlık süreci hakkında merak ettikleriniz.</p></Reveal>
        </header>
        <div className="faq-list">
          {questions.map((item, index) => (
            <details className="faq-item reveal reveal-up" key={item.question}>
              <summary><span className="faq-number">0{index + 1}</span><span>{item.question}</span><span className="faq-toggle" aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <Reveal className="faq-contact-note">Başka bir sorunuz mu var? <a href="#contact">Bana ulaşın <ArrowIcon className="inline-arrow-icon" /></a></Reveal>
      </div>
    </section>
  );
}

function Booking({ settings, onSubmit, isSubmitting }) {
  const whatsappPhone = getWhatsAppPhone(settings.phone);
  const instagramHandle = settings.instagram.replace(/^@/, "");

  return (
    <section className="booking" id="contact">
      <div className="wrap booking-grid">
        <div className="booking-copy">
          <Reveal direction="down"><Eyebrow>İletişim &nbsp;·&nbsp; Suadiye, İstanbul</Eyebrow></Reveal>
          <Reveal><h2>Birlikte<br />başlayalım.</h2></Reveal>
          <Reveal><p>Danışmanlık süreci ve çalışma biçimim hakkında bilgi almak ya da randevu oluşturmak için bana ulaşabilirsiniz.</p></Reveal>
          <Reveal className="contact-facts">
            <div><span>Seans süresi</span><strong>Ortalama 50 dakika</strong></div>
            <div><span>Görüşme biçimi</span><strong>Yüz yüze · Online</strong></div>
            <div><span>Çalışma saatleri</span><strong>{settings.hours}</strong></div>
            <div><span>Konum</span><strong>{settings.address}</strong></div>
          </Reveal>
          <Reveal className="contact-links">
            <a className="contact-link" href={`tel:${settings.phone.replace(/\s/g, "")}`}><span className="contact-link-icon"><ArrowIcon /></span><span><small>Telefon</small><strong>{settings.phone}</strong></span></a>
            <a className="contact-link" href={`https://wa.me/${whatsappPhone}`} target="_blank" rel="noreferrer"><span className="contact-link-icon"><ArrowIcon /></span><span><small>WhatsApp</small><strong>Mesaj gönder</strong></span></a>
            <a className="contact-link" href={`mailto:${settings.email}`}><span className="contact-link-icon"><ArrowIcon /></span><span><small>E-posta</small><strong>{settings.email}</strong></span></a>
            <a className="contact-link" href={`https://www.instagram.com/${instagramHandle}/`} target="_blank" rel="noreferrer"><span className="contact-link-icon"><ArrowIcon /></span><span><small>Instagram</small><strong>@{instagramHandle}</strong></span></a>
          </Reveal>
        </div>
        <form id="booking-form" className="booking-form contact-form reveal" onSubmit={onSubmit}>
          <div className="contact-form-heading"><Eyebrow>Randevu talebi</Eyebrow><h3>Size geri dönelim.</h3><p>Bilgilerinizi bırakın, en kısa sürede sizinle iletişime geçeyim.</p></div>
          <div className="form-grid">
            <div className="field"><label htmlFor="name">Adınız soyadınız</label><input id="name" name="name" required autoComplete="name" placeholder="Adınız Soyadınız" /></div>
            <div className="field"><label htmlFor="email">E-posta adresiniz</label><input id="email" name="email" type="email" required autoComplete="email" placeholder="ornek@email.com" /></div>
            <div className="field"><label htmlFor="phone">Telefon numaranız</label><input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+90 5XX XXX XX XX" /></div>
            <div className="field full"><label htmlFor="message">Paylaşmak istedikleriniz <span style={{ letterSpacing: 0, textTransform: "none" }}>(isteğe bağlı)</span></label><textarea id="message" name="message" maxLength={2000} placeholder="Kısaca not bırakabilirsiniz..." /></div>
          </div>
          <div className="form-trap" aria-hidden="true"><label htmlFor="website">Web sitesi</label><input id="website" name="website" tabIndex="-1" autoComplete="off" /></div>
          <button className="pill dark" type="submit" disabled={isSubmitting}>{isSubmitting ? "Gönderiliyor..." : "Görüşme talep et"} {!isSubmitting && <ArrowIcon className="arrow" />}</button>
          <p className="form-note">Bilgileriniz güvenli bağlantı üzerinden kaydedilir ve yalnızca size geri dönüş yapmak için kullanılır.</p>
        </form>
      </div>
    </section>
  );
}

function Footer({ settings, isSubpage = false }) {
  const instagramHandle = settings.instagram.replace(/^@/, "");
  const sectionHref = section => isSubpage ? `/#${section}` : `#${section}`;

  return (
    <footer className="footer"><div className="wrap">
      <div className="footer-main">
        <Brand footer homeHref={isSubpage ? "/" : "#home"} />
        <div className="footer-nav">
          <div><Eyebrow>Keşfet</Eyebrow><a href={sectionHref("about")}>Hakkımda</a><a href={sectionHref("focus")}>Uzmanlık alanlarım</a><a href="/yazilar/">Psikoloji yazıları</a><a href={sectionHref("process")}>Danışmanlık süreci</a><a href={sectionHref("faq")}>Sık sorulan sorular</a></div>
          <div><Eyebrow>İletişim</Eyebrow><a href={`mailto:${settings.email}`}>{settings.email}</a><a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a><a href={`https://www.instagram.com/${instagramHandle}/`} target="_blank" rel="noreferrer">@{instagramHandle}</a></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Buse Coşkun. Tüm hakları saklıdır.</span></div>
    </div></footer>
  );
}

function getWhatsAppPhone(phone) {
  const phoneDigits = phone.replace(/\D/g, "");
  return phoneDigits.startsWith("0") ? `90${phoneDigits.slice(1)}` : phoneDigits;
}

function WhatsAppButton({ phone }) {
  return (
    <a className="whatsapp-float" href={`https://wa.me/${getWhatsAppPhone(phone)}`} target="_blank" rel="noreferrer" aria-label="WhatsApp üzerinden iletişime geç">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d="M20.52 3.48A11.85 11.85 0 0 0 12.08 0C5.5 0 .14 5.35.14 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.47h.01c6.58 0 11.94-5.35 11.94-11.93 0-3.19-1.24-6.19-3.5-8.42ZM12.08 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.23-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.9-9.9a9.82 9.82 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.87-9.91 9.87Zm5.43-7.4c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.37-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>
      <span>WhatsApp'tan yazın</span>
    </a>
  );
}

function ArticleNotFound() {
  return (
    <main className="article-not-found wrap">
      <Eyebrow>404 · Sayfa bulunamadı</Eyebrow>
      <h1>Aradığınız yazı<br /><em>burada değil.</em></h1>
      <a className="pill dark" href="/yazilar/">Tüm yazılara dön <ArrowIcon className="arrow" /></a>
    </main>
  );
}

function Site({ data, notify, pathname }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const articleMatch = pathname.match(/^\/yazilar\/([^/]+)\/?$/);
  const article = articleMatch ? articles.find(item => item.slug === articleMatch[1]) : null;
  const isArticleIndex = pathname.replace(/\/+$/, "") === "/yazilar";
  const isNotFound = Boolean(articleMatch && !article);
  const isSubpage = Boolean(article || isArticleIndex || isNotFound);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let scrollDirection = "down";
    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      scrollDirection = currentScrollY >= lastScrollY ? "down" : "up";
      lastScrollY = currentScrollY;
    };
    const handleInternalNavigation = event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || link.getAttribute("href") === "#") return;

      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!target) return;

      event.preventDefault();
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
      target.scrollIntoView({ behavior: "smooth" });
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          entry.target.classList.toggle("reveal-from-bottom", scrollDirection === "down");
          entry.target.classList.toggle("reveal-from-top", scrollDirection === "up");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    window.addEventListener("scroll", updateScrollDirection, { passive: true });
    document.addEventListener("click", handleInternalNavigation);
    document.querySelectorAll(".reveal").forEach(element => {
      observer.observe(element);
      if (element.getBoundingClientRect().top < window.innerHeight * 0.92) element.classList.add("is-visible");
    });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrollDirection);
      document.removeEventListener("click", handleInternalNavigation);
    };
  }, [data.services, data.posts]);

  async function submitAppointment(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const payload = {
      name: String(fields.get("name") || "").trim(),
      email: String(fields.get("email") || "").trim(),
      phone: String(fields.get("phone") || "").trim(),
      message: String(fields.get("message") || "").trim(),
      website: String(fields.get("website") || "").trim(),
    };

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);

      form.reset();
      notify(result.emailSent
        ? "Talebiniz kaydedildi ve e-posta ile gönderildi."
        : "Talebiniz kaydedildi; e-posta bildirimi gönderilemedi.");
    } catch (error) {
      console.error("Randevu talebi gönderilemedi:", error);
      notify(error instanceof Error ? error.message : "Talep gönderilemedi. Lütfen daha sonra tekrar deneyin.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <ArticleMetadata article={article} archive={isArticleIndex} missing={isNotFound} />
      <Header isSubpage={isSubpage} />
      {article
        ? <ArticleDetail article={article} />
        : isArticleIndex
          ? <ArticleArchive />
          : isNotFound
            ? <ArticleNotFound />
            : <main>
              <Hero imageUrl={data.settings.heroImage || "/buse-coskun.jpeg"} /><Marquee />
              <FocusAreas />
              <section className="quote-band"><div className="wrap quote-inner reveal"><div className="quote-mark">“</div><blockquote>Her şey, kendine<br />kulak vermekle başlar.</blockquote><cite>Kendinle kurduğun ilişki, her şeyin başlangıcı.</cite></div></section>
              <About imageUrl={data.settings.aboutImage || "/buse-coskun.jpeg"} trainings={data.trainings} /><ArticlesSection /><CounselingProcess /><FrequentlyAskedQuestions /><Booking settings={data.settings} onSubmit={submitAppointment} isSubmitting={isSubmitting} />
            </main>}
      <Footer settings={data.settings} isSubpage={isSubpage} />
      <WhatsAppButton phone={data.settings.phone} />
    </>
  );
}

function AdminLogin({ onLogin, notify }) {
  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    try {
      await onLogin(String(fields.get("username") || ""), String(fields.get("password") || ""));
    } catch (error) {
      notify(error instanceof Error ? error.message : "Giriş yapılamadı. Lütfen tekrar deneyin.");
    }
  }
  return (
    <main className="admin-view admin-login">
      <section className="admin-login-aside">
        <Brand />
        <div><Eyebrow>Yönetim paneli</Eyebrow><h1>Her şey<br />kontrolünüzde.</h1><p>İçeriklerinizi, görüşme taleplerinizi ve site bilgilerinizi tek bir yerden yönetin.</p></div>
        <Eyebrow>© {new Date().getFullYear()} Buse Coşkun</Eyebrow>
      </section>
      <section className="admin-login-main"><form id="login-form" className="login-box" onSubmit={submit}>
        <Brand /><h2>Tekrar merhaba.</h2><p>Devam etmek için yönetici hesabınıza giriş yapın.</p>
        <div className="field"><label htmlFor="admin-user">Kullanıcı adı</label><input id="admin-user" name="username" autoComplete="username" required placeholder="Kullanıcı adınız" /></div>
        <div className="field"><label htmlFor="admin-pass">Şifre</label><input id="admin-pass" name="password" type="password" autoComplete="current-password" required placeholder="••••••••" /></div>
        <button type="submit" className="pill dark">Giriş yap <ArrowIcon className="arrow" /></button>
      </form></section>
    </main>
  );
}

function AppointmentsTable({ appointments, onStatus, onDelete }) {
  if (!appointments.length) return <div className="empty">Henüz randevu talebi yok.<br /><small>Yeni talepler burada görünecek.</small></div>;
  return <div className="table-wrap"><table><thead><tr><th>Danışan</th><th>Görüşme</th><th>Tarih</th><th>Durum</th><th /></tr></thead><tbody>
    {appointments.map(item => <tr key={item.id}>
      <td><strong>{item.name}</strong><small>{item.email} · {item.phone}</small>{item.message && <small>Not: {item.message}</small>}</td>
      <td>{item.service}</td><td>{item.date}</td>
      <td><select className="status-select" value={item.status} onChange={event => onStatus(item.id, event.target.value)}><option>Beklemede</option><option>Onaylandı</option><option>Tamamlandı</option></select></td>
      <td><div className="row-actions"><button onClick={() => onDelete(item.id)}>Sil</button></div></td>
    </tr>)}
  </tbody></table></div>;
}

function ContentTable({ items, type, onEdit, onDelete }) {
  if (!items.length) return <div className="empty">Henüz içerik eklenmemiş.</div>;
  const training = type === "training";
  return <div className="table-wrap"><table><thead><tr><th>Başlık</th><th>{type === "service" ? "Süre / fiyat" : training ? "Eğitmen / kurum" : "Kategori"}</th><th>{training ? "Program" : "Açıklama"}</th><th>İşlem</th></tr></thead><tbody>
    {items.map(item => <tr key={item.id}><td><strong>{item.title}</strong></td><td>{type === "service" ? item.price : training ? item.provider : item.category}</td><td>{training ? "Mesleki eğitim" : item.description || item.excerpt}</td><td><div className="row-actions"><button onClick={() => onEdit(item)}>Düzenle</button><button onClick={() => onDelete(item.id)}>Sil</button></div></td></tr>)}
  </tbody></table></div>;
}

function ContentEditor({ type, item, onSave, onClose }) {
  const service = type === "service";
  const training = type === "training";
  const contentType = service ? "çalışma alanı" : training ? "eğitim" : "journal yazısı";
  function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    onSave({ ...item, ...values, id: item?.id || `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}` });
  }
  return (
    <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="modal"><h2>{item ? "Düzenle: " : "Yeni "}{contentType}</h2>
        <form className="admin-form" onSubmit={submit}>
          {service ? <>
            <div className="field"><label>Başlık</label><input name="title" required defaultValue={item?.title || ""} /></div>
            <div className="field"><label>Süre / fiyat</label><input name="price" required defaultValue={item?.price || ""} placeholder="50 dakika" /></div>
            <div className="field full"><label>Açıklama</label><textarea name="description" required defaultValue={item?.description || ""} /></div>
            <div className="field"><label>İkon (tek karakter)</label><input name="icon" defaultValue={item?.icon || "○"} /></div>
          </> : training ? <>
            <div className="field full"><label>Program adı</label><input name="title" required defaultValue={item?.title || ""} /></div>
            <div className="field full"><label>Eğitmen / kurum</label><input name="provider" required defaultValue={item?.provider || ""} /></div>
          </> : <>
            <div className="field full"><label>Başlık</label><input name="title" required defaultValue={item?.title || ""} /></div>
            <div className="field"><label>Kategori</label><input name="category" required defaultValue={item?.category || ""} placeholder="İYİ OLMA HALİ" /></div>
            <div className="field"><label>Tarih</label><input name="date" required defaultValue={item?.date || new Date().toLocaleDateString("tr-TR").toUpperCase()} /></div>
            <div className="field full"><label>Kısa açıklama</label><textarea name="excerpt" required defaultValue={item?.excerpt || ""} /></div>
          </>}
          <div className="admin-actions"><button className="admin-btn">Kaydet</button><button type="button" className="admin-btn ghost" onClick={onClose}>Vazgeç</button></div>
        </form>
      </section>
    </div>
  );
}

async function imageFileToBase64(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Lütfen JPG, PNG veya WebP biçiminde bir fotoğraf seçin.");
  }
  if (file.size > 16_000_000) {
    throw new Error("Fotoğraf dosyası 16 MB'dan küçük olmalıdır.");
  }

  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Fotoğraf işlenemedi.");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    const image = await new Promise((resolve, reject) => {
      canvas.toBlob(result => result ? resolve(result) : reject(new Error("Fotoğraf sıkıştırılamadı.")), "image/jpeg", 0.82);
    });
    if (image.size > 2_500_000) {
      throw new Error("Fotoğraf çok büyük. Daha küçük bir fotoğraf seçip tekrar deneyin.");
    }

    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Fotoğraf okunamadı."));
      reader.readAsDataURL(image);
    });
    return String(dataUrl).split(",")[1];
  } finally {
    bitmap.close();
  }
}

function PhotoSettings({ settings, uploadingImage, onUpload }) {
  const photos = [
    { slot: "hero", title: "Ana sayfa fotoğrafı", description: "Ana sayfanın üst bölümünde görüntülenir." },
    { slot: "about", title: "Hakkımda profil fotoğrafı", description: "Hakkımda bölümündeki profil kartında görüntülenir." },
  ];

  return (
    <section className="admin-content photo-settings">
      <div className="content-head"><h2>Site fotoğrafları</h2></div>
      <p className="photo-settings-note">JPG, PNG veya WebP yükleyebilirsiniz. Fotoğraflar yükleme sırasında küçültülüp JPG biçimine dönüştürülür.</p>
      <div className="photo-settings-grid">
        {photos.map(photo => (
          <article className="photo-setting-card" key={photo.slot}>
            <div className="photo-setting-preview"><img src={settings[`${photo.slot}Image`] || "/buse-coskun.jpeg"} alt="" /></div>
            <div className="photo-setting-details">
              <h3>{photo.title}</h3>
              <p>{photo.description}</p>
              <label className="admin-btn ghost photo-upload-button">
                {uploadingImage === photo.slot ? "Yükleniyor..." : "Fotoğraf seç"}
                <input type="file" accept="image/jpeg,image/png,image/webp" disabled={Boolean(uploadingImage)} onChange={event => onUpload(photo.slot, event)} />
              </label>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Dashboard({ data, setData, onLogout, notify }) {
  const [tab, setTab] = useState("overview");
  const [editor, setEditor] = useState(null);
  const [uploadingImage, setUploadingImage] = useState("");
  const tabs = [["overview", "⌂", "Genel Bakış"], ["appointments", "▤", "Randevu Talepleri"], ["services", "✳", "Çalışma Alanları"], ["trainings", "◇", "Mesleki Eğitimler"], ["posts", "▧", "Journal Yazıları"], ["photos", "▧", "Fotoğraflar"], ["settings", "⚙", "Site Ayarları"]];
  const pending = data.appointments.filter(item => item.status === "Beklemede").length;
  async function saveData(key, updater, message) {
    try {
      await setData(key, updater);
      notify(message);
    } catch (error) {
      notify(error instanceof Error ? error.message : "Değişiklik kaydedilemedi.");
    }
  }
  async function remove(key, itemId) {
    if (window.confirm("Bu kaydı silmek istediğinizden emin misiniz?")) {
      await saveData(key, items => items.filter(item => item.id !== itemId), "Kayıt silindi.");
    }
  }
  async function saveContent(item) {
    const key = editor.type === "service" ? "services" : editor.type === "training" ? "trainings" : "posts";
    try {
      await setData(key, items => editor.item ? items.map(existing => existing.id === item.id ? item : existing) : [...items, item]);
      setEditor(null);
      notify("İçerik kaydedildi.");
    } catch (error) {
      notify(error instanceof Error ? error.message : "İçerik kaydedilemedi.");
    }
  }
  async function saveSettings(event) {
    event.preventDefault();
    const settings = Object.fromEntries(new FormData(event.currentTarget));
    await saveData("settings", current => ({ ...current, ...settings }), "Site bilgileri kaydedildi.");
  }
  async function uploadImage(slot, event) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;

    setUploadingImage(slot);
    try {
      const image = await imageFileToBase64(file);
      const response = await fetch("/api/admin/upload-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slot, image }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Fotoğraf yüklenemedi.");

      await setData("settings", current => ({ ...current, [`${slot}Image`]: result.url }));
      notify("Fotoğraf güncellendi.");
    } catch (error) {
      console.error("Site fotoğrafı yüklenemedi:", error);
      notify(error instanceof Error ? error.message : "Fotoğraf yüklenemedi.");
    } finally {
      setUploadingImage("");
    }
  }
  let content;
  if (tab === "overview") content = <>
    <div className="stat-grid"><div className="stat-card"><span>Toplam randevu</span><strong>{data.appointments.length}</strong></div><div className="stat-card"><span>Yeni talepler</span><strong>{pending}</strong></div><div className="stat-card"><span>Yayındaki içerik</span><strong>{data.services.length + data.posts.length + data.trainings.length}</strong></div></div>
    <section className="admin-content"><div className="content-head"><h2>Son randevu talepleri</h2><button className="admin-btn ghost" onClick={() => setTab("appointments")}>Tümünü gör <ArrowIcon className="inline-arrow-icon" /></button></div><AppointmentsTable appointments={data.appointments.slice(0, 5)} onStatus={updateStatus} onDelete={itemId => remove("appointments", itemId)} /></section>
  </>;
  if (tab === "appointments") content = <section className="admin-content"><div className="content-head"><h2>Randevu talepleri <span style={{ color: "#88948a", font: "13px var(--sans)" }}>({data.appointments.length})</span></h2></div><AppointmentsTable appointments={data.appointments} onStatus={updateStatus} onDelete={itemId => remove("appointments", itemId)} /></section>;
  if (tab === "services") content = <section className="admin-content"><div className="content-head"><h2>Çalışma alanları</h2><button className="admin-btn" onClick={() => setEditor({ type: "service", item: null })}>+ Yeni alan</button></div><ContentTable items={data.services} type="service" onEdit={item => setEditor({ type: "service", item })} onDelete={itemId => remove("services", itemId)} /></section>;
  if (tab === "trainings") content = <section className="admin-content"><div className="content-head"><h2>Mesleki eğitimler</h2><button className="admin-btn" onClick={() => setEditor({ type: "training", item: null })}>+ Yeni eğitim</button></div><ContentTable items={data.trainings} type="training" onEdit={item => setEditor({ type: "training", item })} onDelete={itemId => remove("trainings", itemId)} /></section>;
  if (tab === "posts") content = <section className="admin-content"><div className="content-head"><h2>Journal yazıları</h2><button className="admin-btn" onClick={() => setEditor({ type: "post", item: null })}>+ Yeni yazı</button></div><ContentTable items={data.posts} type="post" onEdit={item => setEditor({ type: "post", item })} onDelete={itemId => remove("posts", itemId)} /></section>;
  if (tab === "settings") content = <section className="admin-content settings-form"><div className="content-head"><h2>İletişim &amp; site bilgileri</h2></div><form className="admin-form" onSubmit={saveSettings}>
    <div className="field"><label htmlFor="set-email">E-posta</label><input id="set-email" name="email" type="email" required defaultValue={data.settings.email} /></div>
    <div className="field"><label htmlFor="set-phone">Telefon</label><input id="set-phone" name="phone" required defaultValue={data.settings.phone} /></div>
    <div className="field full"><label htmlFor="set-address">Konum / görüşme bilgisi</label><input id="set-address" name="address" required defaultValue={data.settings.address} /></div>
    <div className="field full"><label htmlFor="set-hours">Çalışma saatleri</label><input id="set-hours" name="hours" required defaultValue={data.settings.hours} /></div>
    <div className="field full"><label htmlFor="set-social">Instagram kullanıcı adı</label><input id="set-social" name="instagram" defaultValue={data.settings.instagram} /></div>
    <div className="admin-actions"><button className="admin-btn">Değişiklikleri kaydet</button></div>
  </form></section>;
  if (tab === "photos") content = <PhotoSettings settings={data.settings} uploadingImage={uploadingImage} onUpload={uploadImage} />;

  function updateStatus(itemId, status) {
    return saveData("appointments", items => items.map(item => item.id === itemId ? { ...item, status } : item), "Randevu durumu kaydedildi.");
  }

  return (
    <main className="admin-view admin-shell">
      <aside className="admin-sidebar"><Brand /><nav className="admin-nav">{tabs.map(([key, icon, title]) => <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}><span>{icon}</span>{title}{key === "appointments" && pending > 0 && <small>{pending}</small>}</button>)}</nav><div className="admin-sidebar-bottom"><span>Yönetici</span><button id="logout" onClick={onLogout}>Çıkış <ArrowIcon className="inline-arrow-icon" /></button></div></aside>
      <section className="admin-main"><header className="admin-top"><div><h1>{tabs.find(item => item[0] === tab)[2]}</h1><p>Merhaba Buse, bugün güzel bir gün.</p></div><div className="admin-top-right">{new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div></header>{content}</section>
      {editor && <ContentEditor type={editor.type} item={editor.item} onSave={saveContent} onClose={() => setEditor(null)} />}
    </main>
  );
}

export default function App() {
  const [data, setDataState] = useState(() => structuredClone(initialData));
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [isAdmin, setIsAdmin] = useState(() => window.location.hash === "#admin" || window.location.pathname.replace(/\/+$/, "").endsWith("/admin"));
  const [loggedIn, setLoggedIn] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    const route = () => {
      setIsAdmin(window.location.hash === "#admin" || window.location.pathname.replace(/\/+$/, "").endsWith("/admin"));
      setPathname(window.location.pathname);
    };
    route();
    window.addEventListener("hashchange", route);
    window.addEventListener("popstate", route);
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("popstate", route);
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (!isAdmin) {
      setLoggedIn(false);
      setAuthChecking(false);
      return () => { active = false; };
    }

    setAuthChecking(true);
    fetch("/api/admin/session")
      .then(async response => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Yönetici oturumu doğrulanamadı.");
        if (active) setLoggedIn(result.authenticated);
      })
      .catch(error => {
        if (active) {
          setLoggedIn(false);
          if (error instanceof Error && error.message !== "Yönetici girişi gerekli.") setToast(error.message);
        }
      })
      .finally(() => {
        if (active) setAuthChecking(false);
      });

    return () => { active = false; };
  }, [isAdmin]);

  useEffect(() => {
    let active = true;
    if (isAdmin && (!loggedIn || authChecking)) {
      setDataLoading(false);
      return () => { active = false; };
    }

    const endpoint = isAdmin ? "/api/admin/data" : "/api/site-data";
    setDataLoading(true);
    setDataError("");
    fetch(endpoint)
      .then(async response => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "İçerikler yüklenemedi.");
        if (active) setDataState(current => ({ ...current, ...result }));
      })
      .catch(error => {
        if (active) {
          const message = error instanceof Error ? error.message : "İçerikler yüklenemedi.";
          setDataError(message);
          if (!isAdmin) setToast(message);
        }
      })
      .finally(() => {
        if (active) setDataLoading(false);
      });

    return () => { active = false; };
  }, [isAdmin, loggedIn, authChecking]);

  useEffect(() => {
    document.body.classList.toggle("site-page", !isAdmin);
    document.body.classList.toggle("admin-page", isAdmin);
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) document.title = "Yönetim Paneli — Buse Coşkun";
  }, [isAdmin]);

  useEffect(() => {
    if (toast) {
      const timer = window.setTimeout(() => setToast(""), 3300);
      return () => window.clearTimeout(timer);
    }
  }, [toast]);

  async function setData(key, updater) {
    const current = data[key];
    const next = typeof updater === "function" ? updater(current) : updater;
    if (key === "appointments") {
      const nextById = new Map(next.map(appointment => [appointment.id, appointment]));
      const currentById = new Map(current.map(appointment => [appointment.id, appointment]));
      const deleted = current.filter(appointment => !nextById.has(appointment.id));
      const updated = next.filter(appointment => currentById.has(appointment.id)
        && currentById.get(appointment.id).status !== appointment.status);
      await Promise.all([
        ...deleted.map(appointment => fetch("/api/admin/appointments", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: appointment.id }),
        })),
        ...updated.map(appointment => fetch("/api/admin/appointments", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: appointment.id, status: appointment.status }),
        })),
      ]).then(async responses => {
        const failed = responses.find(response => !response.ok);
        if (failed) {
          const result = await failed.json();
          throw new Error(result.error || "Randevu kaydedilemedi.");
        }
      });
    } else {
      const response = await fetch("/api/admin/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: key, value: next }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Değişiklik kaydedilemedi.");
    }
    setDataState(previous => ({ ...previous, [key]: next }));
  }

  async function login(username, password) {
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Giriş yapılamadı.");
    setLoggedIn(true);
  }

  async function logout() {
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Oturum kapatılamadı.");
      setLoggedIn(false);
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Oturum kapatılamadı.");
    }
  }

  return <>
    {isAdmin
      ? authChecking
        ? <main className="admin-view admin-login"><div className="login-box">Oturum doğrulanıyor…</div></main>
        : loggedIn
          ? dataLoading
            ? <main className="admin-view admin-login"><div className="login-box">Yönetim verileri yükleniyor…</div></main>
            : dataError
              ? <main className="admin-view admin-login"><div className="login-box">{dataError}</div></main>
              : <Dashboard data={data} setData={setData} onLogout={logout} notify={setToast} />
          : <AdminLogin onLogin={login} notify={setToast} />
      : <Site data={data} notify={setToast} pathname={pathname} />}
    {toast && <div className={isAdmin ? "admin-toast" : "toast show"} role="status" aria-live="polite">{toast}</div>}
  </>;
}
