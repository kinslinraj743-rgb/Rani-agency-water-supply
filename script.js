
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('nav');
 if(toggle&&nav) toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false')});
 const current=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});
 const form=document.querySelector('#contact-form');
 if(form) form.addEventListener('submit',e=>{
   e.preventDefault();
   const data=new FormData(form);
   const subject=encodeURIComponent('Website enquiry - RANI AGENCY');
   const body=encodeURIComponent(
    'Name: '+data.get('name')+'\nPhone: '+data.get('phone')+'\nService: '+data.get('service')+'\nEvent/Requirement date: '+data.get('date')+'\nMessage: '+data.get('message')
   );
   window.location.href='mailto:ran iagency@example.com'.replace(' ','')+'?subject='+subject+'&body='+body;
 });
});
