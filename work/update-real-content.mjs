import fs from 'node:fs';

const file = new URL('../index.html', import.meta.url);
let html = fs.readFileSync(file, 'utf8');

html = html.replaceAll('>Проекты<', '>Наши работы<');

html = html.replace(/\s*<article class="card reveal"><div class="card-icon"><svg class="icon"><use href="#i-building"\/><\/svg><\/div><h3>Работа с юрлицами<\/h3>[\s\S]*?<\/article>/, '');
html = html.replace(/\s*<article class="card reveal"><div class="card-icon"><svg class="icon"><use href="#i-fan"\/><\/svg><\/div><h3>Сервис и чистка<\/h3>[\s\S]*?<\/article>/, '');

const newContent = `    <section class="section alt" id="projects"><div class="container"><div class="section-head reveal"><p class="eyebrow">Наши работы</p><h2>Реальные объекты — от квартиры до производства</h2></div><div class="projects">
      <article class="project reveal"><img src="assets/works/apartment.jpg" alt="Сплит-система, установленная в квартире площадью 56 квадратных метров" loading="lazy"><div class="project-copy"><span class="tag">Квартира · 56 м²</span><h3>Монтаж сплит-системы</h3></div></article>
      <article class="project reveal"><img src="assets/works/factory-ventilation.jpg" alt="Система вентиляции в производственном цехе" loading="lazy"><div class="project-copy"><span class="tag">Производственный цех</span><h3>Монтаж вентиляции</h3></div></article>
      <article class="project reveal"><img src="assets/works/office-320.jpg" alt="Кассетные сплит-системы и вентиляция в офисе" loading="lazy"><div class="project-copy"><span class="tag">Офис · 320 м²</span><h3>Вентиляция и кассетные сплит-системы</h3></div></article>
      <article class="project reveal"><img src="assets/works/shopping-center.jpg" alt="Наружные блоки полупромышленных сплит-систем торгового центра" loading="lazy"><div class="project-copy"><span class="tag">Торговый центр</span><h3>Полупромышленные сплит-системы на кровле</h3></div></article>
      <article class="project reveal"><img src="assets/works/roof-fans.jpg" alt="Крышные вентиляторы на здании АБК завода" loading="lazy"><div class="project-copy"><span class="tag">Здание АБК завода</span><h3>Крышные вентиляторы на кровле</h3></div></article>
      <article class="project reveal"><img src="assets/works/mixing-unit.jpg" alt="Смесительный узел системы вентиляции производственного цеха" loading="lazy"><div class="project-copy"><span class="tag">Производственный цех</span><h3>Смесительный узел системы вентиляции</h3></div></article>
      <article class="project reveal"><img src="assets/works/shop-90.jpg" alt="Монтаж потолочной сплит-системы в магазине" loading="lazy"><div class="project-copy"><span class="tag">Магазин · 90 м²</span><h3>Монтаж потолочной сплит-системы</h3></div></article>
    </div></div></section>

    <section class="section" id="reviews"><div class="container"><div class="section-head reveal"><p class="eyebrow">Отзывы</p><h2>Что говорят наши заказчики</h2></div><div class="reviews online-reviews">
      <article class="review reveal"><div class="stars" aria-label="5 из 5 звёзд">★★★★★</div><q>Установку кондиционера выполнили чётко, быстро, с вниманием ко всем деталям. Особенно порадовали вежливость, пунктуальность и чистота.</q><div class="review-person"><div class="avatar">Н</div><div><strong>natalibarnaul</strong><small>Монтаж кондиционера</small></div></div><a class="review-source" href="https://barnaul.flamp.ru/user2263894" target="_blank" rel="noopener">Flamp / 2ГИС · 29 апреля 2025</a></article>
      <article class="review reveal"><div class="stars" aria-label="5 из 5 звёзд">★★★★★</div><q>Монтаж произвели в удобное для меня время, быстро, чисто, вынесли за собой мусор. Рассказали о работе кондиционера.</q><div class="review-person"><div class="avatar">ГМ</div><div><strong>Галина Малина</strong><small>Установка кондиционера</small></div></div><a class="review-source" href="https://yandex.ru/maps/org/ovk_market/90064571218/" target="_blank" rel="noopener">Яндекс Карты · Барнаул</a></article>
    </div><h3 class="letters-title reveal">Благодарственные письма</h3><div class="letters">
      <a class="letter-card reveal" href="assets/letters/aleysk.pdf" target="_blank" rel="noopener"><img src="assets/letters/aleysk.png" alt="Благодарственное письмо Алейскзернопродукт" loading="lazy"><div><span class="tag">Промышленность</span><h3>АО «Алейскзернопродукт»</h3><p>За качественное обслуживание систем кондиционирования и вентиляции, профессионализм и надёжность.</p><strong>Открыть письмо</strong></div></a>
      <a class="letter-card reveal" href="assets/letters/gorelektroset.pdf" target="_blank" rel="noopener"><img src="assets/letters/gorelektroset.png" alt="Благодарственное письмо Барнаульская горэлектросеть" loading="lazy"><div><span class="tag">Энергетика</span><h3>АО «Барнаульская горэлектросеть»</h3><p>За качественное техническое обслуживание и монтаж систем кондиционирования.</p><strong>Открыть письмо</strong></div></a>
      <a class="letter-card reveal" href="assets/letters/holod.pdf" target="_blank" rel="noopener"><img src="assets/letters/holod.png" alt="Благодарственное письмо компании Холод" loading="lazy"><div><span class="tag">Производство</span><h3>ООО «Холод»</h3><p>За успешное многолетнее сотрудничество, добросовестный труд и ответственное партнёрство.</p><strong>Открыть письмо</strong></div></a>
    </div></div></section>`;

const contentPattern = /    <section class="section alt" id="projects">[\s\S]*?<\/section>\s*<section class="section" id="reviews">[\s\S]*?<\/section>/;
if (!contentPattern.test(html)) throw new Error('Projects and reviews sections not found');
html = html.replace(contentPattern, newContent);

const oldReviewCss = '.reviews{display:grid;gap:14px}.review{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:25px}.stars{color:#53852f;letter-spacing:.12em}.review q{display:block;margin:15px 0 20px;color:#344954;font-size:1.02rem}.review-person{display:flex;gap:12px;align-items:center}.avatar{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--mint);color:var(--green);font-weight:900}.review-person small{display:block;color:var(--muted)}.demo-note{color:var(--muted);font-size:.86rem;margin-top:-20px;margin-bottom:28px}';
const newReviewCss = '.reviews{display:grid;gap:14px}.review{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:25px}.stars{color:#53852f;letter-spacing:.12em}.review q{display:block;margin:15px 0 20px;color:#344954;font-size:1.02rem}.review-person{display:flex;gap:12px;align-items:center}.avatar{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--mint);color:var(--green);font-weight:900}.review-person small{display:block;color:var(--muted)}.review-source{display:inline-block;margin-top:18px;color:var(--green);font-size:.88rem;font-weight:800;border-bottom:1px solid #a7cbb4}.letters-title{margin:48px 0 20px}.letters{display:grid;gap:16px}.letter-card{overflow:hidden;background:#fff;border:1px solid var(--line);border-radius:var(--radius);transition:.25s ease}.letter-card:hover{transform:translateY(-5px);box-shadow:var(--shadow);border-color:#c5d7d0}.letter-card img{width:100%;height:220px;object-fit:cover;object-position:top}.letter-card>div{padding:20px}.letter-card h3{margin:12px 0 9px}.letter-card p{color:var(--muted);margin-bottom:14px}.letter-card strong{color:var(--green)}';
if (!html.includes(oldReviewCss)) throw new Error('Review CSS not found');
html = html.replace(oldReviewCss, newReviewCss);

html = html.replace('.benefits{grid-template-columns:repeat(3,1fr)}', '.benefits{grid-template-columns:repeat(4,1fr)}');
html = html.replace('.project:nth-child(3),.project:nth-child(4),.project:nth-child(5){grid-column:span 4}.reviews{grid-template-columns:repeat(3,1fr)}', '.project:nth-child(3),.project:nth-child(4),.project:nth-child(5){grid-column:span 4}.project:nth-child(6),.project:nth-child(7){grid-column:span 6}.reviews{grid-template-columns:repeat(2,1fr);max-width:900px}.letters{grid-template-columns:repeat(3,1fr)}');
html = html.replace('.reviews{grid-template-columns:repeat(2,1fr)}.form-grid.two', '.reviews{grid-template-columns:repeat(2,1fr)}.letters{grid-template-columns:repeat(2,1fr)}.form-grid.two');

fs.writeFileSync(file, html, 'utf8');
