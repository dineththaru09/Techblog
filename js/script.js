const articles = [
 {category:"TECHNOLOGY",title:"The Technology Trends Shaping Our Digital Future",lead:"Technology is changing the way we communicate, work and experience the world. The most important trends are not just about faster devices — they are about creating more useful, connected and accessible experiences.",body:"Artificial intelligence is becoming part of everyday software, connected devices are making homes and workplaces smarter, and new developments in computing are opening up fresh possibilities. At the same time, privacy, security and digital skills are becoming more important than ever. The best way to stay prepared is to remain curious, learn continuously and choose technology that genuinely solves problems."},
 {category:"REVIEWS",title:"What to Look for Before Buying Your Next Smartphone",lead:"A good smartphone is more than a list of impressive specifications. It should fit your everyday needs and remain reliable over time.",body:"Start with the basics: choose a processor that can handle the apps you use, enough memory for smooth multitasking, and storage that suits your photos and files. Battery life and software update support are just as important. If photography matters to you, compare real-world camera samples rather than relying only on megapixel numbers. Finally, consider warranty support, repair options and the total price before deciding."},
 {category:"AI & SOFTWARE",title:"AI Tools Worth Exploring for Everyday Productivity",lead:"AI tools can help you move from a blank page to a useful first draft, organize information and explore new ideas.",body:"AI assistants can support brainstorming, summarizing long documents, learning unfamiliar topics and improving written communication. Design and productivity tools can also automate repetitive tasks. Use these tools as helpers rather than unquestioned authorities: check important facts, protect private information and make the final decisions yourself. Start with one task you repeat often and test whether an AI tool makes it easier."},
 {category:"TUTORIALS",title:"Simple Ways to Improve Your Online Security",lead:"A few small habits can make a meaningful difference to the safety of your accounts and personal information.",body:"Use a unique password for every important account and consider a reputable password manager. Turn on two-factor authentication wherever it is available. Keep your phone, computer, browser and apps updated, because updates often include security fixes. Be careful with unexpected links and attachments, especially messages that create urgency. When using public Wi-Fi, avoid sensitive transactions unless you have a trusted secure connection."},
 {category:"TECHNOLOGY",title:"How Wearable Technology Is Becoming More Useful",lead:"Wearable devices are evolving from simple notification screens into useful companions for everyday routines.",body:"Smart watches and fitness bands can make it easier to view notifications, track activity and manage small tasks without reaching for a phone. The most useful device is the one that fits your routine, works with your phone and offers comfortable battery life. Remember that wellness measurements are estimates and should not replace professional advice. Check privacy settings and understand what data is collected before connecting services."},
 {category:"REVIEWS",title:"A Practical Guide to Choosing the Right Laptop",lead:"The right laptop depends on what you plan to do with it — not simply which model has the biggest numbers.",body:"For everyday browsing, documents and study, a modern mid-range processor and 8–16 GB of memory may be enough. Developers, designers and people working with demanding applications may benefit from more memory and stronger graphics. Choose an SSD for faster startup and loading, and look carefully at screen quality, keyboard comfort, ports and battery life. If possible, try the keyboard and display in person before buying."}
];
const grid=document.getElementById('articleGrid');
const filterButtons=[...document.querySelectorAll('.filter')];
function setFilter(category){
 filterButtons.forEach(b=>b.classList.toggle('active',b.dataset.filter===category));
 let visible=0;
 document.querySelectorAll('.article-card').forEach(card=>{
  const show=category==='All'||card.dataset.category===category;
  card.style.display=show?'':'none'; if(show)visible++;
 });
 document.getElementById('emptyState').hidden=visible!==0;
}
filterButtons.forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
document.querySelectorAll('.topic-item').forEach(item=>item.addEventListener('click',()=>{setFilter(item.dataset.topic)}));
const menu=document.getElementById('mainNav');
document.getElementById('menuToggle').addEventListener('click',()=>menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
const searchOverlay=document.getElementById('searchOverlay'), searchInput=document.getElementById('searchInput');
document.getElementById('searchOpen').addEventListener('click',()=>{searchOverlay.classList.add('show');searchInput.focus()});
document.getElementById('searchClose').addEventListener('click',()=>searchOverlay.classList.remove('show'));
searchOverlay.addEventListener('click',e=>{if(e.target===searchOverlay)searchOverlay.classList.remove('show')});
function renderSearch(q){
 const results=document.getElementById('searchResults'); const term=q.toLowerCase().trim();
 if(!term){results.innerHTML='';return}
 const found=articles.map((a,i)=>({...a,index:i})).filter(a=>(a.title+' '+a.category+' '+a.body).toLowerCase().includes(term));
 results.innerHTML=found.length?found.map(a=>`<a class="search-result" href="#article" data-result="${a.index}"><small>${a.category}</small>${a.title}</a>`).join(''):'<p>No matching articles. Try another keyword.</p>';
 results.querySelectorAll('[data-result]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openArticle(Number(a.dataset.result));searchOverlay.classList.remove('show')}));
}
searchInput.addEventListener('input',e=>renderSearch(e.target.value));
const modal=document.getElementById('articleModal'),modalBody=document.getElementById('modalBody');
function openArticle(index){
 const a=articles[index]; if(!a)return;
 modalBody.innerHTML=`<div class="modal-category">${a.category} · TECHBLOG</div><h2>${a.title}</h2><p class="modal-lead">${a.lead}</p><p>${a.body}</p><p>Stay tuned to TechBlog for more practical technology insights and updates.</p>`;
 modal.classList.add('show');
}
document.querySelectorAll('[data-article]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openArticle(Number(a.dataset.article))}));
document.getElementById('modalClose').addEventListener('click',()=>modal.classList.remove('show'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('show')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){modal.classList.remove('show');searchOverlay.classList.remove('show')}});
document.getElementById('newsletterForm').addEventListener('submit',e=>{
 e.preventDefault();const email=document.getElementById('email').value;
 document.getElementById('newsletterMessage').textContent=`Thanks for your interest! Newsletter signup for ${email} is a demo in this frontend version.`;
 e.target.reset();
});
