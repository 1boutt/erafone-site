const grid=document.getElementById("product-grid");
const filter=document.getElementById("category-filter");
const searchForm=document.getElementById("search-form");
const searchInput=document.getElementById("search-input");
const empty=document.getElementById("empty-state");
let cart=0;
function applyFilters(){
  const category=filter.value;
  const query=searchInput.value.trim().toLowerCase();
  let visible=0;
  document.querySelectorAll(".product-card").forEach(card=>{
    const matchCategory=category==="Semua"||card.dataset.category===category;
    const matchQuery=!query||card.dataset.name.toLowerCase().includes(query)||card.dataset.category.toLowerCase().includes(query);
    card.hidden=!(matchCategory&&matchQuery);
    if(!card.hidden) visible++;
  });
  empty.hidden=visible!==0;
}
filter.addEventListener("change",applyFilters);
searchForm.addEventListener("submit",event=>{event.preventDefault();applyFilters();document.getElementById("produk").scrollIntoView({behavior:"smooth"});});
document.querySelectorAll("[data-category]").forEach(link=>link.addEventListener("click",()=>{
  filter.value=link.dataset.category;
  applyFilters();
}));
grid.addEventListener("click",event=>{
  const button=event.target.closest("[data-add]");
  if(!button)return;
  cart++;
  document.getElementById("cart-count").textContent=cart;
  button.textContent="Ditambahkan";
  setTimeout(()=>button.textContent="Tambah ke keranjang",1100);
});
document.getElementById("year").textContent=new Date().getFullYear();