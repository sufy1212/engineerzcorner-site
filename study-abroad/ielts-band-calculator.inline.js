(function(){
var bc=document.getElementById("saBarcodeFooter");
if(bc){for(var i=0;i<40;i++){var b=document.createElement("span");b.style.height=(4+Math.random()*14)+"px";b.style.opacity=.3+Math.random()*.6;bc.appendChild(b);}}
function el(id){return document.getElementById(id);}
function val(id){return parseFloat(el(id).value)||0;}
function band(n){return n.toFixed(1);}
function overall(avg){return Math.floor(avg*2+0.5)/2;}
function calc(){
  var names=["Listening","Reading","Writing","Speaking"];
  var scores=[val("ibListening"),val("ibReading"),val("ibWriting"),val("ibSpeaking")];
  var target=val("ibTarget"), minimum=val("ibMin");
  var total=scores.reduce(function(a,b){return a+b;},0);
  var avg=total/4, result=overall(avg);
  var low=Math.min.apply(null,scores);
  var lowNames=names.filter(function(n,i){return scores[i]===low;}).join(", ");
  el("ibOverall").textContent=band(result);
  el("ibTotal").textContent=total.toFixed(1);
  el("ibAverage").textContent=avg.toFixed(3).replace(/0+$/,"").replace(/\.$/,".0");
  el("ibLowest").textContent=lowNames+" ("+band(low)+")";
  var below=names.filter(function(n,i){return scores[i]<minimum;});
  el("ibMinCheck").textContent=below.length?("Below "+band(minimum)+": "+below.join(", ")):("All four sections are at least "+band(minimum));
  if(result>=target){
    el("ibGap").textContent="Target reached";
    el("ibAdvice").textContent="Your overall band meets the target you selected. Still check the each-section minimum for your university or visa route.";
  }else{
    var neededTotal=Math.max(0,(target-0.25)*4-total);
    var halfSteps=Math.ceil(neededTotal/0.5-1e-9);
    el("ibGap").textContent=halfSteps+" half-band step"+(halfSteps===1?"":"s")+" across your sections";
    el("ibAdvice").textContent="You need "+neededTotal.toFixed(1)+" more band points in total to reach overall "+band(target)+". That can come from one section or be spread across sections, as long as no section goes above 9.0. Improving your lowest section also helps if a minimum band applies.";
  }
}
["ibListening","ibReading","ibWriting","ibSpeaking","ibTarget","ibMin"].forEach(function(id){
  el(id).addEventListener("input",calc);el(id).addEventListener("change",calc);
});
calc();
})();
