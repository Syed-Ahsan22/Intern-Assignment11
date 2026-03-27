
const products=[
  {id:1,name:"Nike Air Zoom Pegasus 39",price:120,category:"Footwear",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
  {id:2,name:"Adidas Ultraboost 23",price:180,category:"Footwear",image:"https://tse3.mm.bing.net/th/id/OIP.zh260Ss5tX3oRucCACgxrwHaHa?pid=Api&h=220&P=0"},
  {id:3,name:"Apple Watch Series 9",price:399,category:"Electronics",image:"https://robots.net/wp-content/uploads/2024/01/inside-the-technology-how-smartwatches-function-1704803648.jpg"},
  {id:4,name:"Sony WH-1000XM5 Headphones",price:350,category:"Electronics",image:"https://pngimg.com/uploads/headphones/headphones_PNG101952.png"},
  {id:5,name:"Herschel Little America Backpack",price:85,category:"Accessories",image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"},
  {id:6,name:"Ray-Ban Wayfarer Sunglasses",price:150,category:"Accessories",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083"},
  {id:7,name:"Logitech MX Master 3 Mouse",price:99,category:"Electronics",image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3"},
  {id:8,name:"Patagonia Down Jacket",price:250,category:"Clothing",image:"https://pngset.com/images/quilted-jackets-photo-patagonia-down-jacket-womens-grey-clothing-apparel-coat-blazer-transparent-png-95437.png"},
  {id:9,name:"Levi's 501 Jeans",price:60,category:"Clothing",image:"https://w7.pngwing.com/pngs/90/956/png-transparent-jeans-levi-strauss-co-levi-s-501-pants-bell-bottoms-jeans.png"},
  {id:10,name:"Converse Chuck Taylor All-Star",price:70,category:"Footwear",image:"https://cdn.evrysz.net/473x340/1/converse-chuck-taylor-all-star-lugged-heel-chelsea-boot-totally-fudged-totally-fudged-totally-fudged-a12986c.png"}
];


let cart=JSON.parse(localStorage.getItem('cart'))||[];


function renderProducts(list){
  const container=document.getElementById('products');
  container.innerHTML='';
  list.forEach(p=>{
    const card=document.createElement('div');
    card.className='card';
    card.innerHTML=`
      <img src="${p.image}" alt="${p.name}">
      <div class="card-content">
        <h4>${p.name}</h4>
        <p class="price">$${p.price}</p>
        <button>Add to Cart</button>
      </div>
    `;
    card.querySelector('button').addEventListener('click', e=>{
      e.stopPropagation();
      addToCart(p.id);
    });
    card.addEventListener('click', ()=>showProduct(p.id));
    container.appendChild(card);
  });
}


function addToCart(id){
  const item=products.find(p=>p.id===id);
  const exist=cart.find(c=>c.id===id);
  if(exist) exist.qty+=1;
  else cart.push({...item,qty:1});
  updateCart();
}

function removeFromCart(id){
  cart=cart.filter(c=>c.id!==id);
  updateCart();
}

function changeQty(id,qty){
  const item=cart.find(c=>c.id===id);
  item.qty=parseInt(qty);
  if(item.qty<=0) removeFromCart(id);
  updateCart();
}

function updateCart(){
  localStorage.setItem('cart',JSON.stringify(cart));
  document.getElementById('cart-count').innerText=cart.reduce((a,c)=>a+c.qty,0);

  const cartItems=document.getElementById('cart-items');
  cartItems.innerHTML='';
  let total=0;
  cart.forEach(item=>{
    total+=item.price*item.qty;
    const div=document.createElement('div');
    div.className='cart-item';
    div.innerHTML=`
      <span>${item.name} ($${item.price})</span>
      <input type="number" min="1" value="${item.qty}">
      <button>❌</button>
    `;
    div.querySelector('input').addEventListener('change', e=>changeQty(item.id,e.target.value));
    div.querySelector('button').addEventListener('click', ()=>removeFromCart(item.id));
    cartItems.appendChild(div);
  });
  document.getElementById('total').innerText=total;
}


function toggleCart(){
  document.getElementById('cart').classList.toggle('active');
  document.getElementById('overlay').classList.toggle('active');
}


function checkout(){
  alert("Checkout successful!");
  cart=[];
  updateCart();
  toggleCart();
}


function filterProducts(){
  const searchVal=document.getElementById('search').value.toLowerCase();
  const category=document.getElementById('category-filter').value;
  const minPrice=parseFloat(document.getElementById('min-price').value)||0;
  const maxPrice=parseFloat(document.getElementById('max-price').value)||Infinity;

  const filtered=products.filter(p=>{
    return p.name.toLowerCase().includes(searchVal) &&
           (category ? p.category===category : true) &&
           p.price>=minPrice && p.price<=maxPrice;
  });
  renderProducts(filtered);
}


function showProduct(id){
  const p=products.find(pr=>pr.id===id);
  alert(`${p.name}\nCategory: ${p.category}\nPrice: $${p.price}`);
}


document.getElementById('search').addEventListener('input',filterProducts);
document.getElementById('category-filter').addEventListener('change',filterProducts);
document.getElementById('min-price').addEventListener('input',filterProducts);
document.getElementById('max-price').addEventListener('input',filterProducts);


renderProducts(products);
updateCart();