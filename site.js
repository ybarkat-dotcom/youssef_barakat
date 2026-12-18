/* Layout and interactions. To edit the words, open content.js instead. */
(() => {
  'use strict';
  const c = window.PORTFOLIO, root = document.querySelector('#portfolio');
  if (!c) return;
  const urlLang = new URLSearchParams(location.search).get('lang');
  let lang = urlLang === 'ar' ? 'ar' : 'en';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const tx = value => typeof value === 'string' ? value : value?.[lang] ?? '';
  const t = value => esc(tx(value));
  const l = key => t(c.labels[key]);
  const http = value => { try {const u=new URL(value); return ['http:','https:'].includes(u.protocol)?esc(u.href):'';} catch {return '';} };
  const download = '<svg class="dl" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m0 0 4-4m-4 4L6 8M4 16h12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const arr = `<svg class="arrow" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const marks = {
    pipeline: '<path d="M8 13h26v21H8zM53 23h26v21H53zM98 13h26v21H98zM34 23h12l7 10m26 0 7-10h12"/><path d="M15 20h12m-12 6h8m37 4h12m-12 6h8m37-16h12m-12 6h8"/>',
    dashboard: '<path d="M11 8h110v43H11zM11 18h110M67 18v33M28 44V32m13 12V25m13 19V34M80 39l10-9 11 5 11-11"/><circle cx="17" cy="13" r="1"/><circle cx="23" cy="13" r="1"/>',
    forecast: '<path d="M12 8v39h107M16 40l18-11 16 4 18-13 15 4"/><path d="m83 24 10-7 11 3 15-13m-13 0h13v10" stroke-dasharray="3 3"/><circle cx="83" cy="24" r="2.5"/>',
    segments: '<circle cx="33" cy="30" r="19"/><path d="M33 11v19l14 13M33 30l-19 6M65 16h49m-49 14h37m-37 14h22"/><path d="M65 12v8m0 6v8m0 6v8" stroke-width="3"/>'
  };
  const pills = list => `<ul class="pills" role="list">${list.map(item => `<li><bdi>${t(item)}</bdi></li>`).join('')}</ul>`;
  const sectionArt = key => {
    const item = (c.sectionArt && c.sectionArt[key]) || {};
    const src = /^[\w.-]+\.(?:jpe?g|png|webp|avif)$/i.test(item.img || '') ? esc(item.img) : '';
    return src ? `<figure class="section-figure f-${esc(key)}"><img src="${src}" alt="${t(item.alt)}" width="720" height="405" loading="lazy" decoding="async"></figure>` : '';
  };
  const M = c.motion || {};
  // The one figure on the page counts up once when it scrolls into view.
  const countText = String(tx(c.teaching.count) || '');
  const countNum = +countText.replace(/[^\d]/g, '') || 0;
  const countSuffix = countText.replace(/[\d,\s]/g, '');
  // Live bars over the dashboard he holds. Three masks paint out the drawn bars,
  // three rects redraw them so they can fill in. Coordinates are pixels of portrait.webp.
  const heroBars = () => `<svg class="hero-bars" viewBox="0 0 620 652" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          <g fill="#18191b"><rect x="75" y="218" width="16" height="25"/><rect x="93" y="208" width="17" height="35"/><rect x="112" y="196" width="17" height="47"/></g>
          <rect class="hbar h1" x="77" y="220" width="12" height="20" rx="2"/>
          <rect class="hbar h2" x="95" y="210" width="13" height="30" rx="2"/>
          <rect class="hbar h3" x="114" y="198" width="13" height="42" rx="2"/>
        </svg>`;
  // The three cards that float clear of him in the services drawing are separate files,
  // so each one can drift on its own timing. Coordinates are pixels of portrait-services.webp.
  const svcCards = src => (M.serviceCards === false || src !== 'portrait-services.webp') ? '' : `<svg class="svc-cards" viewBox="0 0 700 890" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
          <g class="svc-drift d1"><image href="svc-card-1.webp" x="42" y="143" width="160" height="140"/></g>
          <g class="svc-drift d2"><image href="svc-card-2.webp" x="478" y="129" width="146" height="140"/></g>
          <g class="svc-drift d3"><image href="svc-card-3.webp" x="585" y="248" width="106" height="102"/></g>
        </svg>`;
  const head = (number,label,title,desc='',art='') => `<header class="section-head" data-reveal>${sectionArt(art)}<p class="index"><bdi>${number}</bdi><span></span>${l(label)}</p><h2>${l(title)}</h2>${desc?`<p class="muted">${l(desc)}</p>`:''}</header>`;
  const diagram = () => `<figure class="diagram" aria-hidden="true">
    <div class="diagram-bar"><span class="dot"></span>${l('system')}<span class="diag-ref" dir="ltr">YB / 01</span></div>
    <div class="diagram-body">
      <svg class="schematic" viewBox="0 0 440 250" fill="none" aria-hidden="true">
        <defs><pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="#34302c"/></pattern><linearGradient id="signal" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox"><stop stop-color="#a24820"/><stop offset="1" stop-color="#ff9a64"/></linearGradient></defs>
        <rect width="440" height="250" fill="url(#grid)" opacity=".65"/>
        <g stroke="#595049"><path d="M26 25h12m-6-6v12m370-6h12m-6-6v12M26 225h12m-6-6v12m370-6h12m-6-6v12"/><path stroke-dasharray="3 5" d="M44 127H390M220 38v179"/></g>
        <path d="M49 171V93h73l30 34h31m75 0h38l28-77h59M252 150h42l29 41h61M110 94v68h46l26-21" stroke="#79614f" stroke-width="1.25"/>
        <path d="M49 171V93h73l30 34h31m75 0h38l28-77h59" stroke="url(#signal)" stroke-width="2"/>
        <path d="M49 171V93h73l30 34h31m75 0h38l28-77h59" pathLength="100" class="signal-flow" stroke="#ffd3bd" stroke-width="2.6" stroke-dasharray="9 91"/>
        <g stroke="#fc854b" fill="#211c17"><circle cx="49" cy="171" r="5"/><circle cx="383" cy="50" r="5"/><circle cx="384" cy="191" r="4"/><circle cx="110" cy="163" r="4"/></g>
        <rect x="177" y="86" width="88" height="82" rx="9" stroke="#5c3d2b" fill="#211c17"/>
        <rect x="187" y="96" width="68" height="62" rx="6" stroke="#ff8448" fill="#261b14"/>
        <path d="M200 109v37h42" stroke="#ff9a64" stroke-width="2.5" stroke-linecap="round"/><path class="chart-bars" d="M208 139v-13m10 13v-20m10 20v-16m9 16v-26" stroke="#ff9a64" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M60 58h34m-34 9h20m255 102h28m-20-9h20M82 193h47" stroke="#ab6746" stroke-linecap="round"/>
      </svg>
    </div>
    <figcaption class="diagram-steps">${c.hero.flow.map((v,i)=>`<div><bdi>0${i+1}</bdi><span>${t(v)}</span></div>`).join('')}</figcaption>
  </figure>`;
  const portrait = () => {
    const image = /^[\w.-]+\.(?:jpe?g|png|webp|avif)$/i.test(c.photo || '') ? c.photo : '';
    return `<figure class="portrait"><div class="diagram-bar"><span class="dot"></span>${l('portrait')}<span class="diag-ref" dir="ltr">YB / 01</span></div>
      <div class="portrait-main">
        <svg class="portrait-data" viewBox="0 0 440 330" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
          <g stroke="#b67550" opacity=".54"><circle cx="220" cy="159" r="112"/><circle cx="220" cy="159" r="132" stroke-dasharray="2 8"/><path d="M50 92h40l20 17h38m-96 113h39l18-18h24m157-29h31l37-24h34M295 244h38l18 16h30"/></g>
          <g fill="#ff8448"><circle cx="50" cy="92" r="2"/><circle cx="52" cy="222" r="2.7"/><circle cx="392" cy="151" r="2.7"/><circle cx="381" cy="260" r="2"/></g>
          <g class="data-glint" stroke="#ffab79" stroke-width="1.4"><path d="M65 61h9m-4.5-4.5v9m309 172h9m-4.5-4.5v9"/></g>
        </svg>
        <div class="portrait-placeholder" aria-hidden="true"><bdi>${t(c.brand)}<i>.</i></bdi><span>${l('photoPending')}</span></div>
        ${image ? `<div class="portrait-art${M.heroFloat === false ? ' no-float' : ''}"><img class="portrait-image" src="${esc(image)}" alt="${lang==='ar'?'رسم توضيحي ليوسف بركات':`Illustrated portrait of ${t(c.name)}`}" decoding="async">${M.heroChart === false ? '' : heroBars()}</div>` : ''}
      </div>
      <figcaption class="portrait-credit"><span>${t(c.name)}</span><span>${t(c.hero.region)}</span></figcaption>
    </figure>`;
  };
  let revealObserver;
  function render(focusLang=false) {
    revealObserver?.disconnect();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `${tx(c.name)} | ${tx(c.hero.label)}`;
    const mail = esc(`mailto:${c.contact.email}`);
    const tel = esc(`tel:${c.contact.phone.replace(/[^+\d]/g,'')}`);
    const photoSrc = /^[\w.-]+\.(?:jpe?g|png|webp|avif)$/i.test(c.photo || '') ? esc(c.photo) : '';
    const servicesSrc = /^[\w.-]+\.(?:jpe?g|png|webp|avif)$/i.test(c.photoServices || '') ? esc(c.photoServices) : '';
    const cvHref = /^[\w./-]+\.pdf$/i.test(c.resume || '') ? esc(c.resume) : '';
    const cvButton = cvHref ? `<a class="button ghost cv-button" href="${cvHref}" target="_blank" rel="noopener noreferrer">${l('cv')}${download}</a>` : '';
    const social = [['LinkedIn',c.contact.linkedin],['GitHub',c.contact.github]].filter(([,url])=>http(url)).map(([name,url])=>`<a class="button ghost" href="${http(url)}"><bdi>${name}</bdi>${arr}</a>`).join('');
    root.innerHTML = `<a class="skip" href="#main">${l('skip')}</a>
      <header class="top" id="top"><div class="wrap top-row">
        <a class="identity" href="#top"><bdi class="monogram">${t(c.brand)}<i></i></bdi><span>${t(c.name)}</span></a>
        <nav class="nav" aria-label="${lang==='ar'?'التنقل':'Navigation'}"><a href="#services">${l('services')}</a><a class="nav-extra" href="#about">${l('about')}</a><a href="#work">${l('work')}</a><a href="#experience">${l('experience')}</a><a href="#stack">${l('stack')}</a><a class="nav-extra" href="#credentials">${l('credentials')}</a><a href="#contact">${l('contact')}</a></nav>
        <div class="lang" aria-label="Language / اللغة" dir="ltr"><a data-lang="en" href="?lang=en" lang="en" ${lang==='en'?'aria-current="true"':''}>EN</a><a data-lang="ar" href="?lang=ar" lang="ar" ${lang==='ar'?'aria-current="true"':''}>عربي</a></div>
      </div></header>
      <main id="main" class="wrap">
        <section class="hero" aria-labelledby="hero-title"><div class="hero-copy">
          <p class="availability"><span class="dot" aria-hidden="true"></span>${t(c.hero.availability)}</p>
          <p class="eyebrow">${t(c.hero.label)}</p>
          <h1 id="hero-title">${t(c.name)}<span class="period" aria-hidden="true">.</span></h1>
          <p class="pitch">${t(c.hero.pitch)}</p>
          <p class="intro">${t(c.hero.intro)}</p>
          <div class="actions"><a class="button primary" href="#work">${l('view')}${arr}</a><a class="button ghost" href="#contact">${l('contact')}</a>${cvButton}</div>
        </div>${portrait()}</section>
        <section id="services" class="chapter"><header class="section-head services-head" data-reveal><div class="diagram-bar"><span class="dot"></span>${l('servicesFigure')}<span class="diag-ref" dir="ltr">YB / 02</span></div><div class="services-body"><div class="services-copy"><p class="index"><bdi>01</bdi><span></span>${l('services')}</p><h2>${l('serviceHeading')}</h2><p class="muted">${l('serviceIntro')}</p></div>${servicesSrc?`<figure class="services-figure"><div class="services-shot"><div class="services-art"><img src="${servicesSrc}" alt="${lang==='ar'?'رسم توضيحي ليوسف بركات وبطاقات الخدمات تطفو فوق يديه':'Illustration of '+t(c.name)+' with service cards floating above his open hands'}" loading="lazy" decoding="async">${svcCards(servicesSrc)}</div></div></figure>`:''}</div></header>
          <div class="service-grid">${c.services.map((r,i)=>`<article class="panel service-panel" data-reveal><bdi class="stack-id" aria-hidden="true">/ 0${i+1}</bdi><h3>${t(r.name)}</h3><p class="muted">${t(r.detail)}</p></article>`).join('')}</div>
        </section>
        <section id="about" class="chapter">${head('02','about','aboutHeading','','about')}
          <div class="about-grid"><div class="about-copy" data-reveal>${c.about.map(line=>`<p>${t(line)}</p>`).join('')}</div>${diagram()}</div>
        </section>
        <section id="work" class="chapter">${head('03','work','workHeading','workIntro','projects')}
          <div class="project-grid">${c.projects.map((p,i)=>`<article class="project" data-reveal>
            <div class="project-cover ${esc(p.visual)}"><div class="project-id" aria-hidden="true"><bdi>${String(i+1).padStart(2,'0')}</bdi><span>${t(p.type)}</span></div><svg viewBox="0 0 132 58" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${marks[p.visual] || marks.pipeline}</svg></div>
            <div class="project-copy"><h3>${t(p.title)}</h3><p class="muted">${t(p.summary)}</p><p class="outcome"><span>${l('result')}</span>${t(p.outcome)}</p>${pills(p.tools)}${http(p.url)?`<a class="project-link" href="${http(p.url)}">${l('link')}${arr}</a>`:''}</div>
          </article>`).join('')}</div>
        </section>
        <section id="experience" class="chapter">${head('04','experience','expHeading','','experience')}
          <div class="experience-grid">
            <article class="panel mismar" data-reveal><h3>${t(c.mismar.name)}</h3><p class="muted industry">${t(c.mismar.industry)}</p>
              <ol class="timeline" role="list">${c.mismar.roles.map(r=>`<li><h4>${t(r.title)}</h4><p class="role-date">${t(r.date)}</p><p class="muted">${t(r.detail)}</p></li>`).join('')}</ol>
            </article>
            <article class="panel teaching" data-reveal><h3><bdi>${t(c.teaching.name)}</bdi></h3><p class="role-date">${t(c.teaching.date)}</p><div class="metric"><bdi${countNum>1?` data-count="${countNum}" data-suffix="${esc(countSuffix)}"`:''}>${t(c.teaching.count)}</bdi><span>${t(c.teaching.metric)}</span></div><h4>${t(c.teaching.role)}</h4><p class="muted">${t(c.teaching.detail)}</p></article>
          </div>
          <div class="other-roles">${c.otherRoles.map(r=>`<article class="panel other-role" data-reveal><h3>${t(r.organization)}</h3><h4>${t(r.title)}</h4><p class="role-date">${t(r.date)}</p>${r.detail?`<p class="muted">${t(r.detail)}</p>`:''}</article>`).join('')}</div>
        </section>
        <section id="stack" class="chapter">${head('05','stack','stackHeading','','skills')}
          <div class="stack-grid">${c.stack.map((s,i)=>`<article class="panel stack-panel" data-reveal><bdi class="stack-id" aria-hidden="true">/ 0${i+1}</bdi><h3>${t(s.name)}</h3><p class="muted">${t(s.detail)}</p><div class="skill-groups">${s.groups.map(g=>`<div><h4>${t(g.name)}</h4><ul>${g.items.map(x=>`<li><bdi>${t(x)}</bdi></li>`).join('')}</ul></div>`).join('')}</div></article>`).join('')}</div>
          <aside class="panel working-panel" data-reveal><h3>${l('workingHeading')}</h3><div class="working-grid">${c.workingSkills.map(s=>`<div><h4>${t(s.name)}</h4><p class="muted">${t(s.detail)}</p></div>`).join('')}</div></aside>
        </section>
        <section id="credentials" class="chapter">${head('06','credentials','credentialsHeading','','credentials')}
          <div class="credential-grid">
            <article class="panel credential-education" data-reveal>
              <p class="index"><bdi>01</bdi><span></span>${l('education')}</p>
              <h3>${t(c.credentials.education.degree)}</h3><p class="muted">${t(c.credentials.education.school)}</p><p class="role-date">${t(c.credentials.education.date)}</p>
            </article>
            <article class="panel credential-languages" data-reveal>
              <p class="index"><bdi>02</bdi><span></span>${l('languages')}</p>
              <dl class="languages">${c.credentials.languages.map(v=>`<div><dt>${t(v.name)}</dt><dd>${t(v.level)}</dd></div>`).join('')}</dl>
            </article>
            <article class="panel credential-awards" data-reveal>
              <h3>${l('awards')}</h3><ul class="credential-list" role="list">${c.credentials.awards.map(v=>`<li><h4>${t(v.name)}</h4><p class="role-date">${t(v.date)}</p><p class="muted">${t(v.detail)}</p></li>`).join('')}</ul>
            </article>
            <article class="panel credential-certs" data-reveal>
              <h3>${l('certifications')}</h3><ul class="credential-list" role="list">${c.credentials.certifications.map(v=>`<li><h4>${t(v.name)}</h4><p class="role-date"><bdi>${t(v.issuer)}</bdi> · ${t(v.date)}</p></li>`).join('')}</ul>
            </article>
          </div>
        </section>
        <section id="contact" class="chapter">${head('07','contact','contactHeading','','contact')}
          <div class="contact-panel panel" data-reveal><div><p class="availability"><span class="dot" aria-hidden="true"></span>${t(c.hero.availability)}</p><p class="muted region">${t(c.hero.region)}</p><p class="contact-note">${t(c.contact.note)}</p><div class="actions"><a class="button primary" href="${mail}">${l('email')}${arr}</a>${cvButton}${social}</div></div>
          <address><a href="${mail}"><bdi>${t(c.contact.email)}</bdi></a><a href="${tel}"><bdi dir="ltr">${t(c.contact.phone)}</bdi></a></address></div>
        </section>
      </main>
      <footer class="wrap footer"><span>${t(c.name)}</span><a href="#top">${l('back')} <span aria-hidden="true">↑</span></a></footer>`;
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealObserver = new IntersectionObserver(items => items.forEach(item => {
        if (item.isIntersecting) { item.target.classList.add('enter'); revealObserver.unobserve(item.target); }
      }), { threshold: .16 });
      root.querySelectorAll('[data-reveal]').forEach(node => revealObserver.observe(node));
    const counter = root.querySelector('[data-count]');
    if (counter && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const target = +counter.dataset.count || 0, suffix = counter.dataset.suffix || '', final = counter.textContent;
      const countObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        countObserver.disconnect();
        const start = performance.now(), span = 1400;
        const step = now => {
          const p = Math.min(1, (now - start) / span), eased = 1 - Math.pow(1 - p, 3);
          counter.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
          if (p < 1) requestAnimationFrame(step); else counter.textContent = final;
        };
        requestAnimationFrame(step);
      }), {threshold: .4});
      countObserver.observe(counter);
    }
    }
    const image = root.querySelector('.portrait-image');
    if (image) {
      const loaded = () => image.closest('.portrait').classList.add('has-image');
      if (image.complete && image.naturalWidth) loaded();
      else image.addEventListener('load',loaded,{once:true});
      image.addEventListener('error',()=>image.hidden=true,{once:true});
    }
    if (focusLang) root.querySelector(`[data-lang="${lang}"]`).focus({preventScroll:true});
  }
  root.addEventListener('click',event=>{
    const button = event.target.closest('[data-lang]');
    if (!button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (lang===button.dataset.lang) return;
    lang=button.dataset.lang;
    try { const url=new URL(location.href); url.searchParams.set('lang',lang); history.replaceState({},'',url); } catch {}
    render(true);
  });
  render();
})();
