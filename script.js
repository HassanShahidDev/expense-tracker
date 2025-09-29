const f = document.getElementById('f');
const list = document.getElementById('list');
const totalEl = document.getElementById('total');

function load(){
  const items = JSON.parse(localStorage.getItem('expenses')||'[]');
  list.innerHTML = '';
  items.forEach((it,idx)=>{
    const li = document.createElement('li');
    li.innerHTML = `<span>${it.title}</span><span>${it.amount} <button data-idx="${idx}" class="del">x</button></span>`;
    list.appendChild(li);
  });
  totalEl.textContent = items.reduce((s,i)=>s+Number(i.amount),0);
}

f.addEventListener('submit', e=>{
  e.preventDefault();
  const title = document.getElementById('title').value;
  const amount = document.getElementById('amount').value;
  const items = JSON.parse(localStorage.getItem('expenses')||'[]');
  items.push({title,amount});
  localStorage.setItem('expenses', JSON.stringify(items));
  f.reset();
  load();
});

list.addEventListener('click', e=>{
  if(e.target.classList.contains('del')){
    const idx = e.target.dataset.idx;
    const items = JSON.parse(localStorage.getItem('expenses')||'[]');
    items.splice(idx,1);
    localStorage.setItem('expenses', JSON.stringify(items));
    load();
  }
});

load();
