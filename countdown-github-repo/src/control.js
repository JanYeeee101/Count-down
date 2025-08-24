import Store from 'electron-store';
const store = new Store({ name: 'countdowns' });

const listEl = document.getElementById('list');
const addBtn = document.getElementById('add');
const passChk = document.getElementById('passthrough');

let timers = store.get('timers', []);
window.api.sendTimers(timers);

function renderList() {
  listEl.innerHTML = '';
  timers
    .sort((a,b) => new Date(a.target) - new Date(b.target))
    .forEach((t, idx) => {
      const li = document.createElement('li');

      const meta = document.createElement('div');
      meta.className = 'meta';
      const title = document.createElement('div');
      title.className = 'title';
      title.textContent = t.name;
      const time = document.createElement('div');
      time.className = 'time';
      time.textContent = new Date(t.target).toLocaleString();
      meta.appendChild(title);
      meta.appendChild(time);

      const actions = document.createElement('div');
      actions.className = 'actions';
      const edit = document.createElement('button');
      edit.className = 'icon';
      edit.textContent = '编辑';
      edit.onclick = () => editTimer(idx);
      const del = document.createElement('button');
      del.className = 'icon';
      del.textContent = '删除';
      del.onclick = () => { timers.splice(idx,1); persist(); };
      actions.appendChild(edit);
      actions.appendChild(del);

      li.appendChild(meta);
      li.appendChild(actions);
      listEl.appendChild(li);
    });
}

function editTimer(idx) {
  const original = timers[idx] || { name: '', target: '' };
  const name = prompt('事件名称：', original.name);
  if (name === null) return;
  const datetime = prompt('目标时间（如 2025-12-31 23:59:59）：', original.target ? original.target.replace('T',' ').slice(0,19) : '');
  if (datetime === null) return;
  const parsed = new Date(datetime.replace(' ', 'T'));
  if (isNaN(parsed.getTime())) { alert('时间格式不正确'); return; }

  timers[idx] = { name, target: parsed.toISOString() };
  persist();
}

addBtn.onclick = () => {
  const name = prompt('事件名称：', '新倒计时');
  if (name === null) return;
  const datetime = prompt('目标时间（如 2025-12-31 23:59:59）：', '');
  if (datetime === null) return;
  const parsed = new Date(datetime.replace(' ', 'T'));
  if (isNaN(parsed.getTime())) { alert('时间格式不正确'); return; }
  timers.push({ name, target: parsed.toISOString() });
  persist();
};

passChk.onchange = () => {
  window.api.togglePassthrough(passChk.checked);
};

function persist() {
  store.set('timers', timers);
  renderList();
  window.api.sendTimers(timers);
}
renderList();
