const main = document.querySelector('main');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function safeURL(value, image = false) { try { const u = new URL(value, location.href); return ['http:', 'https:'].includes(u.protocol) || (image && /^data:image\/(png|jpeg|webp|gif);base64,/i.test(value)) ? esc(u.href) : ''; } catch { return ''; } }
let content;
function render() {
 const hash = location.hash || '#home';
 const project = content.projects.find(p => hash === '#project/' + encodeURIComponent(p.id));
 const isHome = !hash.startsWith('#project/');
 document.querySelector('#navigation').innerHTML = '<a href="#home">Home</a>' + content.projects.map(p => `<a href="#project/${encodeURIComponent(p.id)}">${esc(p.title)}</a>`).join('');
 document.querySelectorAll('nav a').forEach(a => {if(a.getAttribute('href') === (isHome ? '#home' : hash)) a.setAttribute('aria-current','page');});
 document.title = project ? `${project.title} | ${content.title}` : content.title;
 if (project) {
  main.innerHTML = `<article class="project-page"><p class="eyebrow">${esc(project.category || 'Project')}</p><h1>${esc(project.title)}</h1>${project.summary ? `<p class="lead">${esc(project.summary)}</p>` : ''}<div class="tags">${(project.tools || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>${[['purpose','Purpose'],['process','Process and my contribution'],['result','Result'],['reflection','Reflection']].filter(([key]) => project[key]).map(([key,title]) => `<section class="project-section"><h2>${title}</h2><p>${esc(project[key])}</p></section>`).join('')}<div class="actions">${(project.links || []).filter(l => safeURL(l.url)).map(l => `<a class="button secondary" href="${safeURL(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label || 'View project')}</a>`).join('')}</div><div class="gallery">${(project.images || []).filter(i => safeURL(i.src,true)).map(i => `<figure><img src="${safeURL(i.src,true)}" alt="${esc(i.caption || project.title)}" loading="lazy">${i.caption ? `<figcaption>${esc(i.caption)}</figcaption>` : ''}</figure>`).join('')}</div></article>`;
 } else if (!isHome) {
  main.innerHTML='<section class="home"><h1>Project not found</h1><a href="#home">Return home</a></section>';
 } else {
  main.innerHTML = `<section class="home"><p class="eyebrow">${esc(content.name)} · SDU</p><h1>AI in Accounting<br>and Business</h1><p class="lead">${esc(content.intro)}</p><p class="home-note">${content.projects.length ? 'Select an assignment from the tabs above to view the work, images and links.' : 'Assignments will be added as separate tabs.'}</p></section>`;
 }
 window.scrollTo(0,0);
}
fetch('content.json').then(r => {if(!r.ok) throw Error();return r.json();}).then(data => {content=data;render();window.addEventListener('hashchange',()=>{render();main.focus({preventScroll:true});});}).catch(() => {main.innerHTML='<section class="home"><h1>Unable to load the portfolio</h1><p>Please reload the page.</p></section>';});
