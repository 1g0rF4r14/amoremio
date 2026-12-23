{
  const $ = id => document.getElementById(id);
  const raiz = document.documentElement;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const foto = (nome, alt, preguica = true) => `<button class="foto" data-foto="${nome}" aria-label="Ampliar foto: ${alt}"><img src="./assets/img/nos/${nome}.webp" width="${FOTOS[nome][0]}" height="${FOTOS[nome][1]}" alt="${alt}"${preguica ? ' loading="lazy"' : ''}></button>`;

  // ---------- contador ----------
  const inicio = new Date(2023, 5, 12);
  function tempoJuntos(hoje) {
    let meses = (hoje.getFullYear() - 2023) * 12 + hoje.getMonth() - 5;
    if (hoje.getDate() < 12) meses--;
    const ultimo = new Date(2023, 5 + meses, 12);
    const dia = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return { partes: [Math.floor(meses / 12), meses % 12, (dia(hoje) - dia(ultimo)) / 864e5], noites: (dia(hoje) - dia(inicio)) / 864e5 };
  }
  const nomes = [['ano', 'anos'], ['mês', 'meses'], ['dia', 'dias']];
  let diaMostrado = '';
  function contar() {
    const agora = new Date();
    if (agora.toDateString() !== diaMostrado) {
      diaMostrado = agora.toDateString();
      const t = tempoJuntos(agora);
      $('conta').innerHTML = t.partes.map((n, i) => `<div><b>${n}</b><span>${nomes[i][n === 1 ? 0 : 1]}</span></div>`).join('');
      $('noites').textContent = `São ${t.noites.toLocaleString('pt-BR')} noites sob a mesma estrela, desde 12 de junho de 2023.`;
    }
    const d = n => String(n).padStart(2, '0');
    $('relogio').textContent = `e ${d(agora.getHours())}h ${d(agora.getMinutes())}min ${d(agora.getSeconds())}s`;
  }
  contar();
  setInterval(contar, 1000);

  // ---------- história ----------
  const anos = [...new Set(MOMENTOS.map(m => m.ano))];
  $('anos').innerHTML = anos.map(a => `<a href="#ano${a}">${a}</a>`).join('');
  $('lista').innerHTML = anos.map(a => `<section class="ano" id="ano${a}"><h2>${a}</h2>${MOMENTOS.map((m, i) => m.ano !== a ? '' : `
    <article class="momento" id="m${i}">
      <div class="fotos n${m.fotos.length} sobe">${m.fotos.map(f => foto(f, m.titulo)).join('')}</div>
      <div class="texto sobe"><time>${m.data}</time><h3>${m.titulo}</h3><p>${m.texto}</p></div>
    </article>`).join('')}</section>`).join('');
  $('trilho').innerHTML = BEIJOS.map(f => foto(f, 'Um beijo nosso')).join('');

  // ---------- constelação ----------
  const total = MOMENTOS.length;
  const curva = t => [16 * Math.sin(t) ** 3, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
  // distribui as estrelas em distâncias iguais ao longo do coração
  const fina = Array.from({ length: 1201 }, (_, i) => curva(i / 1200 * 2 * Math.PI));
  const soma = [0];
  for (let i = 1; i < fina.length; i++) soma.push(soma[i - 1] + Math.hypot(fina[i][0] - fina[i - 1][0], fina[i][1] - fina[i - 1][1]));
  const pontos = MOMENTOS.map((_, i) => {
    const p = fina[soma.findIndex(s => s >= i / total * soma[1200])];
    return [200 + p[0] * 11.6, 162 + p[1] * 11.6];
  });
  const linha = [...pontos, pontos[0]].map(p => p.map(n => n.toFixed(1)).join()).join(' ');
  $('mapa').innerHTML = `<polyline pathLength="1" points="${linha}"/>` + pontos.map(([x, y], i) => {
    const r = 6 + (i * 7 % 5);
    return `<a href="#m${i}" data-i="${i}" aria-label="${MOMENTOS[i].titulo}, ${MOMENTOS[i].data} de ${MOMENTOS[i].ano}"><circle class="toque" cx="${x}" cy="${y}" r="14"/><path style="--d:-${i * .37}s" d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z"/></a>`;
  }).join('');
  const rotular = e => {
    const m = MOMENTOS[e.target.closest('a')?.dataset.i];
    if (m) $('rotulo').textContent = /virada|dezembro|novembro|outubro|setembro|agosto|julho|junho|maio|abril|março|janeiro/i.test(m.data) ? `${m.titulo}, ${m.data.toLowerCase()} de ${m.ano}` : m.titulo;
  };
  $('mapa').addEventListener('pointerover', rotular);
  $('mapa').addEventListener('focusin', rotular);

  // ---------- aparecer ao rolar ----------
  if ('IntersectionObserver' in window && !calmo) {
    raiz.classList.add('js');
    const ver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('viu'); ver.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.sobe,#mapa').forEach(e => ver.observe(e));
  }
  if ('IntersectionObserver' in window) {
    const marcar = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) document.querySelectorAll('#anos a').forEach(a => a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    }), { rootMargin: '-45% 0px -54% 0px' });
    document.querySelectorAll('.ano').forEach(e => marcar.observe(e));
  }

  // ---------- foto ampliada ----------
  const botoes = [...document.querySelectorAll('.foto')];
  let atual = 0;
  function mostrar(i) {
    atual = (i + botoes.length) % botoes.length;
    const b = botoes[atual], m = MOMENTOS[b.closest('.momento')?.id.slice(1)];
    const nova = $('grande').cloneNode();
    nova.src = b.firstElementChild.src;
    nova.alt = b.firstElementChild.alt;
    $('grande').replaceWith(nova);
    $('legenda').textContent = m ? `${m.titulo}, ${m.ano}` : 'Um beijo nosso';
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.foto');
    if (b) { mostrar(botoes.indexOf(b)); $('tela').showModal(); }
  });
  $('antes').onclick = () => mostrar(atual - 1);
  $('depois').onclick = () => mostrar(atual + 1);
  $('fechar').onclick = () => $('tela').close();
  $('tela').addEventListener('click', e => { if (e.target.tagName === 'FIGURE') $('tela').close(); });
  $('tela').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') mostrar(atual - 1); if (e.key === 'ArrowRight') mostrar(atual + 1); });
  let toque = null;
  $('tela').addEventListener('touchstart', e => { toque = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  $('tela').addEventListener('touchend', e => {
    if (toque === null) return;
    const d = e.changedTouches[0].clientX - toque;
    if (Math.abs(d) > 50) mostrar(atual + (d < 0 ? 1 : -1));
    toque = null;
  });

  // ---------- pedido ----------
  const pedidos = ['Pedido guardado. O meu já se realizou: é você.', 'Que a gente tenha todos os próximos dezembros.', 'Mais uma viagem, mais um beijo, mais uma vida.', 'Eu te amo além da vida.'];
  let vez = 0;
  $('evangeline').onclick = () => {
    const b = $('evangeline'), r = b.getBoundingClientRect();
    $('pedido').textContent = pedidos[vez++ % pedidos.length];
    if (calmo) return;
    b.classList.remove('sim'); void b.offsetWidth; b.classList.add('sim');
    for (let i = 0; i < 26; i++) {
      const s = document.createElement('span'), a = Math.random() * 6.28, d = 120 + Math.random() * 260;
      s.className = 'voa'; s.textContent = i % 3 ? '♥' : '✦'; s.setAttribute('aria-hidden', 'true');
      s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;font-size:${14 + Math.random() * 24}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 80}px;--r:${Math.random() * 180 - 90}deg;--t:${1.2 + Math.random()}s`;
      if (i % 3 === 0) s.style.color = '#ffe9b8';
      s.onanimationend = () => s.remove();
      document.body.append(s);
    }
    cadente = { x: Math.random() * L * .5, y: Math.random() * A * .3, v: 0 };
  };

  // ---------- céu ----------
  const tela = $('ceu'), c = tela.getContext('2d');
  let L = 0, A = 0, estrelas = [], cadente = null, ultimo = 0;
  function medir() {
    // no celular a barra do navegador muda a altura ao rolar: só refaz se a largura mudar
    if (innerWidth === L && Math.abs(innerHeight - A) < 160) return;
    L = innerWidth; A = innerHeight;
    const d = Math.min(devicePixelRatio || 1, 2);
    tela.width = L * d; tela.height = A * d; c.setTransform(d, 0, 0, d, 0, 0);
    estrelas = Array.from({ length: Math.min(150, Math.round(L * A / 5200)) }, () => ({ x: Math.random() * L, y: Math.random() * A, r: .5 + Math.random() ** 3 * 1.5, f: Math.random() * 6.28, v: .5 + Math.random() }));
    pintar(0);
  }
  function pintar(t) {
    c.clearRect(0, 0, L, A);
    c.fillStyle = '#fff1d0';
    for (const e of estrelas) {
      c.globalAlpha = .3 + .5 * (.5 + .5 * Math.sin(t / 1000 * e.v + e.f));
      c.beginPath(); c.arc(e.x, e.y, e.r, 0, 6.29); c.fill();
    }
    if (cadente) {
      const { x, y, v } = cadente, px = x + v * 1.6, py = y + v * .7;
      const g = c.createLinearGradient(px, py, px - 130, py - 57);
      g.addColorStop(0, '#fff6dc'); g.addColorStop(1, '#fff6dc00');
      c.globalAlpha = 1; c.strokeStyle = g; c.lineWidth = 2;
      c.beginPath(); c.moveTo(px, py); c.lineTo(px - 130, py - 57); c.stroke();
      cadente.v += 14;
      if (px > L + 160 || py > A + 80) cadente = null;
    } else if (Math.random() < .004) cadente = { x: Math.random() * L * .6, y: Math.random() * A * .4, v: 0 };
    c.globalAlpha = 1;
  }
  function quadro(t) {
    if (t - ultimo > 32) { pintar(t); ultimo = t; }
    requestAnimationFrame(quadro);
  }
  medir();
  addEventListener('resize', medir);
  if (!calmo) requestAnimationFrame(quadro);
}
