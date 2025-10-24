const defaultDepts = [
  { name: 'CSE', color: '#0d6efd' },
  { name: 'ECE', color: '#198754' },
  { name: 'IT', color: '#ffc107' },
  { name: 'MECH', color: '#dc3545' },
  { name: 'CIVIL', color: '#6f42c1' }
];
const deptList = document.getElementById('deptList'),
      chart = document.getElementById('chart'),
      msg = document.getElementById('message');
function randomColor() { return '#' + Math.floor(Math.random() * 16777215).toString(16); }
function loadDepts() {
  deptList.innerHTML = '';
  defaultDepts.forEach(d => addDept(d.name, d.color));
}
function addDept(name = 'NEW', color = randomColor()) {
  const div = document.createElement('div');
  div.className = 'dept-item';
  div.innerHTML = `
    <input type="text" class="dept-name form-control form-control-sm" value="${name}">
    <input type="color" class="dept-color form-control form-control-sm" value="${color}">
    <button class="btn btn-sm btn-outline-danger remove">🗑</button>`;
  div.querySelector('.remove').onclick = () => div.remove();
  deptList.appendChild(div);
}
function getDepts() {
  const d = [];
  deptList.querySelectorAll('.dept-item').forEach(x => {
    const n = x.querySelector('.dept-name').value.trim(),
          c = x.querySelector('.dept-color').value;
    if (n) d.push({ name: n, color: c });
  });
  return d;
}
function isValid(r, c, n, g) {
  return [[1,0],[-1,0],[0,1],[0,-1]].every(([dr, dc]) =>
    !(g[r+dr] && g[r+dr][c+dc] === n));
}
function generate() {
  const rows = +document.getElementById('rows').value,
        cols = +document.getElementById('cols').value,
        depts = getDepts();
  if (depts.length < 2) return alert('Add at least 2 departments!');
  chart.innerHTML = '';
  const grid = Array.from({ length: rows }, () => Array(cols).fill(null)),
        table = document.createElement('table');
  for (let r = 0; r < rows; r++) {
    const tr = document.createElement('tr');
    for (let c = 0; c < cols; c++) {
      const td = document.createElement('td');
      let d;
      for (let i = 0; i < 50; i++) {
        d = depts[Math.floor(Math.random() * depts.length)];
        if (isValid(r, c, d.name, grid)) break;
      }
      if (!d) return alert('Rearrangement not possible!');
      grid[r][c] = d.name;
      td.style.background = d.color;
      td.innerHTML = `<div>${d.name}</div><small>${r+1}-${c+1}</small>`;
      tr.appendChild(td);
    }
    table.appendChild(tr);
  }
  chart.appendChild(table);
  msg.innerHTML = `<div class="alert alert-success mt-3">Seating Generated!</div>`;
}
document.getElementById('generate').onclick = generate;
document.getElementById('shuffle').onclick = generate;
document.getElementById('reset').onclick = () => { loadDepts(); chart.innerHTML = ''; msg.innerHTML = ''; };
document.getElementById('addDept').onclick = () => addDept();
document.getElementById('download').onclick = () => {
  if (!chart.firstChild) return alert('No seating chart!');
  html2canvas(chart, { scale: 2 }).then(c => {
    const a = document.createElement('a');
    a.download = 'seating-chart.png';
    a.href = c.toDataURL('image/png');
    a.click();
  });
};
loadDepts();
