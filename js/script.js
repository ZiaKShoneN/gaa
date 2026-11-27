const menu=document.querySelector('#menu'),nav=document.querySelector('#links');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
// Preencher apenas com contactos oficiais confirmados.
const contactos={email:'',telefone:'',horario:'',local:''};
const data=document.querySelector('#contact-data');
for(const [key,value] of Object.entries(contactos)){if(!value)continue;const p=document.createElement('p');p.textContent=key+': ';if(key==='email'||key==='telefone'){const a=document.createElement('a');a.href=(key==='email'?'mailto:':'tel:')+value;a.textContent=value;p.append(a);}else p.append(value);data.append(p);}
if(Object.values(contactos).some(Boolean))document.querySelector('#contact-note').hidden=true;
document.querySelector('#contact-btn').addEventListener('click',()=>{if(contactos.email){location.href='mailto:'+contactos.email+'?subject=Pedido%20de%20orienta%C3%A7%C3%A3o';}else{const help=document.querySelector('#contact-help');help.hidden=!help.hidden;}});
// Colocar os ficheiros finais na pasta media com estes nomes. A pré-visualização aparece quando existirem.
const items=[...Array.from({length:3},(_,i)=>['Instagram '+(i+1),'post'+(i+1)+'.jpg',['O que é o GAA?','Serviços','Quando procurar?'][i]]),...Array.from({length:3},(_,i)=>['Story '+(i+1),'story'+(i+1)+'.jpg',['Apresentação','Sondagem','Visita o site'][i]]),['Cartaz','cartaz.jpg','O teu próximo passo']];
for(const [type,file,title] of items){const article=document.createElement('article'),preview=document.createElement('div'),body=document.createElement('div');preview.className='preview';body.className='body';preview.textContent='Conteúdo em preparação';const el=document.createElement('img');el.hidden=true;el.addEventListener('load',()=>{preview.textContent='';el.hidden=false;preview.append(el);});el.alt=title;el.src='media/'+file;const label=document.createElement('span');label.textContent=type;const h=document.createElement('h3');h.textContent=title;body.append(label,h);article.append(preview,body);document.querySelector('#media').append(article);}
