/* FORMA — independent training storefront, no paid services or backend required.
   Tracking and consent integrations are intentionally left for course exercises.
   All orders/payments/identity are simulated and browser-local. */
(() => {
'use strict';
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const byId = id => document.getElementById(id);
const page = document.body.dataset.page || 'index';
const params = new URLSearchParams(location.search);
const currency = 'USD';
const price = n => new Intl.NumberFormat('en-US',{style:'currency',currency}).format(n);
const safe = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photo = (id,w=920,h=1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=82`;
const IMG = {
  hero:'photo-1497366811353-6870744d04b2',
  story:'photo-1497366754035-f200968a6e72',
  lifestyle:'photo-1524758631624-e2822e304c36',
  travel:'photo-1527631746610-bca00a040d60',
  journal:'photo-1494438639946-1ebd1d20bf85',
  bloom:'photo-1490750967868-88aa4486c946'
};
const categories = [
 {id:'tech', name:'Tech & Audio', short:'Better connected.', description:'Beautiful tools to bring clarity to your day.', photo:'photo-1548611716-2f3c3aa130df'},
 {id:'home', name:'Home & Living', short:'Space to breathe.', description:'Understated essentials for rooms you love.', photo:'photo-1497366754035-f200968a6e72'},
 {id:'carry', name:'Bags & Style', short:'Out in the world.', description:'Easy everyday companions, wherever you go.', photo:'photo-1553062407-98eeb64c6a62'},
 {id:'wellness', name:'Move & Explore', short:'Find your rhythm.', description:'Made for movement, discovery, and a little fresh air.', photo:'photo-1640622332810-039ad9c96409'}
];
const products = [
 {id:'AUD-101',slug:'studio-wireless-headphones',name:'Studio Wireless Headphones',cat:'tech',category:'Tech & Audio',brand:'FORMA Studio',price:129,compare:169,rating:4.9,reviews:124,tag:'BESTSELLER',color:'Warm Sand',stock:12,img:'photo-1505740420928-5e560c06d30e',desc:'A sound experience that makes room for everything that matters. Soft, comfortable and carefully considered.',features:['Up to 30 hours of listening','Soft over-ear fit','Bluetooth wireless connection']},
 {id:'AUD-102',slug:'on-the-go-audio',name:'Everyday On-Ear Headphones',cat:'tech',category:'Tech & Audio',brand:'FORMA Studio',price:89,compare:0,rating:4.8,reviews:86,tag:'NEW',color:'Graphite',stock:16,img:'photo-1548611716-2f3c3aa130df',desc:'Your soundtrack to the everyday, with a lightweight fit and a compact profile.',features:['Lightweight design','Simple wireless pairing','Fold-flat storage']},
 {id:'TEC-103',slug:'analog-film-camera',name:'Analog Film Camera',cat:'tech',category:'Tech & Audio',brand:'FORMA Objects',price:149,compare:0,rating:4.7,reviews:56,tag:'',color:'Black',stock:8,img:'photo-1516035069371-29a1b244cc32',desc:'Slow down and enjoy the process of capturing real moments.',features:['Classic tactile controls','Compact carry size','Travel-ready design']},
 {id:'TEC-104',slug:'classic-wristwatch',name:'Everyday Wristwatch',cat:'tech',category:'Tech & Audio',brand:'FORMA Objects',price:119,compare:145,rating:4.8,reviews:73,tag:'LIMITED',color:'Silver',stock:10,img:'photo-1523275335684-37898b6baf30',desc:'Time, made timeless. An understated watch with a beautiful, clean profile.',features:['Minimal dial','Comfortable everyday strap','Thoughtful proportions']},
 {id:'HOM-201',slug:'ceramic-coffee-cup',name:'Handmade Ceramic Cup',cat:'home',category:'Home & Living',brand:'FORMA Living',price:28,compare:0,rating:4.9,reviews:139,tag:'BESTSELLER',color:'Oat',stock:28,img:'photo-1514228742587-6b1558fcca3d',desc:'A little daily ritual, in a cup that feels just right in your hands.',features:['Textured ceramic finish','Generous everyday size','Easy care']},
 {id:'HOM-202',slug:'studio-table-lamp',name:'Studio Table Lamp',cat:'home',category:'Home & Living',brand:'FORMA Living',price:95,compare:119,rating:4.8,reviews:68,tag:'',color:'Natural',stock:7,img:'photo-1507473885765-e6ed057f782c',desc:'A warm touch of light for the spaces where great days begin.',features:['Soft ambient glow','Sculptural silhouette','Easy-to-place profile']},
 {id:'HOM-203',slug:'botanical-planter',name:'Botanical Planter',cat:'home',category:'Home & Living',brand:'FORMA Living',price:42,compare:0,rating:4.6,reviews:34,tag:'',color:'Stone',stock:21,img:'photo-1485955900006-10f4d324d411',desc:'Bring a greener perspective into your favorite corners.',features:['Natural aesthetic','Ideal for small spaces','An easy styling accent']},
 {id:'HOM-204',slug:'slow-evenings-candle',name:'Slow Evenings Candle',cat:'home',category:'Home & Living',brand:'FORMA Living',price:35,compare:0,rating:4.9,reviews:97,tag:'NEW',color:'Amber',stock:0,img:'photo-1603006905003-be475563bc59',desc:'Make space to unwind with a gently scented candle made for quiet nights.',features:['Warm, calming fragrance','Minimal glass vessel','Gift-friendly presentation']},
 {id:'BAG-301',slug:'city-everyday-backpack',name:'City Everyday Backpack',cat:'carry',category:'Bags & Style',brand:'FORMA Carry',price:112,compare:148,rating:4.9,reviews:112,tag:'BESTSELLER',color:'Olive',stock:14,img:'photo-1553062407-98eeb64c6a62',desc:'Room for your day. Thoughtful pockets and a versatile silhouette for every move.',features:['Clever inner organization','Comfort-first straps','Everyday capacity']},
 {id:'BAG-302',slug:'canvas-weekender',name:'Canvas Weekender',cat:'carry',category:'Bags & Style',brand:'FORMA Carry',price:86,compare:0,rating:4.7,reviews:49,tag:'',color:'Sand',stock:9,img:'photo-1547949003-9792a18a2601',desc:'A beautiful, uncomplicated partner for a few days away.',features:['Flexible main compartment','Easy-grip handles','Weekend-sized interior']},
 {id:'STY-303',slug:'classic-sunglasses',name:'Classic Sunglasses',cat:'carry',category:'Bags & Style',brand:'FORMA Carry',price:59,compare:74,rating:4.8,reviews:82,tag:'',color:'Tortoise',stock:16,img:'photo-1511499767150-a48a237f0083',desc:'An easy finishing touch for bright and beautiful days.',features:['Timeless silhouette','Lightweight feel','Protective carry pouch']},
 {id:'STY-304',slug:'everyday-leather-satchel',name:'Everyday Leather Satchel',cat:'carry',category:'Bags & Style',brand:'FORMA Carry',price:139,compare:0,rating:4.9,reviews:37,tag:'NEW',color:'Cocoa',stock:6,img:'photo-1548036328-c9fa89d128fa',desc:'A minimal bag for days that call for a little more.',features:['Elegant neutral finish','Comfortable shoulder carry','Everyday organization']},
 {id:'MOV-401',slug:'essential-running-shoe',name:'Essential Running Shoe',cat:'wellness',category:'Move & Explore',brand:'FORMA Motion',price:109,compare:139,rating:4.8,reviews:154,tag:'POPULAR',color:'Coral',stock:20,img:'photo-1542291026-7eec264c27ff',desc:'Built for a little extra energy, wherever your day takes you.',features:['Lightweight support','Everyday traction','Comfortable fit']},
 {id:'MOV-402',slug:'reusable-travel-bottle',name:'Reusable Travel Bottle',cat:'wellness',category:'Move & Explore',brand:'FORMA Motion',price:32,compare:0,rating:4.9,reviews:188,tag:'BESTSELLER',color:'Ocean Blue',stock:30,img:'photo-1602143407151-7111542de6e8',desc:'A durable companion to keep hydration close at hand.',features:['Reusable design','Easy carry profile','Simple cleaning']},
 {id:'MOV-403',slug:'movement-yoga-mat',name:'Movement Yoga Mat',cat:'wellness',category:'Move & Explore',brand:'FORMA Motion',price:68,compare:0,rating:4.8,reviews:65,tag:'',color:'Sage',stock:12,img:'photo-1640622332810-039ad9c96409',desc:'A little space for movement, calm and the next small step.',features:['Supportive cushioned surface','Rolls up for storage','Designed for daily practice']},
 {id:'MOV-404',slug:'minimalist-weekend-sneaker',name:'Weekend Sneaker',cat:'wellness',category:'Move & Explore',brand:'FORMA Motion',price:98,compare:0,rating:4.7,reviews:51,tag:'',color:'White',stock:11,img:'photo-1525966222134-fcfa99b8ae77',desc:'For everyday wandering and finding the longer way home.',features:['Low-profile silhouette','Casual all-day styling','Comfort-forward construction']}
];
const articles = [
 {id:'slow-living',title:'The beauty of a slower morning',tag:'THE JOURNAL',date:'November 28, 2026',read:'5 min read',img:'photo-1495474472287-4d71bcdd2085',intro:'A little less rushing. A little more presence. Build a ritual that feels like yours.'},
 {id:'desk-reset',title:'A more considered workspace',tag:'SPACES',date:'November 12, 2026',read:'4 min read',img:'photo-1497366754035-f200968a6e72',intro:'Small changes to light, texture and organization can make every workday feel better.'},
 {id:'packing-light',title:'The art of packing light',tag:'EXPLORING',date:'October 26, 2026',read:'6 min read',img:'photo-1527631746610-bca00a040d60',intro:'A thoughtful guide to carrying what you need, and leaving room for discovery.'}
];
const KEY = 'forma_';
function read(name,fallback) {try{return JSON.parse(localStorage.getItem(KEY+name)) ?? fallback;}catch{return fallback;}}
function write(name,value){localStorage.setItem(KEY+name,JSON.stringify(value));}
function cart(){return read('cart_v1',[]);}
function wish(){return read('wishlist_v1',[]);}
function orders(){return read('orders_v1',[]);}
function user(){return read('session_v1',null);}
function getProduct(id){return products.find(p=>p.id===id||p.slug===id);}
function getCat(id){return categories.find(c=>c.id===id);}
function getOrder(id){return orders().find(o=>o.id===id);}
function cartEntries(){return cart().map(e=>({p:getProduct(e.id),qty:e.qty})).filter(e=>e.p);}
function cartCount(){return cart().reduce((n,e)=>n+e.qty,0);}
function subtotal(){return cartEntries().reduce((sum,{p,qty})=>sum+p.price*qty,0);}
function discountAmount(code,sum){const c=(code||'').toUpperCase();return c==='WELCOME10'?Math.round(Math.min(sum*0.10,40)*100)/100:c==='SAVE20'&&sum>=150?Math.round(sum*0.20*100)/100:0;}
function cartCoupon(){return read('coupon_v1','');}
function totals(entries=cartEntries(),coupon=cartCoupon()){
 const sub=+(entries.reduce((s,{p,qty})=>s+p.price*qty,0).toFixed(2));
 const discount=discountAmount(coupon,sub);const value=+(sub-discount).toFixed(2);
 const shipping=value===0?0:read('shipping_v1','standard')==='express'?16:value>=120?0:8;const tax=+(value*0.08).toFixed(2);
 return {sub,discount,value,shipping,tax,total:+(value+shipping+tax).toFixed(2),coupon};
}
function addCart(id,qty=1){const p=getProduct(id);if(!p||p.stock<1)return;
 const c=cart(),existing=c.find(x=>x.id===id);const max=p.stock;
 const added=existing?Math.min(qty,max-existing.qty):Math.min(qty,max);
 if(added<1){toast('Maximum available quantity already in your bag.');return;}
 if(existing)existing.qty+=added;else c.push({id,qty:added});write('cart_v1',c);updateCount();toast(`${p.name} added to your bag`);
}
function removeCart(id,qty){const p=getProduct(id);if(!p)return;const c=cart(),e=c.find(x=>x.id===id);if(!e)return;
 const n=Math.min(qty||e.qty,e.qty);e.qty-=n;if(e.qty<=0)c.splice(c.indexOf(e),1);
 write('cart_v1',c);updateCount();toast('Bag updated');
}
function toggleWish(id){const p=getProduct(id);if(!p)return;const w=wish(),ix=w.indexOf(id);
 if(ix>=0)w.splice(ix,1);else w.push(id);
 write('wishlist_v1',w);toast(ix>=0?'Removed from saved items':'Saved for later');
}
function go(url){location.href=url;}
function productUrl(p){return `product.html?id=${encodeURIComponent(p.id)}`;}
function collectionUrl(c){return `category.html?id=${encodeURIComponent(c.id)}`;}
function picture(id,cls='',alt='',w=920,h=1050){return `<img class="${cls}" src="${photo(id,w,h)}" alt="${safe(alt)}" loading="lazy" onerror="this.onerror=null;this.src='assets/image-fallback.svg';this.alt='FORMA product image temporarily unavailable'">`;}
function svg(name,size=20){const paths={
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>',
 bag:'<path d="M4 8h16l-1 13H5L4 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
 arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 left:'<path d="M19 12H5m6-6-6 6 6 6"/>',
 right:'<path d="m9 18 6-6-6-6"/>',
 close:'<path d="M18 6 6 18M6 6l12 12"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 minus:'<path d="M5 12h14"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 truck:'<path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
 shield:'<path d="m12 2 9 4v6c0 5-4 9-9 10-5-1-9-5-9-10V6l9-4Z"/><path d="m9 12 2 2 4-4"/>',
 return:'<path d="M3 10a9 9 0 1 1 2 7"/><path d="M3 3v7h7"/>',
 star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-4.9 6.9-1Z"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m5 4v7m4-7v7"/>',
 filter:'<path d="M4 7h16M7 12h10M10 17h4"/>',
 play:'<path d="m8 5 12 7-12 7z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6m0-10h.01"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>'
 };return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.arrow}</svg>`;}
function productCard(p,index=0,listId='all_products',listName='All products'){
 const percent=p.compare?Math.round(100*(1-p.price/p.compare)):0;
 const selected=wish().includes(p.id);
 return `<article class="product-card" data-product="${p.id}">
   <div class="product-photo-wrap">
    <a href="${productUrl(p)}" class="product-image-link" aria-label="View ${safe(p.name)}">${picture(p.img,'product-photo',p.name,680,760)}</a>
    ${p.tag?`<span class="product-badge">${safe(p.tag)}</span>`:percent?`<span class="product-badge">${percent}% OFF</span>`:''}
    <button type="button" class="wishlist-btn ${selected?'is-saved':''}" aria-label="${selected?'Remove from':'Add to'} wishlist" data-action="wishlist" data-id="${p.id}">${svg('heart',18)}</button>
    ${p.stock>0?`<button class="quick-add" data-action="quick-add" data-id="${p.id}" type="button">${svg('plus',15)} Quick add</button>`:`<span class="sold-out-label">Sold out</span>`}
   </div>
   <div class="product-meta"><span>${safe(p.brand)}</span><span class="rating">★ ${p.rating.toFixed(1)}</span></div>
   <a class="product-title" href="${productUrl(p)}" data-select="${p.id}" data-list="${safe(listId)}" data-listname="${safe(listName)}" data-index="${index+1}">${safe(p.name)}</a>
   <div class="price-line"><strong>${price(p.price)}</strong>${p.compare?`<del>${price(p.compare)}</del>`:''}<span class="color-dot">${safe(p.color)}</span></div>
 </article>`;
}
function productGrid(items,listId='all_products',listName='All products'){
 return `<div class="product-grid">${items.map((p,i)=>productCard(p,i,listId,listName)).join('')}</div>`;
}
function sectionTitle(kicker,title,desc='',link='',linkText='Explore collection'){
 return `<div class="section-heading"><div><div class="eyebrow">${safe(kicker)}</div><h2>${safe(title)}</h2>${desc?`<p>${safe(desc)}</p>`:''}</div>${link?`<a class="text-link" href="${link}">${safe(linkText)} ${svg('arrow',18)}</a>`:''}</div>`;
}
function header(){const u=user();return `<div class="announcement">A curated world of everyday essentials <span class="announcement-dot">✦</span> Complimentary shipping over $120 <span class="announcement-right">TRAINING DEMO STORE</span></div>
<header class="site-header"><div class="header-inner page-container">
  <a class="brand" href="index.html" aria-label="FORMA home"><span class="brand-emblem">F<span>.</span></span><span class="brand-type">FORMA<small>EVERYDAY ESSENTIALS</small></span></a>
  <nav class="nav-links" aria-label="Main navigation"><a href="shop.html">Shop all</a><a href="categories.html">Collections</a><a href="category.html?id=tech">Tech & Audio</a><a href="category.html?id=home">Home & Living</a><a href="category.html?id=carry">Bags & Style</a><a href="blog.html">The Journal</a></nav>
  <div class="header-actions"><button class="icon-button mobile-menu-button" type="button" data-action="mobile-menu" aria-label="Open menu">${svg('menu',23)}</button>
   <form class="header-search" role="search" action="search.html" method="get"><input name="q" aria-label="Search products" type="search" placeholder="Search essentials..." required><button type="submit" aria-label="Submit search">${svg('search',20)}</button></form>
   <a class="icon-button account-link" href="${u?'account.html':'login.html'}" title="${u?'My account':'Sign in'}" aria-label="Account">${svg('user',22)}</a>
   <a class="icon-button heart-link" href="wishlist.html" title="Saved products" aria-label="Wishlist">${svg('heart',22)}</a>
   <a class="icon-button bag-link" href="cart.html" title="Shopping bag" aria-label="Shopping bag">${svg('bag',23)}<span id="cart-count" class="bag-count">${cartCount()}</span></a>
  </div></div>
  <nav id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation"><a href="shop.html">Shop all</a><a href="categories.html">Collections</a><a href="category.html?id=tech">Tech & Audio</a><a href="category.html?id=home">Home & Living</a><a href="category.html?id=carry">Bags & Style</a><a href="category.html?id=wellness">Move & Explore</a><a href="blog.html">The Journal</a><a href="search.html">Search</a></nav>
 </header>`;}
function footer(){return `<footer class="site-footer"><div class="page-container">
 <div class="footer-top"><div class="footer-brand"><a class="brand footer-logo" href="index.html"><span class="brand-emblem">F<span>.</span></span><span class="brand-type">FORMA<small>EVERYDAY ESSENTIALS</small></span></a><p>Objects, moments and experiences for a more considered everyday.</p><span class="footer-training">A fictional ecommerce storefront for technical measurement training. No real orders, charges or email deliveries.</span></div>
 <div class="footer-col"><h4>Discover</h4><a href="shop.html">Shop everything</a><a href="categories.html">Collections</a><a href="wishlist.html">Your wishlist</a><a href="blog.html">The Journal</a></div>
 <div class="footer-col"><h4>We're here</h4><a href="contact.html">Get in touch</a><a href="shipping-returns.html">Shipping & returns</a><a href="about.html">Our story</a><a href="privacy.html">Privacy & consent</a></div>
 <div class="footer-newsletter"><h4>The good things, in your inbox.</h4><p>Fresh perspectives, thoughtful finds, and a little inspiration.</p><form id="newsletter-form" class="newsletter-form"><label for="newsletter-email" class="sr-only">Email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required><button type="submit" aria-label="Subscribe">${svg('arrow',21)}</button></form><span>Demo only. Submissions are not delivered.</span></div></div>
 <div class="footer-bottom"><span>© 2026 FORMA · Educational demonstration</span><div><a href="privacy.html">Privacy</a><button type="button" class="footer-plain-button" data-action="reset-store">Reset demo</button></div></div>
 </div></footer>`;}
function breadcrumb(parts){return `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="index.html">Home</a>${parts.map((p,i)=>`<span>/</span>${p.url?`<a href="${p.url}">${safe(p.name)}</a>`:`<strong>${safe(p.name)}</strong>`}`).join('')}</nav>`;}
function cardLink(c){return `<a class="collection-card" href="${collectionUrl(c)}"><div class="collection-image">${picture(c.photo,'',c.name,720,830)}</div><div class="collection-overlay"><span>${safe(c.short)}</span><h3>${safe(c.name)}</h3><span class="collection-action">Discover collection ${svg('arrow',18)}</span></div></a>`;}
function trustStrip(){return `<div class="trust-strip"><div>${svg('truck',26)}<span><strong>Complimentary shipping</strong><small>On orders over $120</small></span></div><div>${svg('return',26)}<span><strong>Easy returns</strong><small>30-day simulated policy</small></span></div><div>${svg('shield',26)}<span><strong>Made for peace of mind</strong><small>Demo transactions only</small></span></div></div>`;}
function smallSubscribe(){return `<div class="editorial-banner"><div class="editorial-copy"><div class="eyebrow">THE FORMA EDIT</div><h2>Good things take shape in the details.</h2><p>Meet the stories behind a more considered everyday.</p><a href="blog.html" class="button button-dark">Read the journal ${svg('arrow',18)}</a></div>${picture(IMG.story,'editorial-image','Calm design studio with warm interior',850,700)}</div>`;}
function renderHome(){const featured=[products[0],products[8],products[4],products[12]];const picks=[products[1],products[5],products[9],products[13]];
 byId('content').innerHTML=`<section class="hero page-container"><div class="hero-copy"><div class="eyebrow"><span class="eyebrow-line"></span>THE CONSIDERED EDIT · WINTER 2026</div><h1>Every day,<br><em>beautifully</em> considered.</h1><p>Quietly remarkable essentials, chosen to bring a little more beauty to the moments that matter.</p><a class="button button-primary" href="shop.html">Explore the collection ${svg('arrow',19)}</a><div class="hero-number"><b>01</b><span>/</span>04 <small>MADE FOR THE EVERYDAY</small></div></div>
 <div class="hero-media">${picture(IMG.hero,'hero-photo','Light-filled modern interior',1250,1180)}<div class="hero-floating"><span>FORM & FUNCTION</span><b>Objects for<br>better living.</b><span class="floating-arrow">${svg('arrow',26)}</span></div></div></section>
 <div class="page-container">${trustStrip()}</div>
 <section class="section page-container">${sectionTitle('01 / DISCOVER','Made for how you live','Considered collections to fit the shape of your days.')}<div class="collection-grid">${categories.map(cardLink).join('')}</div></section>
 <section class="section section-tint"><div class="page-container">${sectionTitle('02 / CURATED FOR YOU','The most-loved edit','The pieces everyone keeps coming back to.','shop.html','Shop all products')}${productGrid(featured,'home_featured','Homepage featured')}</div></section>
 <section class="section page-container">${smallSubscribe()}</section>
 <section class="section page-container">${sectionTitle('03 / JUST ARRIVED','New perspectives','Fresh finds to make your everyday more yours.','shop.html?sort=new','See what is new')}${productGrid(picks,'home_new','Homepage new arrivals')}</section>
 <section class="section section-journal page-container">${sectionTitle('04 / NOTES & STORIES','The FORMA journal','Small ideas for a life lived with intention.','blog.html','Read all stories')}<div class="articles-grid">${articles.slice(0,2).map(articleCard).join('')}</div></section>
 `;
}
function renderCategories(){byId('content').innerHTML=`<div class="page-container inner-page">${breadcrumb([{name:'Collections'}])}<div class="page-intro center-intro"><div class="eyebrow">DISCOVER FORMA</div><h1>Considered collections.</h1><p>A little something for every space, journey and ritual.</p></div><div class="collection-grid collection-grid-large">${categories.map(cardLink).join('')}</div></div>`;}
function listHeader(title,desc,eyebrow='DISCOVER THE COLLECTION'){return `<div class="listing-header"><div class="eyebrow">${safe(eyebrow)}</div><h1>${safe(title)}</h1><p>${safe(desc)}</p></div>`;}
function listPage(title,desc,entries,scope){const sort=params.get('sort')||'featured';const selectedCat=scope==='shop'?(params.get('category')||'all'):scope;
 let items=[...entries];const maxRaw=params.get('max');const max=maxRaw?Number(maxRaw):null;if(max&&Number.isFinite(max))items=items.filter(p=>p.price<=max);
 const availability=params.get('available')==='1';if(availability)items=items.filter(p=>p.stock>0);
 if(sort==='price_asc')items.sort((a,b)=>a.price-b.price);if(sort==='price_desc')items.sort((a,b)=>b.price-a.price);if(sort==='rating')items.sort((a,b)=>b.rating-a.rating);if(sort==='new')items.sort((a,b)=>(b.tag==='NEW')-(a.tag==='NEW'));
 const listId=scope==='shop'?'all_products':`category_${scope}`;const listName=title;
 const path=page==='category'?'category.html':'shop.html';
 byId('content').innerHTML=`<div class="page-container inner-page">${breadcrumb([{name:'Collections',url:'categories.html'},{name:title}])}<div class="list-header-layout">${listHeader(title,desc)}<div class="collection-deco">${svg('star',32)}</div></div><div class="catalog-layout">
 <aside class="filter-panel"><form id="filters" action="${path}" method="get">${scope==='shop'?`<fieldset><legend>Category</legend><label><input type="radio" name="category" value="all" ${selectedCat==='all'?'checked':''}> All collections</label>${categories.map(c=>`<label><input type="radio" name="category" value="${c.id}" ${selectedCat===c.id?'checked':''}> ${safe(c.name)}</label>`).join('')}</fieldset>`:`<input type="hidden" name="id" value="${safe(scope)}">`}
 <fieldset><legend>Price range</legend><label><input type="radio" name="max" value="" ${!max?'checked':''}> All prices</label><label><input type="radio" name="max" value="75" ${max===75?'checked':''}> Under $75</label><label><input type="radio" name="max" value="120" ${max===120?'checked':''}> Under $120</label></fieldset>
 <fieldset><legend>Availability</legend><label><input type="checkbox" name="available" value="1" ${availability?'checked':''}> In stock only</label></fieldset>
 <button class="button button-outline filter-apply" type="submit">Apply filters ${svg('arrow',16)}</button><a href="${path}${scope==='shop'?'':`?id=${scope}`}" class="clear-filters">Clear all filters</a></form></aside>
 <section class="catalog-main"><div class="catalog-tools"><span>${items.length} products</span><label for="catalog-sort">Sort by <select id="catalog-sort"><option value="featured" ${sort==='featured'?'selected':''}>Featured</option><option value="new" ${sort==='new'?'selected':''}>New arrivals</option><option value="rating" ${sort==='rating'?'selected':''}>Top rated</option><option value="price_asc" ${sort==='price_asc'?'selected':''}>Price: low to high</option><option value="price_desc" ${sort==='price_desc'?'selected':''}>Price: high to low</option></select></label></div>${items.length?productGrid(items,listId,listName):emptyState('Nothing found in this edit','Try adjusting your filters.','shop.html','See all products')}</section>
 </div></div>`;
 $('#catalog-sort')?.addEventListener('change',e=>{const q=new URLSearchParams(location.search);q.set('sort',e.target.value);go(`${path}?${q.toString()}`);});
}
function renderShop(){const c=params.get('category');const cat=getCat(c);const entries=cat?products.filter(p=>p.cat===c):products;listPage(cat?cat.name:'All essentials',cat?cat.description:'Thoughtful pieces for the way you live, move and make your space.',entries,'shop');}
function renderCategory(){const c=getCat(params.get('id')||'tech');if(!c){renderNotFound();return;}listPage(c.name,c.description,products.filter(p=>p.cat===c.id),c.id);}
function emptyState(title,desc,url='shop.html',cta='Explore the store'){return `<div class="empty-state"><div class="empty-icon">${svg('bag',38)}</div><h2>${safe(title)}</h2><p>${safe(desc)}</p><a href="${url}" class="button button-primary">${safe(cta)} ${svg('arrow',17)}</a></div>`;}
function articleCard(a){return `<a class="article-card" href="article.html?id=${encodeURIComponent(a.id)}"><div class="article-thumb">${picture(a.img,'',a.title,900,600)}</div><span class="eyebrow">${safe(a.tag)} · ${safe(a.read)}</span><h3>${safe(a.title)}</h3><p>${safe(a.intro)}</p><span class="text-link">Read story ${svg('arrow',17)}</span></a>`;}
function updateCount(){const el=byId('cart-count');if(el)el.textContent=cartCount();}
let toastTimer;
function toast(text){let el=byId('toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';document.body.appendChild(el);}el.innerHTML=`${svg('check',19)} <span>${safe(text)}</span>`;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2800);}
function renderProduct(){const p=getProduct(params.get('id'));if(!p){renderNotFound();return;}
 const related=products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 byId('content').innerHTML=`<div class="page-container inner-page pdp-page">${breadcrumb([{name:'Collections',url:'categories.html'},{name:p.category,url:collectionUrl(getCat(p.cat))},{name:p.name}])}
 <div class="product-detail"><div class="product-gallery"><div class="main-product-image">${picture(p.img,'',p.name,1200,1260)}${p.tag?`<span class="product-badge">${safe(p.tag)}</span>`:''}</div><div class="gallery-mini"><span>${picture(p.img,'',p.name,280,260)}</span><span class="gallery-context">${picture(getCat(p.cat).photo,'',p.category,280,260)}</span><span class="gallery-detail">F.<small>CONSIDERED<br>EVERYDAY</small></span></div></div>
 <div class="product-summary"><div class="eyebrow">${safe(p.brand)} / ${safe(p.category)}</div><h1>${safe(p.name)}</h1><div class="pdp-review"><span class="star-stars">★★★★★</span><b>${p.rating.toFixed(1)}</b> <a href="#product-details">${p.reviews} reviews</a></div>
 <div class="pdp-price">${price(p.price)} ${p.compare?`<del>${price(p.compare)}</del><span class="savings-tag">Save ${Math.round((1-p.price/p.compare)*100)}%</span>`:''}</div><p class="pdp-desc">${safe(p.desc)}</p><div class="hairline"></div>
 <div class="option-line"><strong>Color</strong><span>${safe(p.color)}</span></div><div class="color-option"><span class="color-circle" title="${safe(p.color)}"></span><span>${safe(p.color)}</span></div>
 <div class="option-line"><strong>Quantity</strong><span class="stock-label ${p.stock===0?'out-stock':''}">${p.stock>0?`● In stock · ${p.stock} available`:'● Out of stock'}</span></div>
 <div class="add-to-bag-row"><div class="qty-control"><button type="button" data-action="qty-minus" aria-label="Decrease quantity">${svg('minus',17)}</button><span id="pdp-qty">1</span><button type="button" data-action="qty-plus" aria-label="Increase quantity">${svg('plus',17)}</button></div><button class="button button-primary grow" type="button" data-action="pdp-add" data-id="${p.id}" ${p.stock===0?'disabled':''}>${p.stock===0?'Sold out':'Add to bag'} ${svg('bag',18)}</button><button class="button button-heart" type="button" aria-label="Save item" data-action="wishlist" data-id="${p.id}">${svg('heart',21)}</button></div>
 <button class="buy-now" type="button" data-action="buy-now" data-id="${p.id}" ${p.stock===0?'disabled':''}>Buy it now ${svg('arrow',19)}</button>
 <div class="pdp-benefits"><div>${svg('truck',21)} <span>Free shipping on orders over $120</span></div><div>${svg('return',21)} <span>30-day simulated returns</span></div><div>${svg('shield',21)} <span>Secure training checkout — no real payments</span></div></div>
 <div class="product-accordion" id="product-details"><details open><summary>Details & features <span>+</span></summary><ul>${p.features.map(f=>`<li>${safe(f)}</li>`).join('')}</ul></details><details><summary>Shipping & returns <span>+</span></summary><p>Orders are simulated. Standard shipping is $8 or free over $120; express shipping is $16. Visit <a href="shipping-returns.html">shipping & returns</a> for the training policy.</p></details></div></div></div>
 <section class="section related-products">${sectionTitle('YOU MIGHT ALSO LOVE','A few more good things','More considered essentials from this collection.')} ${productGrid(related,`related_${p.id}`,'Related products')}</section></div>`;
}
function summaryCard(t,button=true){return `<aside class="summary-card"><h2>Order summary</h2><div class="summary-line"><span>Subtotal</span><b>${price(t.sub)}</b></div>${t.discount?`<div class="summary-line discount-line"><span>Discount ${safe(t.coupon)}</span><b>−${price(t.discount)}</b></div>`:''}<div class="summary-line"><span>Shipping</span><b>${t.shipping===0?'Complimentary':price(t.shipping)}</b></div><div class="summary-line"><span>Tax (demo 8%)</span><b>${price(t.tax)}</b></div><div class="summary-total"><span>Total</span><strong>${price(t.total)}</strong></div><small>All prices in USD. Purchases and charges are simulated.</small>${button?`<a href="checkout.html" class="button button-primary full-button">Begin checkout ${svg('arrow',18)}</a>`:''}</aside>`;}
function cartRow(p,qty,readonly=false){return `<div class="cart-row">${picture(p.img,'cart-thumb',p.name,220,220)}<div class="cart-row-info"><a href="${productUrl(p)}" class="cart-row-name">${safe(p.name)}</a><span>${safe(p.color)} · ${safe(p.brand)}</span><strong>${price(p.price)}</strong>${readonly?`<span>Quantity: ${qty}</span>`:`<div class="cart-row-buttons"><div class="qty-control small-qty"><button type="button" data-action="cart-minus" data-id="${p.id}" aria-label="Decrease ${safe(p.name)} quantity">${svg('minus',15)}</button><span>${qty}</span><button type="button" data-action="cart-plus" data-id="${p.id}" aria-label="Increase ${safe(p.name)} quantity">${svg('plus',15)}</button></div><button type="button" class="text-button" data-action="cart-remove" data-id="${p.id}">Remove</button></div>`}</div><strong class="cart-line-price">${price(p.price*qty)}</strong></div>`;}
function renderCart(){const entries=cartEntries();byId('content').innerHTML=`<div class="page-container inner-page">${breadcrumb([{name:'Shopping bag'}])}<div class="page-intro compact"><div class="eyebrow">YOUR SELECTION</div><h1>Your shopping bag <span class="heading-count">(${cartCount()})</span></h1></div>${entries.length?`<div class="cart-layout"><div class="cart-items"><div class="cart-head"><span>Product</span><span>Total</span></div>${entries.map(e=>cartRow(e.p,e.qty)).join('')}<div class="coupon-box"><h3>Have a promotion code?</h3><form id="coupon-form" class="coupon-form"><label for="coupon" class="sr-only">Promotion code</label><input id="coupon" type="text" maxlength="30" placeholder="e.g. WELCOME10" value="${safe(cartCoupon())}"><button class="button button-outline" type="submit">Apply code</button></form><span>Try WELCOME10 (10% off, up to $40) or SAVE20 (20% off orders $150+).</span></div><a href="shop.html" class="text-link continue-link">${svg('left',17)} Continue shopping</a></div>${summaryCard(totals())}</div>`:emptyState('Your bag is waiting','Your next favorite thing might be just around the corner.')}</div>`;
 $('#coupon-form')?.addEventListener('submit',e=>{e.preventDefault();const code=($('#coupon').value||'').trim().toUpperCase(),amount=discountAmount(code,subtotal());if(code&&(!['WELCOME10','SAVE20'].includes(code)||amount<=0)){toast('This offer is not available for your bag');return;}write('coupon_v1',code);toast(code?'Promotion applied':'Promotion removed');renderCart();});
}
function steps(active){const arr=[['checkout','Checkout'],['shipping','Shipping'],['payment','Payment'],['review','Review']];return `<div class="checkout-steps">${arr.map((x,i)=>`<div class="step ${x[0]===active?'active':''}"><span>${i+1}</span><b>${x[1]}</b></div>${i<arr.length-1?'<div class="step-line"></div>':''}`).join('')}</div>`;}
function checkoutLayout(heading,subtitle,step,inside){return `<div class="page-container inner-page checkout-container">${breadcrumb([{name:'Shopping bag',url:'cart.html'},{name:heading}])}${steps(step)}<div class="page-intro compact"><div class="eyebrow">${safe(subtitle)}</div><h1>${safe(heading)}</h1></div><div class="checkout-layout"><div class="checkout-main">${inside}</div>${summaryCard(totals(),false)}</div></div>`;}
function checkoutGuard(){if(cartCount()>0)return true;byId('content').innerHTML=`<div class="page-container inner-page">${emptyState('Your bag is empty','Add an item to begin the demo checkout.')}</div>`;return false;}
function checkoutItems(){return `<div class="checkout-items"><h3>Items in your order</h3>${cartEntries().map(e=>cartRow(e.p,e.qty,true)).join('')}</div>`;}
function renderCheckout(){if(!checkoutGuard())return;
 byId('content').innerHTML=checkoutLayout('Start your checkout','STEP 01 / REVIEW YOUR SELECTION','checkout',`<div class="info-box">${svg('info',20)} <span>This is a training store. There are no actual purchases, charges, inventory reservations or deliveries.</span></div>${checkoutItems()}<div class="checkout-options"><h3>Continue as a guest or use your demo account</h3><p>You can complete this checkout without signing in.</p><div class="checkout-account-state">${user()?`Signed in as <b>${safe(user().name)}</b>`:`<a href="login.html?return=checkout.html" class="text-link">Already have an account? Sign in ${svg('arrow',17)}</a>`}</div></div><a class="button button-primary full-button" href="shipping.html">Continue to shipping ${svg('arrow',19)}</a>`);
}
function renderShipping(){if(!checkoutGuard())return;const current=read('shipping_v1','standard');
 byId('content').innerHTML=checkoutLayout('Shipping details','STEP 02 / SHIPPING','shipping',`<div class="info-box">${svg('info',19)} <span>Use fictional information only. Name and address fields are validated in-browser but are not saved or sent to tracking platforms.</span></div>
 <form id="shipping-form" class="form-grid"><div class="form-row"><label>First name<input name="first" placeholder="Demo" autocomplete="off" required maxlength="50"></label><label>Last name<input name="last" placeholder="Shopper" autocomplete="off" required maxlength="50"></label></div><label>Street address<input name="street" placeholder="123 Example Street" autocomplete="off" required maxlength="100"></label><label>Apartment (optional)<input name="apartment" placeholder="Suite / building" autocomplete="off" maxlength="80"></label><div class="form-row"><label>City<input name="city" placeholder="Sample City" autocomplete="off" required maxlength="60"></label><label>Postal code<input name="postal" placeholder="12345" autocomplete="off" required maxlength="20"></label></div><label>Country / region<select name="country" required><option value="US">United States (demo)</option><option value="EG">Egypt (demo)</option><option value="SA">Saudi Arabia (demo)</option><option value="GB">United Kingdom (demo)</option></select></label>
 <div class="shipping-options"><h3>Shipping method</h3><label class="shipping-choice"><input type="radio" name="method" value="standard" ${current==='standard'?'checked':''}><span><b>Standard delivery</b><small>Simulated delivery · 4–6 business days</small></span><strong>${totals(cartEntries(),cartCoupon()).value>=120?'FREE':'$8.00'}</strong></label><label class="shipping-choice"><input type="radio" name="method" value="express" ${current==='express'?'checked':''}><span><b>Express delivery</b><small>Simulated delivery · 1–2 business days</small></span><strong>$16.00</strong></label></div>
 <button class="button button-primary full-button" type="submit">Continue to payment ${svg('arrow',19)}</button></form>`);
 $('#shipping-form').addEventListener('submit',e=>{e.preventDefault();const form=e.target;if(!form.reportValidity())return;const method=new FormData(form).get('method')||'standard';write('shipping_v1',method);go('payment.html');});
}
function renderPayment(){if(!checkoutGuard())return;if(!read('shipping_v1',null)){go('shipping.html');return;}
 byId('content').innerHTML=checkoutLayout('Payment method','STEP 03 / PAYMENT','payment',`<div class="info-box">${svg('shield',20)} <span>Training environment: no real card data is requested. Choose a pretend payment method to continue.</span></div>
 <form id="payment-form"><div class="shipping-options"><h3>How would you like to pay?</h3><label class="shipping-choice"><input type="radio" name="method" value="Demo Card" checked><span><b>Demo credit/debit card</b><small>Test-only card ending •••• 4242 — no card number entry</small></span><strong>DEMO</strong></label><label class="shipping-choice"><input type="radio" name="method" value="Demo Wallet"><span><b>Demo digital wallet</b><small>Simulates a one-click wallet payment</small></span><strong>DEMO</strong></label><label class="shipping-choice"><input type="radio" name="method" value="Cash On Delivery"><span><b>Cash on delivery (simulated)</b><small>No money changes hands</small></span><strong>DEMO</strong></label></div>
 <button class="button button-primary full-button" type="submit">Review your order ${svg('arrow',19)}</button></form>`);
 $('#payment-form').addEventListener('submit',e=>{e.preventDefault();const method=new FormData(e.target).get('method');write('payment_v1',method);go('review.html');});
}
function renderReview(){if(!checkoutGuard())return;if(!read('shipping_v1',null)){go('shipping.html');return;}if(!read('payment_v1',null)){go('payment.html');return;}
 const method=read('shipping_v1','standard'),payment=read('payment_v1','Demo Card');
 byId('content').innerHTML=checkoutLayout('Review & place order','STEP 04 / ALMOST THERE','review',`<div class="review-box"><h3>Shipping</h3><span>Fictional address validated in your browser</span><b>${method==='express'?'Express':'Standard'} demo delivery</b><a href="shipping.html">Edit shipping</a></div><div class="review-box"><h3>Payment</h3><span>No actual charge will occur</span><b>${safe(payment)}</b><a href="payment.html">Edit payment</a></div>${checkoutItems()}
 <label class="review-agreement"><input type="checkbox" id="review-agree"> I understand this is a simulation and no real payment or delivery will occur.</label>
 <button class="button button-primary full-button" type="button" data-action="place-order" id="place-order">Place simulated order ${svg('arrow',19)}</button>`);
}
function createOrder(){if(!byId('review-agree')?.checked){toast('Confirm the demo order acknowledgment to continue');return;}
 if(cartCount()===0){toast('Your bag is empty');return;}
 const entries=cartEntries(),t=totals(entries),id='F26-'+Date.now().toString(36).toUpperCase()+'-'+Math.floor(Math.random()*900+100);
 const o={id,date:new Date().toISOString(),status:'Confirmed',payment:read('payment_v1','Demo Card'),shippingMethod:read('shipping_v1','standard'),items:entries.map(({p,qty})=>({id:p.id,qty,price:p.price})),totals:t};
 const all=orders();all.unshift(o);write('orders_v1',all);write('cart_v1',[]);write('coupon_v1','');write('shipping_v1','standard');write('payment_v1',null);
 sessionStorage.setItem(KEY+'confirmation_id',id);go(`confirmation.html?id=${encodeURIComponent(id)}`);
}
function storedOrderEntries(o){return o.items.map(e=>({p:getProduct(e.id)||{id:e.id,name:e.id,price:e.price,color:'',brand:'FORMA',img:IMG.lifestyle},qty:e.qty}));}
function renderConfirmation(){const id=params.get('id')||sessionStorage.getItem(KEY+'confirmation_id');const o=id?getOrder(id):null;
 if(!o){byId('content').innerHTML=`<div class="page-container inner-page">${emptyState('No completed order to display','Complete the training checkout to see your confirmation.')}</div>`;return;}
 byId('content').innerHTML=`<div class="page-container inner-page"><div class="confirmation"><div class="confirm-check">${svg('check',34)}</div><div class="eyebrow">SIMULATED PURCHASE COMPLETE</div><h1>Thank you. It's a good day.</h1><p>Your demo order has been placed successfully. Nothing was charged and no shipment will be sent.</p><div class="confirm-order-info"><div><span>Order number</span><b>${safe(o.id)}</b></div><div><span>Date</span><b>${new Date(o.date).toLocaleDateString('en-US',{dateStyle:'medium'})}</b></div><div><span>Order total</span><b>${price(o.totals.total)}</b></div><div><span>Payment method</span><b>${safe(o.payment)}</b></div></div><div class="confirm-buttons"><a href="shop.html" class="button button-primary">Keep exploring ${svg('arrow',18)}</a><a href="orders.html" class="button button-outline">View demo orders</a></div></div>
 <div class="confirmation-items"><h2>Order items</h2>${storedOrderEntries(o).map(e=>cartRow(e.p,e.qty,true)).join('')}</div></div>`;

}
async function hashPassword(email,password){const text=new TextEncoder().encode('forma-training-not-production|'+email.toLowerCase()+'|'+password);
 if(window.crypto?.subtle){const digest=await crypto.subtle.digest('SHA-256',text);return Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join('');}
 return [...text].reduce((x,n)=>((x*31+n)>>>0),0).toString(16);
}
function authPanel(kind){const signup=kind==='signup',ret=params.get('return')||'account.html';
 byId('content').innerHTML=`<div class="auth-page"><div class="auth-image">${picture(IMG.lifestyle,'','Well-designed modern living space',1050,1200)}<div class="auth-photo-copy"><span>FORM & FUNCTION</span><h2>Good things<br>start here.</h2></div></div><div class="auth-form-panel"><a href="index.html" class="auth-back">${svg('left',18)} Back to shop</a><div class="eyebrow">YOUR FORMA WORLD</div><h1>${signup?'Create your account':'Welcome back.'}</h1><p>${signup?'A demo account to save your favorite things and explore the store.':'Sign in to your training account. You can also explore as a guest.'}</p>
 <div class="info-box auth-notice">${svg('info',19)} <span>Browser-only demo account. Do not enter a real password or personal information.</span></div>
 <form id="auth-form" class="form-grid">${signup?`<label>Display name<input name="name" placeholder="Demo Learner" maxlength="40" required></label>`:''}<label>Email<input name="email" type="email" placeholder="learner@example.test" maxlength="120" autocomplete="off" required></label><label>Password<input name="password" type="password" placeholder="Use a demo-only password" minlength="6" maxlength="80" autocomplete="off" required></label><div id="auth-error" class="form-error" role="alert"></div><button class="button button-primary full-button" type="submit">${signup?'Create demo account':'Sign in'} ${svg('arrow',18)}</button></form>
 <button class="button button-outline full-button demo-login" data-action="demo-login" type="button">Continue as Demo Learner</button>
 <p class="auth-switch">${signup?'Already have an account?':'New here?'} <a href="${signup?'login.html':'signup.html'}${params.has('return')?'?return='+encodeURIComponent(ret):''}">${signup?'Sign in':'Create a demo account'}</a></p></div></div>`;
 $('#auth-form').addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(e.target);const email=String(fd.get('email')).trim().toLowerCase(),pwd=String(fd.get('password')),name=String(fd.get('name')||'Demo Learner').trim();const people=read('users_v1',[]);const found=people.find(u=>u.email===email);const hash=await hashPassword(email,pwd);
 if(signup){if(found){$('#auth-error').textContent='An account with this demo email already exists.';return;}people.push({email,hash,name});write('users_v1',people);write('session_v1',{email,name});toast('Demo account created');go(ret);}else{if(!found||found.hash!==hash){$('#auth-error').textContent='Demo account not found or password is incorrect. Try Demo Learner.';return;}write('session_v1',{email,name:found.name});toast('Signed in');go(ret);}
 });
}
function renderAccount(){const u=user();if(!u){go('login.html?return=account.html');return;}
 byId('content').innerHTML=`<div class="page-container inner-page">${breadcrumb([{name:'My account'}])}<div class="page-intro compact"><div class="eyebrow">MY FORMA</div><h1>Hello, ${safe(u.name)}.</h1><p>A place for your favorite finds and demo order history.</p></div><div class="account-grid"><a href="orders.html" class="account-tile">${svg('bag',32)}<h3>My orders</h3><p>View your simulated orders and practice returns.</p>${svg('arrow',22)}</a><a href="wishlist.html" class="account-tile">${svg('heart',32)}<h3>Saved items</h3><p>Pick up where your browsing left off.</p>${svg('arrow',22)}</a><a href="privacy.html" class="account-tile">${svg('shield',32)}<h3>Privacy settings</h3><p>Learn how this demo stores information locally.</p>${svg('arrow',22)}</a></div><div class="account-signout"><span>Signed in to a local demo account.</span><button class="button button-outline" data-action="logout" type="button">Sign out</button></div></div>`;
}
function renderOrders(){const all=orders();
 byId('content').innerHTML=`<div class="page-container inner-page">${breadcrumb([{name:'My account',url:'account.html'},{name:'Orders'}])}<div class="page-intro compact"><div class="eyebrow">ORDER HISTORY</div><h1>Your demo orders</h1><p>Review a completed order or simulate a full refund.</p></div>
 ${all.length?`<div class="orders-list">${all.map(o=>`<article class="order-card"><div class="order-head"><div><span class="eyebrow">${safe(o.id)}</span><h3>${new Date(o.date).toLocaleDateString('en-US',{dateStyle:'long'})}</h3></div><span class="status-pill ${o.status==='Refunded'?'refunded':''}">${safe(o.status)}</span></div><div class="order-thumb-list">${storedOrderEntries(o).map(e=>`<div>${picture(e.p.img,'',e.p.name,140,140)}<span>${safe(e.p.name)} × ${e.qty}</span></div>`).join('')}</div><div class="order-foot"><strong>${price(o.totals.total)}</strong><div><a class="button button-outline small-button" href="confirmation.html?id=${encodeURIComponent(o.id)}">View receipt</a>${o.status!=='Refunded'?`<button class="button button-outline small-button" type="button" data-action="refund" data-id="${safe(o.id)}">Simulate refund</button>`:''}</div></div></article>`).join('')}</div>`:emptyState('No orders yet','Place a simulated order to see your history here.')}</div>`;
}
function doRefund(id){const all=orders(),o=all.find(x=>x.id===id);if(!o||o.status==='Refunded')return;
 if(!confirm(`Simulate a complete refund of ${o.id}? This changes only the demo order status.`))return;
 o.status='Refunded';o.refund_date=new Date().toISOString();write('orders_v1',all);
toast('Simulated refund recorded');renderOrders();
}
function renderWishlist(){const items=wish().map(getProduct).filter(Boolean);
 byId('content').innerHTML=`<div class="page-container inner-page">${breadcrumb([{name:'Saved items'}])}<div class="page-intro compact"><div class="eyebrow">THE SHORTLIST</div><h1>Saved for later.</h1><p>The pieces you keep coming back to.</p></div>${items.length?productGrid(items,'wishlist','Wishlist'):emptyState('Nothing saved. Yet.','Tap the heart on any product to keep it close.')}</div>`;}
function renderSearch(){const q=(params.get('q')||'').trim().slice(0,80);const words=q.toLowerCase();const matches=q?products.filter(p=>(p.name+' '+p.desc+' '+p.category+' '+p.brand+' '+p.color).toLowerCase().includes(words)):[];
 byId('content').innerHTML=`<div class="page-container inner-page">${breadcrumb([{name:'Search'}])}<div class="page-intro compact"><div class="eyebrow">FIND YOUR NEXT FAVORITE</div><h1>${q?`Results for “${safe(q)}”`:'What are you looking for?'}</h1><p>${q?`${matches.length} results found`:'Search our considered collection of everyday essentials.'}</p></div><form class="big-search" action="search.html"><label for="search-products" class="sr-only">Search products</label><input id="search-products" name="q" type="search" placeholder="Try headphones, bags, ceramics..." value="${safe(q)}" required><button class="button button-primary" type="submit">Search ${svg('search',18)}</button></form>${matches.length?productGrid(matches,'search_results','Search results'):q?emptyState('No matches this time','Try a different word, or browse the full collection.'):`<div class="search-suggestions"><span>POPULAR SEARCHES</span>${['Headphones','Bag','Ceramic','Sneaker'].map(x=>`<a href="search.html?q=${encodeURIComponent(x)}">${safe(x)} ${svg('arrow',16)}</a>`).join('')}</div>`}</div>`;
}
function renderBlog(){byId('content').innerHTML=`<div class="journal-hero"><div class="page-container journal-hero-inner"><div class="journal-hero-copy"><div class="eyebrow">THE FORMA JOURNAL / VOL. 01</div><h1>Notes for a more<br><em>considered life.</em></h1><p>On thoughtful spaces, daily rituals and the beauty of slowing down.</p><a class="button button-primary" href="article.html?id=slow-living">Read our latest story ${svg('arrow',18)}</a></div>${picture(IMG.journal,'journal-hero-image','Minimal shelves and a curated workspace',1100,780)}</div></div><div class="page-container inner-page"><div class="section-heading"><div><div class="eyebrow">LATEST NOTES</div><h2>Stories worth sharing.</h2></div></div><div class="articles-grid three-articles">${articles.map(articleCard).join('')}</div><div class="journal-cta"><div class="eyebrow">STAY A LITTLE LONGER</div><h2>The little things, in your inbox.</h2><p>Find our newsletter signup in the footer, and try a demo subscription.</p><a href="#newsletter-form" class="button button-outline">Go to newsletter ${svg('arrow',17)}</a></div></div>`;}
function renderArticle(){const a=articles.find(x=>x.id===params.get('id'))||articles[0];
 byId('content').innerHTML=`<div class="page-container inner-page article-page">${breadcrumb([{name:'Journal',url:'blog.html'},{name:a.title}])}<div class="article-head"><div class="eyebrow">${safe(a.tag)} / ${safe(a.date)}</div><h1>${safe(a.title)}</h1><p>${safe(a.intro)}</p><div class="article-byline"><span>THE FORMA EDITORIAL TEAM</span><span>${safe(a.read)}</span></div></div><div class="article-cover">${picture(a.img,'',a.title,1450,740)}</div><div class="article-body"><p class="lead-paragraph">The way we arrange our spaces, prepare for a day, and choose what to take with us can change how each moment feels. Great design is about making room for what matters.</p><h2>Find meaning in the everyday.</h2><p>We believe the most useful objects are the ones that become part of daily rituals. The favorite mug you reach for every morning. A place for your notebook. The bag that is ready before you are.</p><p>Intentional choices do not have to be complicated. Begin with one corner, one habit, one small moment, and give it the attention it deserves.</p><blockquote>“A more considered life often begins with the simplest things.”</blockquote><h2>A slower rhythm, wherever you are.</h2><p>Whether you are planning your next journey or taking a quiet afternoon at home, slowing down makes new ideas possible. Here is a small, calming moment to enjoy.</p><figure class="article-video"><video id="editorial-video" controls preload="none" playsinline poster="${photo(IMG.bloom,960,540)}"><source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4">Video playback is not supported in your browser.</video><figcaption>CC0 flower clip available for HTML5 video exercises. Source: MDN.</figcaption></figure><p>Explore the <a href="shop.html">collection</a>, download our free <a href="assets/product-care-checklist.txt" download>product care checklist</a>, or learn about <a href="https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement" target="_blank" rel="noopener noreferrer">HTML5 media on MDN</a>.</p><div class="article-actions"><button type="button" data-action="share-article" data-title="${safe(a.title)}" class="button button-outline">Share article ${svg('arrow',17)}</button><a href="blog.html" class="text-link">More stories ${svg('arrow',17)}</a></div></div></div>`;

}
function renderContact(){byId('content').innerHTML=`<div class="page-container inner-page">${breadcrumb([{name:'Contact us'}])}<div class="page-intro compact"><div class="eyebrow">WE'RE HERE</div><h1>Let's connect.</h1><p>Questions, notes, or a good idea? Drop us a line — this practice form validates and confirms submissions locally.</p></div><div class="contact-layout"><div class="contact-left"><div class="eyebrow">GET IN TOUCH</div><h2>Good conversations start somewhere.</h2><p>Use this form to practice the difference between a submission attempt and a confirmed lead.</p><div class="contact-details"><a href="mailto:hello@example.test">${svg('mail',22)} hello@example.test <small>(fictional)</small></a><a href="tel:+15550100000">${svg('user',22)} +1 555 010 0000 <small>(fictional)</small></a></div>${picture(IMG.lifestyle,'contact-photo','Minimal bright creative studio',720,440)}</div>
 <div class="contact-form-card"><h2>Send a demo message</h2><p>Messages do not leave your browser. Please use fictional details.</p><form id="contact-form" class="form-grid"><div class="form-row"><label>Your name<input name="name" placeholder="Demo Learner" autocomplete="off" required maxlength="50"></label><label>Email address<input type="email" name="email" placeholder="demo@example.test" autocomplete="off" required maxlength="120"></label></div><label>Topic<select name="topic"><option>Product question</option><option>Order question</option><option>Partnership</option><option>Other</option></select></label><label>Message<textarea name="message" placeholder="Write a fictional message..." rows="5" required minlength="10" maxlength="1000"></textarea></label><label class="review-agreement"><input type="checkbox" required> I understand this is a training form and no real email will be sent.</label><button type="submit" class="button button-primary full-button">Send demo message ${svg('arrow',18)}</button><div id="contact-result" role="status"></div></form></div></div></div>`;
 $('#contact-form').addEventListener('submit',e=>{e.preventDefault();if(!e.target.reportValidity())return;e.target.reset();byId('contact-result').innerHTML=`<div class="form-success">${svg('check',19)} Demo message accepted. No message was actually sent.</div>`;});
}
function renderAbout(){byId('content').innerHTML=`<div class="page-container inner-page">${breadcrumb([{name:'Our story'}])}<div class="about-hero"><div><div class="eyebrow">MEET FORMA</div><h1>A little less ordinary. A lot more intentional.</h1><p>FORMA is a fictional lifestyle retail brand created to make ecommerce measurement tangible, visual and practical.</p><a href="shop.html" class="button button-primary">Shop the collection ${svg('arrow',19)}</a></div>${picture(IMG.story,'','Modern workspace interior',900,780)}</div><div class="about-copy"><div><span class="eyebrow">01 / OUR POINT OF VIEW</span><h2>Made for everyday moments.</h2></div><p>We believe that thoughtfully chosen products create better experiences. This storefront brings together categories, promotions, search, carts and an end-to-end simulated checkout — all in one training environment.</p></div>${trustStrip()}</div>`;}
function renderShippingReturns(){byId('content').innerHTML=`<div class="page-container inner-page content-page">${breadcrumb([{name:'Shipping & returns'}])}<div class="page-intro"><div class="eyebrow">THE DETAILS</div><h1>Shipping & returns.</h1><p>A simple fictional policy for measurement exercises.</p></div><div class="policy-grid"><div class="policy-card">${svg('truck',31)}<h2>Shipping</h2><p>Standard: $8 or free on orders of $120 or more after discounts. Express: $16. No items are physically shipped.</p></div><div class="policy-card">${svg('return',31)}<h2>Returns</h2><p>The demonstration store offers a simulated 30-day return policy. Use My Orders to perform a full mock refund and see the order status update.</p></div></div><div class="faq-section"><h2>Frequently asked questions</h2><details><summary>Will I receive a real order?</summary><p>No. Orders, payments, emails and deliveries are simulated locally in your browser.</p></details><details><summary>Can I test refunds?</summary><p>Yes. Complete a demo order, go to My Orders, and click Simulate refund.</p></details><details><summary>How can I track an order?</summary><p>The Order Confirmation page displays a unique order number and the items purchased. Adding tracking is an exercise for the course.</p></details></div></div>`;}
function renderPrivacy(){
 byId('content').innerHTML=`<div class="page-container inner-page content-page">${breadcrumb([{name:'Privacy & demo data'}])}<div class="page-intro"><div class="eyebrow">YOUR PRIVACY MATTERS</div><h1>Privacy & demo data.</h1><p>This is a fictional training store, with no advertising or measurement integrations installed.</p></div><div class="policy-grid"><div class="policy-card">${svg('shield',30)}<h2>Local demo information</h2><p>Demo carts, accounts, wishlists, and orders are kept in this browser's local storage. No account server, actual payment processor, or shipping provider is connected. Only use fictional information.</p></div><div class="policy-card">${svg('info',30)}<h2>Tracking-free baseline</h2><p>This website does not implement Google Tag Manager, Google Analytics, marketing pixels, a data layer, or Consent Mode. These topics are implemented later during the course.</p></div></div><div class="privacy-choice"><h2>Start fresh</h2><p>You can reset the local training data before repeating exercises.</p><button class="button button-outline" type="button" data-action="reset-store">Reset demo data ${svg('return',18)}</button></div></div>`;
}
function renderNotFound(){byId('content').innerHTML=`<div class="page-container inner-page">${emptyState('We could not find that page','The item may have moved, but there is plenty more to explore.')}</div>`;}
function onGlobalClick(e){
 const el=e.target.closest('[data-action]');if(!el)return;const action=el.dataset.action,id=el.dataset.id;
 if(action==='mobile-menu')byId('mobile-nav')?.classList.toggle('open');
 if(action==='quick-add')addCart(id);
 if(action==='wishlist'){toggleWish(id);el.classList.toggle('is-saved',wish().includes(id));}
 if(action==='qty-plus'||action==='qty-minus'){const p=getProduct(params.get('id'));if(!p)return;const span=byId('pdp-qty');const n=Number(span.textContent)+(action==='qty-plus'?1:-1);span.textContent=Math.max(1,Math.min(p.stock,n));}
 if(action==='pdp-add'){addCart(id,Number(byId('pdp-qty')?.textContent||1));}
 if(action==='buy-now'){addCart(id,Number(byId('pdp-qty')?.textContent||1));go('checkout.html');}
 if(action==='cart-minus'||action==='cart-plus'||action==='cart-remove'){
 const p=getProduct(id),existing=cart().find(c=>c.id===id);if(!p||!existing)return;
 if(action==='cart-remove')removeCart(id);else if(action==='cart-minus')removeCart(id,1);else addCart(id,1);
 renderCart();
 }
 if(action==='place-order')createOrder();
 if(action==='refund')doRefund(id);
 if(action==='demo-login'){write('session_v1',{email:'learner@example.test',name:'Demo Learner'});toast('Signed in as Demo Learner');go(params.get('return')||'account.html');}
 if(action==='logout'){write('session_v1',null);toast('Signed out');go('index.html');}
 if(action==='share-article'){const title=el.dataset.title||'FORMA Journal';if(navigator.share){navigator.share({title,url:location.href}).catch(()=>{});}else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(()=>{toast('Article link copied');}).catch(()=>toast('Copy the URL from your browser'));}else toast('Copy the URL from your browser');}
 if(action==='reset-store'){if(!confirm('Reset all local demo carts, accounts, and orders?'))return;Object.keys(localStorage).filter(k=>k.startsWith(KEY)).forEach(k=>localStorage.removeItem(k));sessionStorage.removeItem(KEY+'confirmation_id');go('index.html');}
}
function initFooter(){const f=byId('newsletter-form');f?.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;toast('Demo subscription confirmed — no email sent');f.reset();});}
function boot(){const root=byId('app');root.innerHTML=`${header()}<main id="content"></main>${footer()}`;
 document.addEventListener('click',onGlobalClick);initFooter();
 const views={index:renderHome,categories:renderCategories,category:renderCategory,shop:renderShop,product:renderProduct,cart:()=>renderCart(),checkout:renderCheckout,shipping:renderShipping,payment:renderPayment,review:renderReview,confirmation:renderConfirmation,login:()=>authPanel('login'),signup:()=>authPanel('signup'),account:renderAccount,orders:renderOrders,wishlist:renderWishlist,search:renderSearch,blog:renderBlog,article:renderArticle,contact:renderContact,about:renderAbout,'shipping-returns':renderShippingReturns,privacy:renderPrivacy};
 (views[page]||renderNotFound)();
 if(sessionStorage.getItem(KEY+'flash')){toast(sessionStorage.getItem(KEY+'flash'));sessionStorage.removeItem(KEY+'flash');}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
