// app.js - menu toggle, demo products rendering, simple auth placeholders
document.addEventListener('DOMContentLoaded', ()=>{
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menuBtn');
  const logoutLink = document.getElementById('logoutLink');
  menuBtn && menuBtn.addEventListener('click', ()=> sidebar.classList.toggle('open'));
  logoutLink && logoutLink.addEventListener('click', (e)=>{ e.preventDefault(); localStorage.removeItem('vyana_user'); alert('Logged out'); location.href='index.html'; });

  // Demo products (will render if window.demoProducts provided)
  window.demoProducts = window.demoProducts || [
    {id:1,title:'Sample Phone',price:'9,999',img:'assets/sample.png'},
    {id:2,title:'Sample Laptop',price:'49,999',img:'assets/sample.png'},
    {id:3,title:'Sample Headset',price:'2,499',img:'assets/sample.png'}
  ];

  window.renderProducts = function(products){
    const grid = document.getElementById('productGrid');
    if(!grid) return;
    grid.innerHTML = '';
    products.forEach(p=>{
      const div = document.createElement('div');
      div.className='card';
      div.innerHTML = `<img src="${p.img}" alt="${p.title}"/><h3>${p.title}</h3><p class="price">₹${p.price}</p><button class="btn" onclick="alert('Add to cart demo')">Add to cart</button>`;
      grid.appendChild(div);
    });
  };
});