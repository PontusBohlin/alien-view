(()=>{
const man=document.querySelector('.walker'),hero=document.querySelector('.hero'),lift=document.createElement('button');if(!man)return;
lift.className='lift';lift.type='button';lift.ariaLabel=document.documentElement.lang==='sv'?'Lyft vandraren till farkosten':'Lift the hiker into the UFO';lift.title=lift.ariaLabel;hero.append(lift);
function place(){let a=man.getBoundingClientRect(),b=hero.getBoundingClientRect();Object.assign(lift.style,{left:a.left+a.width/2-b.left+'px',top:a.top-b.top+'px',width:Math.max(52,a.width+16)+'px',height:a.height+'px',transform:'translateX(-50%)'})}
const observer=new ResizeObserver(()=>{if(!lift.classList.contains('busy'))place()});observer.observe(hero);observer.observe(man);place();
lift.onclick=async()=>{if(lift.classList.contains('busy'))return;lift.classList.add('busy');const low=matchMedia('(prefers-reduced-motion:reduce)').matches;
const flight=low?[{opacity:1},{opacity:0},{opacity:1}]:[{offset:0,translate:'0 0',scale:1,opacity:1},{offset:.12,translate:'0 -9%',scale:1,opacity:1},{offset:.44,translate:'0 -245%',scale:.2,opacity:0},{offset:.59,translate:'0 -245%',scale:.2,opacity:0},{offset:.91,translate:'0 -10%',scale:1,opacity:1},{offset:1,translate:'0 0',scale:1,opacity:1}];
const duration=low?500:3400;man.style.transformOrigin='0 50%';man.style.filter='drop-shadow(0 0 8px #afffff) hue-rotate(calc(-1 * var(--shift)))';await man.animate(flight,{duration,easing:'ease-in-out'}).finished;man.style.filter='';lift.classList.remove('busy');place()};
})();