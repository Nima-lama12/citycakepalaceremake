/* ============================================================
   City Cake Palace — main.js
   ============================================================ */

// ── Sticky nav ───────────────────────────────────────────────
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// ── Mobile menu ──────────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose= document.getElementById('mobileClose');

if (hamburger && mobileMenu && mobileClose) {
  hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
  mobileClose.addEventListener('click', closeMobile);
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));
}
function closeMobile() { mobileMenu.classList.remove('open'); }

// ── Scroll reveal ────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });

function observeReveal() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}
observeReveal();

// ════════════════════════════════════════════════════════════
//  CAKES
// ════════════════════════════════════════════════════════════
const cakeContainer = document.getElementById('cake-card');

const cakeData = [
  { pics: "images/cake1.jpg",  cake: "CPP-179", price: "Rs.1250" },
  { pics: "images/cake2.jpg",  cake: "CPP-180", price: "Rs.1250" },
  { pics: "images/cake3.jpg",  cake: "CPP-181", price: "Rs.1000" },
  { pics: "images/cake4.jpg",  cake: "CPP-182", price: "Rs.1250" },
  { pics: "images/cake5.jpg",  cake: "CPP-183", price: "Rs.1800" },
  { pics: "images/cake6.jpg",  cake: "CPP-184", price: "Rs.1800" },
  { pics: "images/cake7.jpg",  cake: "CPP-185", price: "Rs.1800" },
  { pics: "images/cake8.jpg",  cake: "CPP-186", price: "Rs.1800" },
  { pics: "images/cake9.jpg",  cake: "CPP-187", price: "Rs.1800" },
  { pics: "images/cake10.jpg", cake: "CPP-188", price: "Rs.1800" },
  { pics: "images/cake11.jpg", cake: "CPP-189", price: "Rs.1800" },
  { pics: "images/cake12.jpg", cake: "CPP-190", price: "Rs.1800" },
  { pics: "images/cake13.jpg", cake: "CPP-191", price: "Rs.1800" },
  { pics: "images/cake14.jpg", cake: "CPP-192", price: "Rs.1800" },
  { pics: "images/cake15.jpg", cake: "CPP-193", price: "Rs.1800" },
  { pics: "images/cake16.jpg", cake: "CPP-194", price: "Rs.1800" },
  { pics: "images/cake17.jpg", cake: "CPP-195", price: "Rs.1800" },
  { pics: "images/cake18.jpg", cake: "CPP-196", price: "Rs.1800" },
  { pics: "images/cake19.jpg", cake: "CPP-197", price: "Rs.1800" },
  { pics: "images/cake20.jpg", cake: "CPP-198", price: "Rs.1800" },
  { pics: "images/cake21.jpg", cake: "CPP-199", price: "Rs.1800" },
  { pics: "images/cake22.jpg", cake: "CPP-200", price: "Rs.1800" },
  { pics: "images/cake23.jpg", cake: "CPP-201", price: "Rs.1800" },
  { pics: "images/cake24.jpg", cake: "CPP-202", price: "Rs.1800" },
  { pics: "images/cake25.jpg", cake: "CPP-203", price: "Rs.1800" },
  { pics: "images/cake26.jpg", cake: "CPP-204", price: "Rs.1800" },
  { pics: "images/cake27.jpg", cake: "CPP-205", price: "Rs.1800" },
  { pics: "images/cake28.jpg", cake: "CPP-206", price: "Rs.1800" },
  { pics: "images/cake29.jpg", cake: "CPP-207", price: "Rs.1800" },
  { pics: "images/cake30.jpg", cake: "CPP-208", price: "Rs.1800" },
  { pics: "images/cake31.jpg", cake: "CPP-209", price: "Rs.1800" },
  { pics: "images/cake32.jpg", cake: "CPP-210", price: "Rs.1800" },
  { pics: "images/cake33.jpg", cake: "CPP-211", price: "Rs.1800" },
  { pics: "images/cake34.jpg", cake: "CPP-212", price: "Rs.1800" },
  { pics: "images/cake35.jpg", cake: "CPP-213", price: "Rs.1800" },
  { pics: "images/cake36.jpg", cake: "CPP-214", price: "Rs.1800" },
  { pics: "images/cake37.jpg", cake: "CPP-215", price: "Rs.1800" },
  { pics: "images/cake38.jpg", cake: "CPP-216", price: "Rs.1800" },
  { pics: "images/cake39.jpg", cake: "CPP-217", price: "Rs.1800" },
  { pics: "images/cake40.jpg", cake: "CPP-218", price: "Rs.1800" },
  { pics: "images/cake41.jpg", cake: "CPP-219", price: "Rs.1800" },
  { pics: "images/cake42.jpg", cake: "CPP-220", price: "Rs.1800" },
  { pics: "images/cake43.jpg", cake: "CPP-221", price: "Rs.1800" },
  { pics: "images/cake44.jpg", cake: "CPP-222", price: "Rs.1800" },
  { pics: "images/cake45.jpg", cake: "CPP-223", price: "Rs.1800" },
  { pics: "images/cake46.jpg", cake: "CPP-224", price: "Rs.1800" },
  { pics: "images/cake47.jpg", cake: "CPP-225", price: "Rs.1800" },
  { pics: "images/cake48.jpg", cake: "CPP-226", price: "Rs.1800" },
  { pics: "images/cake49.jpg", cake: "CPP-227", price: "Rs.1800" },
  { pics: "images/cake50.jpg", cake: "CPP-228", price: "Rs.1800" },
  { pics: "images/cake51.jpg", cake: "CPP-229", price: "Rs.1800" },
  { pics: "images/cake52.jpg", cake: "CPP-230", price: "Rs.1800" },
  { pics: "images/cake53.jpg", cake: "CPP-231", price: "Rs.1800" },
  { pics: "images/cake54.jpg", cake: "CPP-232", price: "Rs.1800" },
];

if (cakeContainer) {
  cakeContainer.innerHTML = cakeData.map((card, i) => `
    <div class="item-card reveal" style="transition-delay:${(i % 4) * 0.06}s">
      <div class="item-card-img-wrap">
        <img src="${card.pics}" alt="${card.cake}" class="item-card-img" loading="lazy" />
      </div>
      <div class="item-card-body">
        <h3>${card.cake}</h3>
        <div class="item-card-footer">
          <span class="item-price">${card.price}</span>
          <a href="https://wa.me/9779840566115?text=I'd like to order cake ${card.cake}"
             target="_blank" class="order-btn">Order</a>
        </div>
      </div>
    </div>
  `).join('');

  observeReveal();
}

// ════════════════════════════════════════════════════════════
//  DRINKS
// ════════════════════════════════════════════════════════════
const drinksContainer = document.getElementById('drinks-card');

const drinksData = [
  { 
    pics: "https://imgs.search.brave.com/WfOPy-o6XplJU3LKxZJYxUpf0cNDdJkiOfmA2FvvTQ8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuY3RmYXNzZXRz/Lm5ldC85aHUweHFh/bXlzNzkvM0FkeTM4/RE9TVkRyVm14RUdP/ejFDYS81OTE2MDQ5/OWFmNGRlNTFjNzI4/NzU1NTcyNDYzOTNl/MC9ob3ctdG8tbWFr/ZS1kaWZmZXJlbnQt/dHlwZXMtb2YtZXNw/cmVzc28tZHJpbmtz/X0NvbnRlbnRDYXJk/MTAuanBn",
    drinks: "Espresso single/Doppio",         
    price: "Rs.120/150" 
  },
  { 
    pics: "https://imgs.search.brave.com/cNEBNiPNWh6lk6_Py043xOBKgswnvLrLDRdyLuKxUYo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQx/MzY3ODU3NS9waG90/by9pY2UtYW1lcmlj/YW5vLXN0b2NrLXBo/b3RvLmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz1MMTU4S2w0/V21YVE5MVXh6LWtE/ZXNSY2ZYYVlxZ0xS/SmFEVzUtdFJrSVE4/PQ",            
    drinks: "Americano single/Double",         
    price: "Rs.120/150" 
  },
  { 
    pics: "https://imgs.search.brave.com/sGLpEyKp_9L6BUYQCJQc_F4gKf-6te0URCVP1KBtuH8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzMv/MTk1LzcwMy9zbWFs/bC9sYXR0ZS1hcnQt/Y29mZmVlLWN1cC1o/b3QtYmV2ZXJhZ2Ut/Y3JlYW15LWZvYW0t/d2hpdGUtY2VyYW1p/Yy1icm93bi1kcmlu/ay1yZWxheGluZy1t/b3JuaW5nLWlzb2xh/dGVkLWRlbGljaW91/cy10YXN0ZS1sYXR0/ZS1hcnQtY29mZmVl/LWN1cC13aXRoLWNy/ZWFteS1mb2FtLXdo/aXRlLWNlcmFtaWMt/bXVnLWhvdC1iZXZl/cmFnZS13aXRoLXBu/Zy5wbmc",                
    drinks: "Latte/flavoured",                 
    price: "Rs.150/180" 
  },
  { 
    pics: "https://imgs.search.brave.com/0QuR4FiReGHQGj-ROsl2RoKe6Nf3_t2x2JCm-IwzH28/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzMv/MTUxLzk2My9zbWFs/bC9hLWNhcHB1Y2Np/bm8taXMtc2hvd24t/aW4tYS13aGl0ZS1j/dXAtcG5nLnBuZw",           
    drinks: "Cappuccino",                      
    price: "Rs.150" 
  },
  { 
    pics: "https://imgs.search.brave.com/vka4_E3JHMXq5UigLAf3fxllJUCWJIU-KGWFEFurJJ0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM2/Njg4MDU1MS9waG90/by9jYXJhbWVsLW1h/Y2NoaWF0by5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9dkww/NFIxOWcwN3dtc1Nl/X0NkYS1HT3V3Skx0/cVpTVGNxc183OFI1/OFhHVT0",            
    drinks: "Macchiato",                       
    price: "Rs.150" 
  },
  { 
    pics: "https://imgs.search.brave.com/ZaFW2CakaOpqvymWclUxJKjpWpyClOnnYMOljFAwa-A/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE3LzU2LzcwLzk4/LzM2MF9GXzE3NTY3/MDk4MTJfeWhmelg0/YWI1MUdOcEtzZnRV/RENkTzk2eEpqdDZ4/Y3IuanBn",           
    drinks: "Cafe Mocha",                      
    price: "Rs.170" 
  },
  { 
    pics: "https://imgs.search.brave.com/ZiJml6rvtc3S-E4LpC5SMlT3N0bLh2pGIewg1eWazoE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIz/MTI2MjQ2Ni9waG90/by9hZmZvZ2F0by1j/b2ZmZWUtZnJvemVu/LXN3ZWV0LWFmZm9n/YXRvLWNvZmZlZS1k/ZXNzZXJ0LWNvZmZl/ZS1sYXR0ZS1hZmZv/Z2F0by1jb2ZmZWUt/d2l0aC1pY2UuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPTE1/WXVFVFplSzdRc2Q3/NWtGamozanhmWGpC/OXBndWF3dEIzNFJ1/RXhjaDQ9",             
    drinks: "Affogato",                        
    price: "Rs.150" 
  },
  { 
    pics: "https://imgs.search.brave.com/b-6PACwmvpKYVpIPWN4aetovGQ8qgm4N4x2iRn9U2ec/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9saWZl/c3R5bGVvZmFmb29k/aWUuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDI0LzA0L1Nw/YW5pc2gtTGF0dGUt/UmVjaXBlLTctNjgz/eDEwMjQuanBn",        
    drinks: "Spanish Latte Hot/Cold",          
    price: "Rs.200" 
  },
  { 
    pics: "https://imgs.search.brave.com/LDo7bbZhk2jtVlxhkP0onJ-e231uPi26AyCHgx1t6Zg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aGVo/aW50b2Zyb3NlbWFy/eS5jb20vd3AtY29u/dGVudC91cGxvYWRz/LzIwMjMvMTEvU3Bh/bmlzaC1pY2VkLWxh/dHRlLXJlY2lwZS00/LmpwZw",           
    drinks: "Iced Latte",                      
    price: "Rs.180" 
  },
  { 
    pics: "https://imgs.search.brave.com/4kuO51udQrZ8c_wmEO6Bw5GKFKVKdta-FQVvwlgoM_8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9teWV2/ZXJ5ZGF5dGFibGUu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy9B/bWVyaWNhbm9Ib3Rh/bmRJY2VkLTEzLTY4/M3gxMDI0LmpwZw",       
    drinks: "Iced Americano",                  
    price: "Rs.180" 
  },
  { 
    pics: "https://imgs.search.brave.com/HUQzHgDGKjyBxxM5LXLwxbyJ_DC7x63o09-_3ZI7iZc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9saXZl/LnN0YXRpY2ZsaWNr/ci5jb20vNjU1MzUv/NDk3NTgzNDMwNDZf/ODYwMmJiNGYzNV9r/X2QuanBn",           
    drinks: "Iced Mocha",                      
    price: "Rs.200" 
  },
  { 
    pics: "https://imgs.search.brave.com/VraZWdBAtmMyD9bi5VfybWO_D8abgYvUaMrUq4cAowM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y29uZmV0dGlhbmRi/bGlzcy5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjEvMDcv/SWNlZC1WYW5pbGxh/LUxhdHRlLTEwLTY4/M3gxMDI0LmpwZw",   
    drinks: "Vanilla Iced Latte",              
    price: "Rs.200" 
  },
  { 
    pics: "https://imgs.search.brave.com/rIUp2UJasPugpuOG5kokRUKlZ4KXgH8TfGIdDlvThOo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaW91c2VhdHMu/Y29tL3RobWIvczFJ/VXJobUlOemJkWHph/ZHZWNkJMbUtYRXFN/PS8yODJ4MTg4L2Zp/bHRlcnM6bm9fdXBz/Y2FsZSgpOm1heF9i/eXRlcygxNTAwMDAp/OnN0cmlwX2ljYygp/OmZvY2FsKDc0OXgw/Ojc1MXgyKS9fX29w/dF9fYWJvdXRjb21f/X2NvZXVzX19yZXNv/dXJjZXNfX2NvbnRl/bnRfbWlncmF0aW9u/X19zZXJpb3VzX2Vh/dHNfX3NlcmlvdXNl/YXRzLmNvbV9fMjAx/OF9fMDdfXzIwMTgw/NzA5LWZyYXBwZS12/aWNreS13YXNpay0x/Mi0tMzkxNDJmNjBi/ODgyNDJhNGFiMDBm/NjUzOWI4N2RhZmUu/anBn",               
    drinks: "Frappe",                          
    price: "Rs.250" 
  },
  { 
    pics: "https://imgs.search.brave.com/xA0_ZrYapQaLbHXvgMq1wfN9cqk89jieXMxk_u0cj8c/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly92ZWdh/bmJlbGwuY29tL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI0LzEy/L0JhbmFuYS1MYXNz/aS1SZWNpcGUtODE5/eDEwMjQuanBnLndl/YnA",         
    drinks: "Banana Lassi",                    
    price: "Rs.170" 
  },
  { 
    pics: "https://imgs.search.brave.com/PoF7fDFJiXD4xcVraZZNusDaoJH-jQShxKJos15XMvw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9sYXNz/aS1zd2VldC1kcmlu/ay1mb29kLWluZGlh/bi1rZXNoYXJpeWEt/MTUzNDgwOTMxLmpw/Zw",          
    drinks: "Sweet Lassi",                     
    price: "Rs.150" 
  },
  { 
    pics: "https://imgs.search.brave.com/3nmOLw9JNh4nGmC6eXbMJvFHMxSe6Ik_0jbpO1aVD7s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Zm9vZGFuZHdpbmUu/Y29tL3RobWIvX0xZ/a3ZOWUhMbG50UVli/LUFHTkxoX1ljcG9v/PS9maXQtaW4vMTUw/MHgyNjY3L2ZpbHRl/cnM6bm9fdXBzY2Fs/ZSgpOm1heF9ieXRl/cygxNTAwMDApOnN0/cmlwX2ljYygpL2Zh/dy1ob3RlbC1jaG9j/b2xhdC1ob3QtY2hv/Y29sYXRlLXNlbGVj/dGlvbi0xMC1wYWNr/LWRpbGxvbi1ldmFu/cy0wNi0xMTZiNGY1/MzdiZmQ0MWYzYTZm/ZjRhYjE5N2VmNzU0/OS5qcGVn",        
    drinks: "Hot Chocolate",                   
    price: "Rs.200" 
  },
  { 
    pics: "https://imgs.search.brave.com/xR3hA3bnb4Ehxd5GJJXa0nAJ9pryeHdMkRyCQ8xlzDU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA1LzgwLzQ3LzMw/LzM2MF9GXzU4MDQ3/MzAwN19kaFFpY1FY/dExnZG1LbWdUb0FE/aWMyTDVROURyb1VW/ci5qcGc",    
    drinks: "Vanilla Milkshake",               
    price: "Rs.150" 
  },
  { 
    pics: "https://imgs.search.brave.com/ziPVCnN7oMcH5_VLcjE7mIvgRZmmt_x_2olAvAG0Sj4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbnNh/bmVseWdvb2RyZWNp/cGVzLmNvbS93cC1j/b250ZW50L3VwbG9h/ZHMvMjAyMy8wNS9D/bGFzc2ljLUhvbWVt/YWRlLVN0cmF3YmVy/cnktTWlsa3NoYWtl/LTgwMHg1MzAuanBn", 
    drinks: "Strawberry Milkshake",            
    price: "Rs.150" 
  },
  { 
    pics: "https://imgs.search.brave.com/acLCK1R-l7jUgrkyvo_PgExtghVaBngT82fDMsC4fgk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL2htZy1wcm9k/L2ltYWdlcy9jcmFu/YmVycnktYmFuYW5h/LXNtb290aGllLXJl/Y2lwZS1wcmV2ZW50/aW9uLTE2MDE0OTQ5/NzEuanBnP2Nyb3A9/MC44MDF4dzoxLjAw/eGg7MC4xMjJ4dyww/JnJlc2l6ZT05ODA6/Kg",             
    drinks: "Smoothie (vanilla/strawberry)",   
    price: "Rs.200" 
  },
  { 
    pics: "https://imgs.search.brave.com/vfwaHJNO8dXd8orG8p9FOlYvZjNlHakxPNYL2VfoxzM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aGlz/bW9tY29va3MuY29t/L3dwLWNvbnRlbnQv/dXBsb2Fkcy8yMDIz/LzA4L1A5ODYwMTU2/LTUwMHg1MDAuanBn",     
    drinks: "Blended Lemonade",                
    price: "Rs.200" 
  },
  { 
    pics: "https://imgs.search.brave.com/ozBqPYuhmlvhchgZ6IoG1HOiUUOB9VW-4QdPn_d4koc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/ZGlzaGVzdGFzdHku/bmV0L3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDI2LzA1L3U5NTE4/MTM1OTcyX3JlYWxp/c3RpY19DbG9zZS11/cF9hbWF0ZXVyX3Bo/b3RvX2Zyb21fcmVk/ZGl0Ll9vZl9fNzU0/OTQyMzItNjI0ZS00/ZjEzLWJmYWEtMTM2/YTIxMDg1NTM4XzEu/d2VicA",       
    drinks: "Peach Iced Tea",                  
    price: "Rs.150" 
  },
  { 
    pics: "https://imgs.search.brave.com/AF-RfVQpgTCBvwhVg_ogyCsyQWrORSnJ_EVrg3Edghc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG9va3NwYW50cnku/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDIwLzA4L0lNR185/MDY5LmpwZw",  
    drinks: "Strawberry Iced Tea",             
    price: "Rs.200" 
  },
  { 
    pics: "https://imgs.search.brave.com/2e6WU41ABDdHjshQuYFFoWE_Jn4J_MPeCAKAVNQo298/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTEx/OTY0MTE3L3Bob3Rv/L2hvbmcta29uZy1z/dHlsZS1taWxrLXRl/YS5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9NFpBR2NHcEJx/VFpudGhWT25RYXFS/VjVfRjFxdHVOOWdU/QWtGNlNha3dhST0", 
    drinks: "Traditional Milk Tea",            
    price: "Rs.50" 
  },
  { 
    pics: "https://imgs.search.brave.com/myZ-coitdcp7I-kcUPIWM8B-WElD1EIhpM3UCcD1Dq8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTMv/NjE3LzE1My9zbWFs/bC9jdXAtb2YtYmxh/Y2stdGVhLW9uLWEt/d29vZGVuLXRyYXkt/d2l0aC1hLXNtYWxs/LXBpbGUtb2YtdGVh/LWxlYXZlcy1jdWxp/bmFyeWdyYXBoeS1w/aG90by5qcGc",            
    drinks: "Black Tea",                       
    price: "Rs.30" 
  },
  { 
    pics: "https://imgs.search.brave.com/m-ziTnjO-YZBnne3z82Qp2aMSDdq0PO3CuUFgD8mN7s/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aGVj/b2NvbnV0bWFtYS5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MjMvMDEvY29jb251/dC1taWxrLXRlYS1w/aW4tNDk4eDMyNy53/ZWJw",     
    drinks: "Coconut Milk Tea",                
    price: "Rs.40" 
  },
  { 
    pics: "https://imgs.search.brave.com/lpt9BxHNcmHIKSxRhdGPfRyzP0rjjl8msWfAlcD-kXE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cy4x/MjNyZi5jb20vNDUw/d20vbGlhb21laW5h/L2xpYW9tZWluYTE5/MDQvbGlhb21laW5h/MTkwNDAwMjk0LzEy/MTI2Njc5MS1sZW1v/bi10ZWEtb24tdGFi/bGUuanBnP3Zlcj02",            
    drinks: "Lemon Tea",                       
    price: "Rs.40" 
  },
  { 
    pics: "https://imgs.search.brave.com/x4yktBBOYXBZ_CYEGr82ipFeQzgDjnx5U54D1LFkTfk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcGhv/dG8vZ3JlZW4tdGVh/LWN1cC1zYXVjZXIt/d2l0aC1sZWF2ZXMt/dGFibGVfMTA0MTAx/NS0zODgxNi5qcGc_/c2VtdD1haXNfdGVz/dF9iJnc9NzQwJnE9/ODA",            
    drinks: "Green Tea",                       
    price: "Rs.50" 
  },
  { 
    pics: "https://imgs.search.brave.com/vGDmGWAj-l-ioIxljx7RGhy3sG3cKHAgin_Lq-Sr3N8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9qc2xp/Z2h0LmNvbS5ucC93/cC1jb250ZW50L3Vw/bG9hZHMvMjAyMi8w/Ni8zNDA2MDI3NjEt/SC5qcGc",      
    drinks: "Hot Lemon with Honey",            
    price: "Rs.120" 
  },
  { 
    pics: "https://imgs.search.brave.com/BdX65mwdv2G2Na3eApNNC8WUaogRnp8y-ruIj1c0iRY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Zm9vZGFuZHdpbmUu/Y29tL3RobWIvTEJV/TjdxQjdtR1dFbUQz/a1RiSlFMaDRWMnVv/PS8xNTAweDAvZmls/dGVyczpub191cHNj/YWxlKCk6bWF4X2J5/dGVzKDE1MDAwMCk6/c3RyaXBfaWNjKCkv/U2VsdHplci13aXRo/LUxlbW9uLWFuZC1T/ZWEtU2FsdC1GVC1N/QUctUkVDSVBFLTA1/MjQtMDUxMTU5NDc1/OWYyNDRmODllODkx/MDJiNTc0NDVjNWUu/anBn",       
    drinks: "Hot Lemon with Salt",             
    price: "Rs.100" 
  },
  { 
    pics: "https://imgs.search.brave.com/dYKrqs9SZ_fBI439TNB0ZzXSYJ6-_rF0OEQehwjKnNU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTg1/ODU4NTA1L3Bob3Rv/L2hvdC1sZW1vbi1n/aW5nZXItaW5mdXNp/b24td2l0aC1ob25l/eS5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9aWlHOTA5bUdI/SmdFTjRDdUcyT0xZ/WmotN25NZmhpQWIx/UkFrbHVlUmxCbz0",     
    drinks: "Hot Lemon with Ginger",           
    price: "Rs.120" 
  },
];

if (drinksContainer) {
  drinksContainer.innerHTML = drinksData.map((card, i) => `
    <div class="item-card reveal" style="transition-delay:${(i % 4) * 0.06}s">
      <div class="item-card-img-wrap">
        <img src="${card.pics}" alt="${card.drinks}" class="item-card-img" loading="lazy" />
      </div>
      <div class="item-card-body">
        <h3>${card.drinks}</h3>
        <div class="item-card-footer">
          <span class="item-price">${card.price}</span>
          <a href="https://wa.me/9779840566115?text=I'd like to order ${card.drinks}"
             target="_blank" class="order-btn">Order</a>
        </div>
      </div>
    </div>
  `).join('');

  observeReveal();
}