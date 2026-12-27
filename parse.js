/* citește textul unui bon (format Lidl: cantitate x preț, apoi produs și valoare) */
function parseBon(text){
 var num=function(s){return parseFloat(s.replace(",","."))},p=[],total=0,q=null,done=false,date="";
 var M={ian:1,feb:2,mar:3,apr:4,mai:5,iun:6,iul:7,aug:8,sep:9,oct:10,noi:11,dec:12},z=function(n){return String(n).padStart(2,"0")};
 var d=text.match(/(\d{1,2})\s+(ian|feb|mar|apr|mai|iun|iul|aug|sep|oct|noi|dec)[a-z]*\.?\s+(20\d\d)/i);
 if(d)date=d[3]+"-"+z(M[d[2].toLowerCase()])+"-"+z(d[1]);
 else if((d=text.match(/(\d\d)[.\/](\d\d)[.\/](20\d\d)/)))date=d[3]+"-"+d[2]+"-"+d[1];
 text.split("\n").forEach(function(l){
  l=l.trim();var m;
  if((m=l.match(/^(?:sub)?total(?!\s*tva)\D*(\d+[,.]\d\d)/i))){total=num(m[1]);done=true;return}
  if(done)return;
  if((m=l.match(/(\d+[,.]\d{3})\s*(BUC|KG)\s*[x×*]\s*(\d+[,.]\d\d)/i))){q={q:num(m[1]),u:m[2].toUpperCase()};return}
  if((m=l.match(/^(.*?[A-Za-zĂÂÎȘȚăâîșț].*?)\s+(-\s?)?(\d+[,.]\d\d)(-)?\s*[A-E8]?$/))){
   var v=num(m[3]);
   if(m[2]||m[4]){if(p.length)p[p.length-1].l=Math.round((p[p.length-1].l-v)*100)/100;return}
   if(!q){if(!/\s[A-E]$/.test(l))return;q={q:1,u:"BUC"}} /* magazine fără rând separat de cantitate */
   var w=m[1].match(/(\d+(?:[,.]\d+)?)\s*(kg|g)\b/i),kg=q.u==="KG"?q.q:w?q.q*num(w[1])/(w[2].toLowerCase()==="g"?1000:1):0;
   p.push({n:m[1].trim(),q:q.q,u:q.u,kg:kg,l:v});q=null}
 });
 return {p:p,total:total,date:date};
}
