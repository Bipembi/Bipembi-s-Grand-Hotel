// Basic site scripts: carousel, lightbox, fade-in on scroll, form validation, floating book
document.addEventListener('DOMContentLoaded', function(){
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Simple Carousel
  (function(){
    const slides = document.querySelector('.carousel .slides');
    if(!slides) return;
    const total = slides.children.length;
    let idx=0;
    function show(i){
      slides.style.transform = `translateX(-${i*100}%)`;
    }
    document.querySelector('.carousel-next').addEventListener('click', ()=>{ idx = (idx+1)%total; show(idx)});
    document.querySelector('.carousel-prev').addEventListener('click', ()=>{ idx = (idx-1+total)%total; show(idx)});
    setInterval(()=>{ idx = (idx+1)%total; show(idx)},5000);
  })();

  // Fade-in on scroll
  const fades = document.querySelectorAll('.fade');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
  },{threshold:.12});
  fades.forEach(el=>io.observe(el));

  // Gallery lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.querySelector('.lb-img');
  document.querySelectorAll('.gallery-item').forEach(img=>{
    img.addEventListener('click', ()=>{
      lb.setAttribute('aria-hidden','false');
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
    });
  });
  document.querySelector('.lb-close').addEventListener('click', ()=>{ lb.setAttribute('aria-hidden','true'); lbImg.src=''; });
  lb.addEventListener('click', (e)=>{ if(e.target===lb) { lb.setAttribute('aria-hidden','true'); lbImg.src=''; } });

  // Smooth scroll for nav links (extra safety)
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1 && document.querySelector(href)){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth'});
      }
    });
  });

  // Form to WhatsApp
  const form = document.getElementById('bookingForm');
  const msg = document.getElementById('formMessage');
  const whatsappBtn = document.getElementById('sendToWhatsApp');
  
  whatsappBtn.addEventListener('click', function(e){
    e.preventDefault();
    msg.textContent = '';
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const date = document.getElementById('date');
    const message = document.getElementById('message');
    
    // Validate form
    if(!name.value.trim()){ msg.textContent = 'Please enter your name.'; name.focus(); return; }
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)){ msg.textContent = 'Please enter a valid email.'; email.focus(); return; }
    if(!date.value){ msg.textContent = 'Please select a date.'; date.focus(); return; }
    
    // Format the message for WhatsApp
    const whatsappMessage = `Good day! I am interested in experiencing luxury at The Grand Luxe Hotel and would like to make a reservation.\n\n📋 Booking Details:\nName: ${name.value.trim()}\nEmail: ${email.value.trim()}\nPreferred Date: ${date.value}\n${message.value ? `\nAdditional Requests: ${message.value.trim()}` : ''}\n\nI look forward to hearing back from you about availability and booking confirmation. Thank you!`;
    
    // Open WhatsApp with the formatted message
    window.open(`https://wa.me/447440765619?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
  });

  // Floating book scroll behaviour
  const floating = document.querySelector('.floating-book');
  let lastScroll = 0;
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    if(y>lastScroll) floating.style.transform = 'translateY(6px)'; else floating.style.transform = 'translateY(0)';
    lastScroll = y;
  });

});
