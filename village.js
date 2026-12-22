(function () {
  'use strict';

  const rand  = (a, b) => Math.random() * (b - a) + a;

  /* ── VILLAGE ──
     Pinned to the bottom of the screen on every page. It lives in a shadow root,
     so its ids and styles never clash with the rest of the site. */
  const host = document.createElement('div');
  host.className = 'village';
  host.setAttribute('aria-hidden', 'true');
  document.body.appendChild(host);
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
:host>svg{position:absolute;left:50%;bottom:0;height:100%;aspect-ratio:680/268;transform:translateX(-50%);overflow:visible}
.move{will-change:transform}
</style>
<svg viewBox="0 0 680 268" xmlns="http://www.w3.org/2000/svg" role="img">
<defs><radialGradient id="glow"><stop offset="0" stop-color="#ffd84d" stop-opacity=".75"/><stop offset=".45" stop-color="#ffd84d" stop-opacity=".26"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></radialGradient>
<linearGradient id="robe" x1="0" x2="1" y1="0" y2=".15"><stop offset="0" stop-color="#3d5066"/><stop offset=".3" stop-color="#263f59"/><stop offset=".75" stop-color="#1c3047"/><stop offset="1" stop-color="#34536f"/></linearGradient>
<linearGradient id="hood" x1="0" x2="1" y1=".6" y2="0"><stop offset="0" stop-color="#46586b"/><stop offset=".35" stop-color="#29435e"/><stop offset="1" stop-color="#3b5c7b"/></linearGradient>
<linearGradient id="inner" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#14233a"/><stop offset="1" stop-color="#1a2d47"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d141b" stop-opacity="0"/><stop offset="1" stop-color="#1e3a56"/></linearGradient>
<radialGradient id="mglow"><stop offset="0" stop-color="#fff3c9" stop-opacity=".8"/><stop offset=".16" stop-color="#fbeab5" stop-opacity=".55"/><stop offset=".32" stop-color="#d9dcc4" stop-opacity=".26"/><stop offset=".55" stop-color="#a9c0d2" stop-opacity=".09"/><stop offset=".8" stop-color="#8fb0d0" stop-opacity=".025"/><stop offset="1" stop-color="#7fa6cc" stop-opacity="0"/></radialGradient>
<radialGradient id="mdisc" cx=".42" cy=".4" r=".65"><stop offset="0" stop-color="#fffdf0"/><stop offset=".65" stop-color="#fdf2c8"/><stop offset="1" stop-color="#f0dc9c"/></radialGradient>
<radialGradient id="mlight" gradientUnits="userSpaceOnUse" cx="586" cy="62" r="430"><stop offset="0" stop-color="#c5dcf2" stop-opacity=".34"/><stop offset=".4" stop-color="#a5c6e6" stop-opacity=".2"/><stop offset="1" stop-color="#8fb4d8" stop-opacity="0"/></radialGradient>
<mask id="town" maskUnits="userSpaceOnUse" x="-1200" y="0" width="3080" height="252" style="mask-type:alpha"><use href="#t1"/><use href="#t2"/><use href="#t3"/><use href="#t4"/><use href="#t5"/></mask><radialGradient id="pool"><stop offset="0" stop-color="#ffd97a" stop-opacity=".5"/><stop offset=".45" stop-color="#f3c869" stop-opacity=".22"/><stop offset="1" stop-color="#f3c869" stop-opacity="0"/></radialGradient><radialGradient id="soft"><stop offset="0" stop-color="#a9c0d6" stop-opacity="1"/><stop offset=".5" stop-color="#a9c0d6" stop-opacity=".45"/><stop offset="1" stop-color="#a9c0d6" stop-opacity="0"/></radialGradient><radialGradient id="mground"><stop offset="0" stop-color="#a9c8e6" stop-opacity=".26"/><stop offset="1" stop-color="#a9c8e6" stop-opacity="0"/></radialGradient></defs>
<rect x="-1200" width="3080" height="252" fill="url(#sky)"/>
<g fill="#cfdcec" opacity=".75"><circle cx="40" cy="40" r="1"/><circle cx="96" cy="70" r="1.2"/><circle cx="168" cy="28" r=".9"/><circle cx="226" cy="74" r="1"/><circle cx="284" cy="34" r="1.1"/><circle cx="408" cy="40" r="1.2"/><circle cx="462" cy="76" r=".9"/><circle cx="506" cy="26" r="1"/><circle cx="654" cy="104" r="1"/></g>
<circle id="moonglow" cx="586" cy="62" r="145" fill="url(#mglow)"/><circle cx="586" cy="62" r="23" fill="url(#mdisc)"/><g fill="#dcc98e" opacity=".38"><circle cx="578" cy="55" r="4.500"/><circle cx="593" cy="70" r="5.500"/><circle cx="596" cy="54" r="2.500"/><circle cx="580" cy="73" r="2.500"/><circle cx="587" cy="62" r="1.500"/></g>
<g id="t1"><path d="M-1200 252V150C-1099 150 -1061 172 -960 172C-851 172 -809 146 -700 146C-603 146 -567 170 -470 170C-378 170 -342 150 -250 150C-170 150 -140 170 -60 170C31 170 66 140 157 140C230 140 257 168 330 168C438 168 478 134 586 134C676 134 710 166 800 166C888 166 922 146 1010 146C1102 146 1138 170 1230 170C1343 170 1387 144 1500 144C1660 144 1720 168 1880 168V252Z" fill="#1f3c59"/>
<g fill="#2a4a69"><path d="M128 146V112H138V104H146V94H156V112H166V104H176V112H186V146Z"/><path d="M125 112L133 92L141 112Z"/><path d="M143 95L151 70L159 95Z"/><path d="M173 112L181 90L189 112Z"/></g>
<g fill="#e9c274" opacity=".75"><rect x="149" y="100" width="3" height="5" rx="1.5"/><rect x="132" y="119" width="3" height="5" rx="1.5"/><rect x="156" y="122" width="3" height="5" rx="1.5"/><rect x="179" y="119" width="3" height="5" rx="1.5"/></g>
</g><g id="mist" fill="url(#soft)"><ellipse cx="60" cy="184" rx="330" ry="22" opacity=".16"/><ellipse cx="560" cy="180" rx="380" ry="22" opacity=".14"/><ellipse cx="-420" cy="184" rx="300" ry="20" opacity=".13"/><ellipse cx="1060" cy="184" rx="320" ry="20" opacity=".13"/></g>
<path id="t2" d="M-1200 252V206C-1074 206 -1026 190 -900 190C-782 190 -738 212 -620 212C-507 212 -463 192 -350 192C-258 192 -222 212 -130 212C-50 212 -20 194 60 194C161 194 199 212 300 212C409 212 451 194 560 194C644 194 676 212 760 212C852 212 888 192 980 192C1093 192 1137 212 1250 212C1380 212 1430 190 1560 190C1694 190 1746 208 1880 208V252Z" fill="#19324b"/>
<g id="t3"><g fill="#2b4866"><rect x="326" y="88" width="28" height="50"/><rect x="300" y="132" width="80" height="118"/><rect x="268" y="150" width="32" height="100"/><rect x="380" y="142" width="32" height="108"/></g>
<path d="M300 130H380" stroke="#2b4866" stroke-width="7" stroke-dasharray="8 4"/>
<g fill="#3a5b7d"><rect x="347" y="88" width="7" height="42"/><rect x="292" y="150" width="8" height="100"/><rect x="404" y="142" width="8" height="108"/></g>
<g fill="#1a3049"><path d="M320 90Q334 72 340 44Q346 72 360 90Z"/><path d="M262 152Q278 134 284 108Q290 134 306 152Z"/><path d="M374 144Q390 126 396 98Q402 126 418 144Z"/></g>
</g><g id="t4"><rect x="232" y="202" width="216" height="48" fill="#233e5a"/><path d="M248 200H432" stroke="#233e5a" stroke-width="7" stroke-dasharray="9 5"/>
<g fill="#2b4866"><rect x="220" y="184" width="28" height="66"/><rect x="432" y="184" width="28" height="66"/></g><g fill="#3a5b7d"><rect x="242" y="184" width="6" height="66"/><rect x="454" y="184" width="6" height="66"/></g>
<g fill="#1a3049"><path d="M214 186Q229 170 234 148Q239 170 254 186Z"/><path d="M426 186Q441 170 446 148Q451 170 466 186Z"/></g>
</g><path d="M322 250V228Q340 206 358 228V250Z" fill="#0d1a28"/><path d="M328 250V231Q340 215 352 231V250Z" fill="#6b4a2c"/>
<g id="t5"><g fill="#294766"><rect x="-52" y="200" width="44" height="50"/><rect x="-116" y="182" width="54" height="68"/><rect x="-240" y="200" width="46" height="50"/><rect x="-300" y="188" width="50" height="62"/><rect x="700" y="199" width="46" height="51"/><rect x="760" y="182" width="54" height="68"/><rect x="884" y="202" width="44" height="48"/><rect x="940" y="190" width="50" height="60"/><rect x="14" y="200" width="44" height="50"/><rect x="66" y="184" width="50" height="66"/><rect x="496" y="198" width="44" height="52"/><rect x="550" y="180" width="52" height="70"/><rect x="612" y="202" width="50" height="48"/></g>
<g fill="#0f2135"><path d="M-58 203Q-39 188 -30 174Q-21 188 -2 203Z"/><path d="M-122 185Q-100 170 -89 146Q-78 170 -56 185Z"/><path d="M-246 203Q-226 188 -217 172Q-208 188 -188 203Z"/><path d="M-306 191Q-285 176 -275 156Q-265 176 -244 191Z"/><path d="M694 202Q714 187 723 172Q732 187 752 202Z"/><path d="M754 185Q776 170 787 148Q798 170 820 185Z"/><path d="M878 205Q897 190 906 178Q915 190 934 205Z"/><path d="M934 193Q955 178 965 158Q975 178 996 193Z"/><rect x="99" y="154" width="10" height="22"/><rect x="586" y="150" width="10" height="22"/><path d="M8 203Q28 190 36 174Q44 190 64 203Z"/><path d="M60 187Q82 172 91 150Q100 172 122 187Z"/><path d="M490 201Q510 188 518 170Q526 188 546 201Z"/><path d="M544 183Q567 168 576 144Q585 168 608 183Z"/><path d="M606 205Q628 194 637 176Q646 194 668 205Z"/></g>
</g><rect x="-1200" width="3080" height="252" fill="url(#mlight)" mask="url(#town)"/>
<path d="M322 250V228Q340 206 358 228V250Z" fill="#0d1a28"/><path d="M328 250V231Q340 215 352 231V250Z" fill="#6b4a2c"/>
<g fill="#0d1a28"><path d="M-36 250V236Q-30 228 -24 236V250Z"/><path d="M-95 250V236Q-89 228 -83 236V250Z"/><path d="M-223 250V236Q-217 228 -211 236V250Z"/><path d="M-281 250V236Q-275 228 -269 236V250Z"/><path d="M717 250V236Q723 228 729 236V250Z"/><path d="M781 250V236Q787 228 793 236V250Z"/><path d="M900 250V236Q906 228 912 236V250Z"/><path d="M959 250V236Q965 228 971 236V250Z"/><path d="M30 250V237Q36 229 42 237V250Z"/><path d="M95 250V228Q102 219 109 228V250Z"/><path d="M512 250V237Q518 229 524 237V250Z"/><path d="M581 250V227Q588 218 595 227V250Z"/><path d="M631 250V238Q637 230 643 238V250Z"/></g>
<rect x="-1200" y="250" width="3080" height="24" fill="#0a131e"/><ellipse cx="575" cy="252" rx="230" ry="17" fill="url(#mground)" clip-path="inset(50% 0 0 0)"/>
<ellipse cx="478" cy="255" rx="42" ry="5" fill="url(#pool)"/>
<rect x="476.5" y="212" width="3" height="39" fill="#3d5268"/><g fill="#ffd97a"><circle cx="478" cy="208" r="24" fill="url(#glow)" opacity=".7"/><circle cx="478" cy="208" r="4.5"/></g>
</svg>
<svg class="move" viewBox="0 0 680 268" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<g fill="url(#soft)"><circle class="sm" cx="104" cy="152" r="9"/><circle class="sm" cx="104" cy="152" r="8"/><circle class="sm" cx="591" cy="148" r="9"/><circle class="sm" cx="591" cy="148" r="8"/></g>
<path id="flag" fill="#9c4450"/>
<g fill="#efc56c"><path id="d340" opacity="0" d="M328 250V231Q340 215 352 231V250Z"/><path id="d102" opacity="0" d="M95 250V228Q102 219 109 228V250Z"/><path id="d588" opacity="0" d="M581 250V227Q588 218 595 227V250Z"/></g>
<g id="wins"></g>
<ellipse id="mpool" rx="32" ry="4.5" fill="url(#pool)"/><ellipse id="kpool" rx="26" ry="4" fill="url(#pool)"/>
<g id="cat" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#566e88"><path id="cl0" stroke-width="2.3"/><path id="cl1" stroke-width="2.3"/></g><g stroke="#6d86a0"><path id="ctail" stroke-width="2.2"/><path id="cbody" stroke-width="8"/><path id="cneck" stroke-width="5.6"/><path id="cl2" stroke-width="2.5"/><path id="cl3" stroke-width="2.5"/></g><g fill="#6d86a0"><circle id="chaunch"/><path id="cears" stroke="#6d86a0" stroke-width=".8"/><ellipse id="chead" rx="4.5" ry="3.9"/><ellipse id="cmuz" rx="1.9" ry="1.5"/></g><g fill="#ffe066"><ellipse id="ce0"/><ellipse id="ce1"/></g></g>
<g id="knight"><g fill="#4b6786"><rect class="kl" x="-4" y="-16" width="4.5" height="16" rx="2"/><rect class="kl" x="1" y="-16" width="4.5" height="16" rx="2"/></g><path id="cape" fill="#8c3d48"/><rect x="-5" y="-34" width="11" height="21" rx="4" fill="#6885a3"/><rect x="-5" y="-20" width="11" height="2.500" fill="#6b4a2c"/><path d="M-6 -35V-41Q-5 -48 1 -48Q7 -48 8 -41V-35Q1 -31 -6 -35Z" fill="#8ba7c2"/><rect x="1" y="-42" width="7" height="2.200" rx="1" fill="#142130"/><path d="M1 -47Q-2 -56 -10 -53Q-4 -50 -3 -45Z" fill="#a84a55"/><rect x="2" y="-29" width="12" height="3.500" rx="1.700" fill="#8ba7c2"/><g id="klamp"><circle cx="14" cy="-19" r="17" fill="url(#glow)" opacity=".75"/><path d="M14 -28V-24" stroke="#4b637c" stroke-width="1"/><rect x="11.500" y="-24" width="5" height="8" rx="2" fill="#ffd97a"/></g></g>
<svg x="126" y="190" width="70" height="70" viewBox="-80 10 460 460" overflow="visible"><ellipse cx="200" cy="449" rx="128" ry="9" fill="#050a10" opacity=".55"/>
<g fill="#4a5f76"><rect x="319" y="140" width="11" height="308" rx="5.500"/></g><rect x="313" y="122" width="23" height="23" rx="6" fill="#d9b843"/>
<g fill="#101d30"><rect x="140" y="426" width="50" height="22" rx="10"/><rect x="210" y="426" width="50" height="22" rx="10"/></g>
<path d="M134 196C116 250 104 340 98 428Q200 446 302 428C296 340 284 250 266 196Z" fill="url(#robe)"/>
<path d="M134 196C116 250 104 340 98 428Q118 432 138 434C142 350 148 270 164 206Z" fill="#14243a" opacity=".6"/>
<path d="M266 196C284 250 296 340 302 428Q282 432 262 434C258 350 252 270 236 206Z" fill="#14243a" opacity=".6"/>
<path d="M200 226V437" stroke="#14243a" stroke-width="3" opacity=".6"/>
<path d="M258 222C284 226 304 238 322 252L314 284C290 284 268 276 252 262Z" fill="#2f4d69"/><circle cx="324" cy="267" r="13" fill="#16263b"/>
<path d="M142 214C108 214 66 222 40 230L42 254C74 266 112 272 146 266Z" fill="#3a5068"/><circle cx="34" cy="241" r="13" fill="#16263b"/>
<path d="M200 28C146 30 106 76 106 138C106 170 114 194 128 212H272C286 194 294 170 294 138C294 76 254 30 200 28Z" fill="url(#hood)"/>
<path d="M200 48C156 48 126 86 126 134C126 176 158 206 200 208C242 206 274 176 274 134C274 86 244 48 200 48Z" fill="url(#inner)"/>
<ellipse cx="200" cy="146" rx="60" ry="53" fill="#0a1119"/>
<g id="eyes" fill="#ffd84d"><rect x="173" y="135" width="15" height="13" rx="4"/><rect x="212" y="135" width="15" height="13" rx="4"/></g>
<rect x="189" y="203" width="22" height="22" rx="6" fill="#e6c348"/>
<g id="lantern"><circle id="halo" cx="30" cy="308" r="98" fill="url(#glow)"/><path d="M14 272Q14 242 31 242Q46 242 46 272" fill="none" stroke="#4b637c" stroke-width="5"/>
<rect x="-1" y="268" width="62" height="13" rx="5" fill="#4b637c"/><rect x="4" y="279" width="52" height="64" rx="6" fill="#2c4056"/>
<g fill="#ffdf6b"><rect x="10" y="285" width="18" height="24" rx="3"/><rect x="32" y="285" width="18" height="24" rx="3"/><rect x="10" y="313" width="18" height="24" rx="3"/><rect x="32" y="313" width="18" height="24" rx="3"/></g><rect x="0" y="341" width="60" height="9" rx="4" fill="#4b637c"/></g></svg>
</svg>`;

  function startVillage() {
const $=s=>root.getElementById(s),NS='http://www.w3.org/2000/svg';
const P=[[333,98,14,20],[307,146,18,25],[331,146,18,25],[355,146,18,25],[277,164,14,20],[389,158,14,20],[227,196,14,20],[439,196,14,20],[20,209,13,17],[39,209,13,17],[73,194,14,19],[95,194,14,19],[73,222,14,18],[502,207,13,17],[521,207,13,17],[557,190,15,21],[580,190,15,21],[557,220,14,18],[618,211,13,17],[640,211,13,17],[-46,209,13,17],[-27,209,13,17],[-110,191,13,17],[-81,191,13,17],[-234,209,13,17],[-213,209,13,17],[-294,197,13,17],[-269,197,13,17],[706,208,13,17],[727,208,13,17],[766,191,13,17],[795,191,13,17],[890,211,13,17],[909,211,13,17],[946,199,13,17],[971,199,13,17]];
const C={
wizard:'<path d="M7 2L11 11H3Z" fill="#46377d"/><rect x="1.5" y="10" width="11" height="1.8" rx=".9" fill="#372b66"/><circle cx="7" cy="13" r="2.6" fill="#d9a67e"/><path d="M4.4 13.5Q7 21 9.6 13.5Z" fill="#f4f1e8"/><path d="M2 20Q3 16 5 16L7 19L9 16Q11 16 12 20Z" fill="#46377d"/>',
ghost:'<path d="M2.5 20V11Q3 5 7 5Q11 5 11.5 11V20Q10 17.5 8.5 19.5Q7 17.5 5.500 19.5Q4 17.5 2.500 20Z" fill="#f7fbff"/><circle cx="5.5" cy="11" r="1.1" fill="#1c2a3c"/><circle cx="8.7" cy="11" r="1.1" fill="#1c2a3c"/><ellipse cx="7" cy="14" rx="1" ry="1.3" fill="#1c2a3c"/>',
cat:'<path d="M2.5 20V8L5 10H9L11.5 8V20Z" fill="#1a2233"/><circle cx="5.3" cy="13" r="1.1" fill="#7fe09a"/><circle cx="8.7" cy="13" r="1.1" fill="#7fe09a"/>',
knight:'<path d="M3 17V10Q3 6 7 6Q11 6 11 10V17Z" fill="#6f879f"/><rect x="4" y="10.5" width="6" height="1.6" fill="#142130"/><path d="M7 6Q8 2 12 4Q9 4.5 8 7Z" fill="#a84a55"/><path d="M1.5 20Q2 16.5 7 16.5Q12 16.5 12.5 20Z" fill="#4b6786"/>',
queen:'<path d="M3.5 8L4 4L5.7 6L7 3L8.3 6L10 4L10.5 8Z" fill="#b9771c"/><path d="M3 18V10Q3 7.5 7 7.5Q11 7.5 11 10V18Z" fill="#6b3428"/><circle cx="7" cy="11.5" r="2.8" fill="#e2b48d"/><path d="M2 20Q3 15.5 7 15.5Q11 15.5 12 20Z" fill="#8c3d58"/>'};
const names=Object.keys(C),dark=[4,9,12,14,17,19,20,23,27,29,30,34],arch=(x,y,w,h)=>`M${x} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V${y+h}Z`;
const W=P.map(([x,y,w,h],i)=>{const g=document.createElementNS(NS,'g');
g.innerHTML=`<path d="${arch(x,y,w,h)}" fill="#122236"/><g><path d="${arch(x-3,y-3,w+6,h+6)}" fill="#f3c869" opacity=".12"/><path d="${arch(x,y,w,h)}" fill="#efc56c"/></g><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 14 20" preserveAspectRatio="xMidYMax meet"><g></g></svg>`;
$('wins').appendChild(g);const on=!dark.includes(i);return{x:x+w/2,lit:g.children[1],who:g.children[2].firstChild,on,l:+on,up:false,h:1,u:0,busy:false}});
const smoke=[...root.querySelectorAll('.sm')],S=Math.sin,T=Math.PI*2;
const put=(e,k,v)=>{v=String(v);const c=e._c||(e._c={});if(c[k]!==v){c[k]=v;e.setAttribute(k,v)}};
// a trip = [[time, x], ...]: enter somewhere, maybe stop, leave somewhere
const DOORS={102:.5,340:.62,588:.5};
const trip=(t,from,stops,to,v=28)=>{const k=[[t,from]];let x=from;const go=n=>{t+=Math.abs(n-x)/v;x=n;k.push([t,x])};
 for(const[p,w]of stops)if(Math.abs(p-x)>25&&Math.abs(p-to)>25){go(p);t+=w;k.push([t,x])}go(to);return k};
let live=false;
let KT=[trip(0,340,[[395,8]],720),trip(29,102,[[240,6]],340),trip(52,588,[[500,6]],-40),trip(86,720,[],588)];
let CT=[[[0,560],[4.4,430],[26,430],[31,280],[46,280],[61,720]],[[90.6,720],[96,560]]];
const path=(p,t,tu=.35)=>{let i=1;while(i<p.length-1&&t>=p[i][0])i++;const dir=n=>{while(n>1&&p[n][1]===p[n-1][1])n--;return Math.sign(p[n][1]-p[n-1][1])||1};
 const[a,x]=p[i-1],[b,y]=p[i],D=b-a,q=t-a,stop=x===y,r=.35,d=dir(i);
 if(stop){const back=i<p.length-1&&dir(i+1)!==d,u=back?Math.max(0,Math.min(1,(q-D+tu)/tu)):0; // u: how far through the turn
  return{x,d:d*Math.cos(Math.PI*u),m:0,turn:Math.sin(Math.PI*u),sit:Math.max(0,Math.min(1,q/1.1,(D-(back?tu:0)-q)/1.1))}}
 const g=q<r?q*q/(2*r):q>D-r?D-r-(D-q)**2/(2*r):q-r/2;
 return{x:x+(y-x)*g/(D-r),d,m:Math.min(1,q/r,(D-q)/r),turn:0,sit:0}};
const legs=(q,y,x,a,t,p)=>root.querySelectorAll(q).forEach((e,i)=>put(e,'transform',`rotate(${(a*S(t*T/p+(i%2)*Math.PI)).toFixed(1)} ${x[i]} ${y})`));
// every idle motion repeats within 96 s, so the scene can loop cleanly
const CV=16,CT_=.8,DU=.62; // cat speed, step time, share of a step with the paw on the ground
function drawCat(c,t){
 const s=c.sit*c.sit*(3-2*c.sit),mix=(a,b)=>a+(b-a)*s,d=c.d,side=Math.sqrt(Math.max(0,1-d*d)),X=x=>x*d,n=v=>v.toFixed(2),ph=t/CT_;
 const bob=.35*c.m*S(ph*T*2),breath=.25*S(t*T/3.2)*s;
 const hx=mix(-8,-4.5),hy=mix(-11,-6)+bob,sx=mix(7,3.6),sy=mix(-11.4,-12.8)-bob*.6-breath;
 // body: spine from hips to shoulders
 put($('cbody'),'d',`M${n(X(hx))} ${n(hy)}Q${n(X((hx+sx)/2-mix(0,1.5)))} ${n((hy+sy)/2+mix(.7,-1.2))} ${n(X(sx))} ${n(sy)}`);
 put($('chaunch'),'cx',n(X(hx+mix(0,.4))));put($('chaunch'),'cy',n(hy+mix(.4,.7)));put($('chaunch'),'r',n(mix(4.4,5.3)));
 // legs: hind-far, front-far, hind-near, front-near, stepping one after another like a real cat
 [[0,-1,.5],[1,-1,.75],[0,1,0],[1,1,.25]].forEach(([front,z,o],i)=>{
  const p=((ph+o)%1+1)%1,st=CV*DU*CT_,w=p<DU?0:(p-DU)/(1-DU),e=w*w*(3-2*w);
  const step=(p<DU?st/2-st*p/DU:-st/2+st*e)*c.m,lift=(w?S(Math.PI*w):0)*(2.4*c.m+1.3*c.turn);
  const jx=front?sx+.3:hx-.6,jy=front?sy+3:hy+1.6,fx=(front?mix(7.4,5):mix(-8.4,.6))+z*.5*(1-s*front*.4)+step,fy=-1.1-lift;
  const L=front?4.45:4.75,dx=fx-jx,dy=fy-jy,D=Math.min(2*L-.01,Math.hypot(dx,dy)),k=Math.sqrt(L*L-D*D/4),mx=jx+dx/2,my=jy+dy/2,H=Math.hypot(dx,dy)||1;
  const ex=mx-dy/H*k,ey=my+dx/H*k,zz=z*2.1*side,q=ex<mx?1:-1; // elbow and hock both bend backwards
  const kx=q>0?ex:2*mx-ex,ky=q>0?ey:2*my-ey;
  put($('cl'+i),'d',`M${n(X(jx)+zz)} ${n(jy)}L${n(X(kx)+zz)} ${n(Math.min(ky,-1.2))}L${n(X(fx)+zz)} ${n(fy)}l${n(d*1.1)} 0`)});
 // head: turns towards you now and then while sitting
 const look=s*Math.max(0,S(t*T/9))*.85,hd=d*(1-look),hX=X(mix(13.6,6.2)),hY=mix(-18,-21.2)+bob*.5-breath-.5*c.m*S(ph*T*2+1),f=Math.asin(Math.max(-1,Math.min(1,hd)));
 put($('cneck'),'d',`M${n(X(sx))} ${n(sy-.5)}L${n(hX-hd*1.2)} ${n(hY+1.2)}`);
 put($('chead'),'cx',n(hX));put($('chead'),'cy',n(hY));put($('cmuz'),'cx',n(hX+3.4*Math.sin(f)));put($('cmuz'),'cy',n(hY+1.3));
 put($('cears'),'d',[-1,1].map(k=>{const x=hX-1.1*hd+2.7*Math.sin(f+k*1.15)*(1-.25*Math.abs(hd));return`M${n(x-1.7)} ${n(hY-2.4)}L${n(x+k*.5*Math.cos(f))} ${n(hY-7)}L${n(x+1.7)} ${n(hY-2.4)}Z`}).join(''));
 const bl=t%4.6>4.4?.15:1;
 [-1,1].forEach((k,i)=>{const a=f+k*.5,v=Math.cos(a);put($('ce'+i),'cx',n(hX+3.7*Math.sin(a)));put($('ce'+i),'cy',n(hY-.5));put($('ce'+i),'rx',n(Math.max(0,Math.min(1,v*1.5))));put($('ce'+i),'ry',n(1.05*bl));put($('ce'+i),'opacity',v>.12?1:0)});
 // tail: held up and swaying on a walk, curled on the ground when sitting
 const sw=S(t*T/2.4),tw=S(t*T/3.1)*Math.max(0,S(t*T/7));
 put($('ctail'),'d',`M${n(X(mix(-11.4,-8.6)))} ${n(mix(-12.4,-3)+bob)}C${n(X(mix(-16.5,-13)))} ${n(mix(-12,-1))} ${n(X(mix(-15.5+sw,-17)))} ${n(mix(-20,-.8))} ${n(X(mix(-18.5+1.8*sw,-19)))} ${n(mix(-24.5,-3.4-2.2*tw))}`);
 put($('cat'),'transform',`translate(${n(c.x)} 252)`)}
function draw(t,dt){
 for(const w of W){w.l+=Math.max(-dt/.7,Math.min(dt/.7,w.on-w.l));w.u+=Math.max(-dt/.9,Math.min(dt/.9,w.up*w.h-w.u));
  put(w.lit,'opacity',w.l.toFixed(3));const e=w.u*w.u*(3-2*w.u);put(w.who,'transform',`translate(0 ${(22*(1-e)).toFixed(2)})`)}
 smoke.forEach((c,i)=>{const p=(t/6+[0,.5,.3,.8][i])%1;put(c,'transform',`translate(${14*p} ${-36*p})`);put(c,'opacity',(.4*S(Math.PI*p)).toFixed(3))});
 put($('lantern'),'transform',`rotate(${(5*S(t*T/4)).toFixed(2)} 32 242)`);
 const glow=.88+.08*S(t*T/2)+.04*S(t*T/.75);put($('halo'),'opacity',glow.toFixed(3));
 // light on the ground follows each lamp: it slides with the swing and flickers with the flame
 put($('mpool'),'transform',`translate(${(142.7-4*S(t*T/4)).toFixed(2)} 256)`);put($('mpool'),'opacity',glow.toFixed(3));
 const b=t%6,k=b>4&&b<4.24?.12:1;put($('eyes'),'transform',`translate(0 ${141.5*(1-k)}) scale(1 ${k})`);
 const kt=live?t:(t+2)%96,kk=KT.find(k=>kt>=k[0][0]&&kt<=k[k.length-1][0]);put($('knight'),'opacity',0);put($('kpool'),'opacity',0);
 for(const d in DOORS)put($('d'+d),'opacity',0);
 if(kk){const kn=path(kk,kt),e=kk.length-1,s0=kt-kk[0][0],s1=kk[e][0]-kt,A=DOORS[kk[0][1]],B=DOORS[kk[e][1]];let z=1,o=1;
  if(A&&s0<1){z=A+(1-A)*s0;o=Math.min(1,s0/.35)}if(B&&s1<1){z=B+(1-B)*s1;o=Math.min(1,s1/.35)}
  if(A)put($('d'+kk[0][1]),'opacity',Math.max(0,Math.min(1,(1.8-s0)/.8)).toFixed(3));
  if(B&&s1<1.8)put($('d'+kk[e][1]),'opacity',Math.min(1,(1.8-s1)/.8,s1/.5).toFixed(3));
  put($('knight'),'opacity',o.toFixed(3));put($('knight'),'transform',`translate(${kn.x.toFixed(2)} ${(249+3*Math.min(1,(z-.5)*2)-kn.m*(.5-.5*Math.cos(t*T/.4))).toFixed(1)}) scale(${(kn.d*z).toFixed(3)} ${z.toFixed(3)})`);legs('.kl',-16,[-2,3],20*kn.m,t,.8);
  const sw=(1.5+5*kn.m)*S(t*T/1.6);put($('klamp'),'transform',`rotate(${sw.toFixed(2)} 14 -28)`);
  put($('kpool'),'transform',`translate(${(kn.x+kn.d*z*(14-.45*sw)).toFixed(2)} 255) scale(${z.toFixed(3)})`);put($('kpool'),'opacity',(o*(.9+.1*S(t*T/.9))).toFixed(3));
  const cf=kn.m*1.5*S(t*T/.8)+(1-kn.m)*(2.5+.4*S(t*T/3));put($('cape'),'d',`M-3 -34Q${-12+cf} -24 ${-12+cf} -10Q-5 -9 3 -14Z`)}
 const ct=live?t:t%96,cc=CT.find(k=>ct>=k[0][0]&&ct<=k[k.length-1][0]),c=cc?path(cc,ct,1):null;put($('cat'),'opacity',+!!c);if(c)drawCat(c,t);
 const f=1.6*S(t*T/2);put($('flag'),'d',`M340 46V32Q349 ${34+f} 358 ${31-f}Q354 ${36-f} 357 ${41-f}Q349 ${42+f} 341 41Z`);
}
function enter(i,n,h=1){const w=W[i];w.h=h;w.busy=true;w.on=true;w.who.innerHTML=C[n];w.up=true}
function leave(i){W[i].up=false}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){enter(2,'wizard');enter(15,'ghost');draw(0,9);return}
let last='',t=0,prev=performance.now(),nextFlip=1,nextVisit=2+Math.random()*4,jobs=[];
const pick=a=>a[Math.floor(Math.random()*a.length)];
live=true;
// visible scene width in drawing units, so walkers always enter from off screen
const half=()=>Math.max(340,host.clientWidth/host.clientHeight*134),L=()=>340-half()-40,Rt=()=>340+half()+40,seen=w=>Math.abs(w.x-340)<half()-12;
const R=(a,b)=>a+Math.random()*(b-a),spots=(a,lo,hi)=>Array.from({length:pick([0,1,1,2])},()=>[pick(a),R(lo,hi)]);
let kOut=null;
const newKnight=at=>{const S=['L',102,340,588,'R'],X=p=>p==='L'?L():p==='R'?Rt():p,a=pick(S.filter(p=>p!==kOut)),b=pick(S.filter(p=>p!==a)),from=X(a),to=X(b);kOut=b;KT=[trip(at,from,spots([60,240,300,395,470,530,650],3,8),to)]};
const newCat=at=>{const e=[L(),Rt()],from=pick(e),to=pick(e),s=spots([60,280,310,430,520,640],6,18);CT=[trip(at,from,s.length?s:[[pick([280,430,520]),R(8,18)]],to,CV)]};
const ends=k=>k[0][k[0].length-1][0];
newKnight(.5);newCat(R(1,6));
let raf=0;
function frame(now){const dt=Math.min(.1,(now-prev)/1000);prev=now;t+=dt;
 if(t>ends(KT))newKnight(t+R(3,11));if(t>ends(CT))newCat(t+R(4,16));
 jobs=jobs.filter(([s,f])=>t<s||(f(),false));
 if(t>nextFlip){const free=W.filter(w=>!w.busy&&seen(w)),lit=free.filter(w=>w.on),off=free.filter(w=>!w.on);
  if(off.length&&(lit.length<9||Math.random()<.45))pick(off).on=true;else if(lit.length)pick(lit).on=false;nextFlip=t+1.5+Math.random()*6}
 if(t>nextVisit){const w=pick(W.filter(w=>!w.busy&&seen(w))),i=W.indexOf(w),n=pick(names.filter(n=>n!==last&&(n!=='knight'||t<KT[0][0][0])));last=n;enter(i,n,Math.random()<.3?.6:1);const stay=3.5+Math.random()*6;
  jobs.push([t+stay,()=>leave(i)],[t+stay+1.2,()=>{w.busy=false;w.who.innerHTML='';if(Math.random()<.6)w.on=false}]);nextVisit=t+(Math.random()<.25?1.5:4+Math.random()*10)}
 draw(t,dt);raf=requestAnimationFrame(frame)}
draw(0,0);
// only animate while the village is on screen
new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting){prev=performance.now();raf=requestAnimationFrame(frame)}}).observe(host);
  }
  startVillage();

  /* ── FIREFLIES ── */
  document.querySelectorAll('.firefly').forEach(f => f.remove());
  for(let i=0;i<16;i++){
    const f=document.createElement('div');
    f.className='firefly';
    f.style.cssText=[`left:${rand(2,95)}%`,`top:${rand(8,58)}%`,`--dur:${rand(3,8)}s`,`--del:${rand(0,8)}s`,`--dx:${(Math.random()-.5)*36}px`,`--dy:${(Math.random()-.5)*24}px`].join(';');
    document.body.appendChild(f);
  }

  /* ── NAV / FOOTER ── */
  const navEl=document.getElementById('nav-inner');
  if(navEl){fetch('/nav.html').then(r=>r.text()).then(html=>{navEl.innerHTML=html;const t=document.querySelector('.nav-toggle'),l=document.querySelector('.nav-links');if(t&&l)t.addEventListener('click',()=>l.classList.toggle('open'));});}
  const footerEl=document.querySelector('footer');
if(footerEl)fetch('/footer.html').then(r=>r.text()).then(html=>{footerEl.innerHTML=html;});


})();
