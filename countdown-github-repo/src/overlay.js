const container = document.getElementById('container');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

let timers = [];
window.api.renderTimers((list) => {
  timers = list.map(t => ({ ...t }));
  ensureSorted();
  render();
});

function ensureSorted() {
  timers.sort((a,b) => new Date(a.target) - new Date(b.target));
}

function fmt(ms) {
  const neg = ms < 0;
  ms = Math.abs(ms);
  const s = Math.floor(ms/1000);
  const d = Math.floor(s/86400);
  const h = Math.floor((s%86400)/3600);
  const m = Math.floor((s%3600)/60);
  const ss = s%60;
  const pad = (n)=> String(n).padStart(2,'0');
  const base = `${d>0? d+'天 ' : ''}${pad(h)}:${pad(m)}:${pad(ss)}`;
  return neg ? `已过 ${base}` : base;
}

function render() {
  container.innerHTML = '';
  const now = Date.now();

  timers.forEach(t => {
    const remain = new Date(t.target).getTime() - now;
    const tile = document.createElement('div');
    tile.className = `timer ${prefersDark ? 'dark' : ''} ${remain < 10*60*1000 ? 'soon' : ''}`;
    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = t.name;

    const left = document.createElement('div');
    left.className = 'remaining';
    left.textContent = fmt(remain);

    tile.appendChild(name);
    tile.appendChild(left);
    container.appendChild(tile);
  });
}

setInterval(render, 1000);
