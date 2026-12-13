const grid=document.getElementById("product-grid");
const filter=document.getElementById("category-filter");
const searchForm=document.getElementById("search-form");
const searchInput=document.getElementById("search-input");
const empty=document.getElementById("empty-state");
const cartKey="erastore_cart_v1";
let products=[];
let cart=JSON.parse(localStorage.getItem(cartKey)||"[]");
const count=document.getElementById("cart-count");
function updateCart(){count.textContent=cart.reduce((n,item)=>n+item.qty,0);localStorage.setItem(cartKey,JSON.stringify(cart));}
function escapeHtml(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function productCard(p){return `<article class="product-card" data-category="${escapeHtml(p.brand)}" data-name="${escapeHtml(p.name.toLowerCase())}">
<a class="product-photo-link" href="?product=${encodeURIComponent(p.slug)}" aria-label="Lihat ${escapeHtml(p.name)}"><div class="product-photo"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.closest('.product-photo').classList.add('image-failed');this.remove()"></div></a>
<div class="product-info"><small>${escapeHtml(p.brand)}</small><h3><a href="?product=${encodeURIComponent(p.slug)}">${escapeHtml(p.name)}</a></h3><p class="price">Harga akan ditampilkan setelah diatur Admin</p><button class="add-button" data-add="${escapeHtml(p.slug)}">Tambah ke keranjang</button></div></article>`;}
function renderProducts(){const category=filter.value;const query=searchInput.value.trim().toLowerCase();const shown=products.filter(p=>(category==="Semua"||category==="Smartphone"||p.brand.toLowerCase()===category.toLowerCase())&&(!query||p.name.toLowerCase().includes(query)||p.brand.toLowerCase().includes(query)));grid.innerHTML=shown.map(productCard).join("");empty.hidden=shown.length>0;}
function renderDetail(){const slug=new URLSearchParams(location.search).get("product");if(!slug)return;const p=products.find(x=>x.slug===slug);if(!p)return;const section=document.createElement("section");section.className="product-detail section";section.innerHTML=`<a class="back-link" href="./">← Kembali ke katalog</a><div class="detail-layout"><div class="detail-image"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}"></div><div class="detail-copy"><p class="eyebrow">${escapeHtml(p.brand)}</p><h1>${escapeHtml(p.name)}</h1><p class="detail-price">Harga akan ditampilkan setelah diatur Admin</p><p>Informasi produk dan ketersediaan akan dikelola langsung oleh toko ini.</p><button class="primary-button" data-add="${escapeHtml(p.slug)}">Tambah ke keranjang</button><div class="detail-note">Toko independen • Pemesanan diproses oleh pengelola toko.</div></div></div></section>`;document.querySelector("main").prepend(section);document.getElementById("produk").hidden=true;document.getElementById("kategori").hidden=true;}
function addToCart(slug){const p=products.find(x=>x.slug===slug);if(!p)return;const found=cart.find(x=>x.slug===slug);if(found)found.qty++;else cart.push({slug:p.slug,name:p.name,qty:1});updateCart();const btn=document.querySelector(`[data-add="${CSS.escape(slug)}"]`);if(btn){const old=btn.textContent;btn.textContent="Ditambahkan";setTimeout(()=>btn.textContent=old,1000);}}
filter.addEventListener("change",renderProducts);
searchForm.addEventListener("submit",event=>{event.preventDefault();renderProducts();document.getElementById("produk").scrollIntoView({behavior:"smooth"});});
document.querySelectorAll("[data-category]").forEach(link=>link.addEventListener("click",()=>{filter.value=link.dataset.category;renderProducts();}));
document.addEventListener("click",event=>{const btn=event.target.closest("[data-add]");if(btn){event.preventDefault();addToCart(btn.dataset.add);}});
document.getElementById("year").textContent=new Date().getFullYear();
updateCart();
fetch("data/products.json").then(r=>{if(!r.ok)throw new Error("catalog");return r.json();}).then(data=>{products=data;const brands=[...new Set(products.map(p=>p.brand))].sort();brands.forEach(brand=>{if(![...filter.options].some(o=>o.value===brand)){const option=document.createElement("option");option.value=brand;option.textContent=brand;filter.append(option);}});renderProducts();renderDetail();}).catch(()=>{grid.innerHTML='<p class="empty-state">Katalog belum dapat dimuat. Silakan muat ulang halaman.</p>';});
