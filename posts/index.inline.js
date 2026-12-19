(function(){var bar=document.getElementById("scrollbar");function updateBar(){var h=document.documentElement,scrolled=h.scrollTop/(h.scrollHeight-h.clientHeight)*100;bar.style.width=(isFinite(scrolled)?scrolled:0)+"%"}document.addEventListener("scroll",updateBar,{passive:!0}),updateBar();var canvas=document.getElementById("netCanvas"),ctx=canvas.getContext("2d"),hero=canvas.parentElement,W,H,pts=[];function resize(){W=canvas.width=hero.offsetWidth,H=canvas.height=hero.offsetHeight;var count=Math.max(18,Math.floor(W*H/26e3));pts=[];for(var i=0;i<count;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35})}function tick(){ctx.clearRect(0,0,W,H);for(var i=0;i<pts.length;i++){var p=pts[i];p.x+=p.vx,p.y+=p.vy,(p.x<0||p.x>W)&&(p.vx*=-1),(p.y<0||p.y>H)&&(p.vy*=-1)}for(var i=0;i<pts.length;i++)for(var j=i+1;j<pts.length;j++){var a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.sqrt(dx*dx+dy*dy);d<120&&(ctx.strokeStyle="rgba(63,232,232,"+(1-d/120)*.35+")",ctx.lineWidth=1,ctx.beginPath(),ctx.moveTo(a.x,a.y),ctx.lineTo(b.x,b.y),ctx.stroke())}for(var i=0;i<pts.length;i++)ctx.beginPath(),ctx.arc(pts[i].x,pts[i].y,1.6,0,Math.PI*2),ctx.fillStyle="rgba(63,232,232,.7)",ctx.fill();requestAnimationFrame(tick)}window.addEventListener("resize",resize),resize(),window.matchMedia("(prefers-reduced-motion: reduce)").matches||requestAnimationFrame(tick);var DISC_LABELS={electrical:"\u26A1 Electrical",mechanical:"\u2699 Mechanical",hvac:"\u2744 HVAC",automation:"\uD83D\uDD0C Automation",civil:"\uD83C\uDFD7 Civil",solar:"\u2600 Solar",process:"\u2697 Process",pm:"\uD83D\uDCCA Project Management",general:"\uD83D\uDCCA General"};function discLabel(c){var tag=c.querySelector(".nt-card-tag");return DISC_LABELS[c.getAttribute("data-disc")]||(tag?tag.textContent.trim():"Other")} var cards=document.querySelectorAll("#postsGrid .nt-card"),discSet=new Set;cards.forEach(function(c){discSet.add(discLabel(c))});function countUp(el,target,dur){var start=null;function step(ts){start||(start=ts);var p=Math.min((ts-start)/dur,1);el.textContent=Math.floor(p*target),p<1?requestAnimationFrame(step):el.textContent=target}requestAnimationFrame(step)}countUp(document.getElementById("statPosts"),cards.length,900),countUp(document.getElementById("statDisc"),discSet.size,900),(function(){
  var counts={},order=[];
  cards.forEach(function(c){var label=discLabel(c);if(label){c.setAttribute("data-cat",label);if(!(label in counts))order.push(label);counts[label]=(counts[label]||0)+1}});
  order.sort(function(a,b){return counts[b]-counts[a]});
  var bar2=document.getElementById("filterBar"),status=document.getElementById("filterStatus");
  var search=document.getElementById("postSearch"),moreBtn=document.getElementById("showMorePosts"),empty=document.getElementById("postsEmpty");
  if(!bar2)return;
  var PAGE=24,activeFilter="__all__",query="",shownLimit=PAGE;
  function makePill(label,count,isAll){
    var pill=document.createElement("button");pill.type="button";
    pill.className="filter-pill"+(isAll?" active":"");
    pill.setAttribute("data-filter",isAll?"__all__":label);
    pill.setAttribute("aria-pressed",isAll?"true":"false");
    pill.innerHTML=(isAll?"All":label)+' <span class="fp-count">'+count+"</span>";
    return pill;
  }
  bar2.appendChild(makePill("All",cards.length,true));
  order.forEach(function(label){bar2.appendChild(makePill(label,counts[label],false))});
  function cardText(c){
    if(!c._searchText){
      var name=c.querySelector(".nt-card-name"),desc=c.querySelector(".nt-card-desc"),tag=c.querySelector(".nt-card-tag");
      c._searchText=((name?name.textContent:"")+" "+(desc?desc.textContent:"")+" "+(tag?tag.textContent:"")+" "+(c.getAttribute("data-cat")||"")).toLowerCase();
    }
    return c._searchText;
  }
  function matches(c){
    if(activeFilter!=="__all__"&&c.getAttribute("data-cat")!==activeFilter)return false;
    if(!query)return true;
    var text=cardText(c);
    return query.split(/\s+/).every(function(word){return text.indexOf(word)>-1});
  }
  function render(){
    var matching=[];
    cards.forEach(function(c){if(matches(c))matching.push(c)});
    var visible=Math.min(shownLimit,matching.length);
    cards.forEach(function(c){c.classList.add("fp-hidden")});
    matching.slice(0,visible).forEach(function(c){c.classList.remove("fp-hidden");c.classList.add("revealed")});
    if(status){
      var base=activeFilter==="__all__"?"all "+cards.length+" posts":matching.length+" of "+cards.length+" posts — "+activeFilter.replace(/^[^\w]*\s*/,"");
      status.textContent="Showing "+visible+" of "+(query?matching.length+" matching posts":base)+(query&&activeFilter!=="__all__"?" in "+activeFilter.replace(/^[^\w]*\s*/,""):"");
      if(!query&&activeFilter==="__all__")status.textContent="Showing "+visible+" of "+cards.length+" posts";
    }
    if(moreBtn){
      var remaining=matching.length-visible;
      moreBtn.hidden=remaining<=0;
      if(remaining>0)moreBtn.textContent="Show more posts ("+remaining+" more)";
    }
    if(empty)empty.hidden=matching.length!==0;
    Array.prototype.forEach.call(bar2.children,function(p){
      var on=p.getAttribute("data-filter")===activeFilter;
      p.classList.toggle("active",on);p.setAttribute("aria-pressed",on?"true":"false");
    });
  }
  bar2.addEventListener("click",function(e){
    var pill=e.target.closest(".filter-pill");if(!pill)return;
    activeFilter=pill.getAttribute("data-filter");shownLimit=PAGE;render();
  });
  if(search)search.addEventListener("input",function(){
    query=search.value.trim().toLowerCase();shownLimit=PAGE;render();
  });
  if(moreBtn)moreBtn.addEventListener("click",function(){shownLimit+=PAGE;render()});
  render();
})();
var revealTargets=document.querySelectorAll(".nt-card, .cta-strip");if("IntersectionObserver"in window){var io=new IntersectionObserver(function(entries){entries.forEach(function(entry,idx){if(entry.isIntersecting){var el=entry.target,delay=idx*70;setTimeout(function(){el.classList.add("revealed")},delay),io.unobserve(el)}})},{threshold:.15});revealTargets.forEach(function(el){io.observe(el)})}else revealTargets.forEach(function(el){el.classList.add("revealed")});setTimeout(function(){revealTargets.forEach(function(el){el.classList.add("revealed")})},1500);window.matchMedia("(hover: hover) and (pointer: fine)").matches&&cards.forEach(function(card){card.addEventListener("mousemove",function(e){var r=card.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,rx=(y/r.height-.5)*-6,ry=(x/r.width-.5)*6;card.style.transform="perspective(600px) rotateX("+rx+"deg) rotateY("+ry+"deg) translateY(-2px)"}),card.addEventListener("mouseleave",function(){card.style.transform=""})})})();
