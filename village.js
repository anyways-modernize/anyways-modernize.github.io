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
:host>canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1s}
.snowed{opacity:0;transition:opacity 1.4s}
@keyframes twinkle{0%,55%,100%{opacity:1}78%{opacity:.4}}
.twinkle{animation:twinkle 4.4s ease-in-out infinite paused}
:host(.is-snowed) .twinkle{animation-play-state:running}
@media (prefers-reduced-motion:reduce){.twinkle{animation:none}}
:host(.is-snowed) .snowed,:host(.is-snowing)>canvas,:host(.is-snowed.new-year) .party,:host(.is-snowed.christmas) .santa{opacity:1}
:host>canvas.sky{inset:auto 0 0;height:160%}
.party,.santa{opacity:0;transition:opacity 1.2s}.plume{transition:opacity 1.2s}:host(.is-snowed.christmas) .plume{opacity:0}
:host(.plain-snow) .lights{display:none}
.love{opacity:0;transition:opacity 1.2s}:host(.is-snowed.valentine) .love{opacity:1}:host(.valentine) .snowed:not(.lights){display:none}
.patch{display:none}:host(.patch) .patch{display:inline}:host(.patch) #karm,:host(.patch) #klamp,:host(.patch) #kpool,:host(.patch) #krose{display:none}
.spooky{opacity:0;transition:opacity 1.2s}:host(.is-snowed.halloween) .spooky{opacity:1}:host(.halloween) .snowed:not(.lights){display:none}:host(.is-snowed.halloween) .lbody{opacity:0}
:host(.halloween) .twinkle{stroke:#ff9a3d}:host(.halloween) .twinkle:nth-child(odd){stroke:#a77bea}.flicker{animation:flicker 2.6s ease-in-out infinite}@keyframes flicker{0%,100%{opacity:1}35%{opacity:.72}50%{opacity:.95}70%{opacity:.65}}@media (prefers-reduced-motion:reduce){.flicker{animation:none}}
.bloom,.egg,.springtime{opacity:0;transition:opacity 1.2s}:host(.is-snowed.spring) .bloom,:host(.is-snowed.easter) .egg,:host(.is-snowed.spring) .springtime,:host(.is-snowed.summer) .springtime,:host(.is-snowed.spring) .bunnies,:host(.is-snowed.summer) .sunny,:host(.is-snowed.polar) .cold{opacity:1}.bunnies,.sunny,.cold{opacity:0;transition:opacity 1.2s}:host(.summer) .snowed:not(.lights),:host(.polar) .snowed{display:none}:host(.summer) .twinkle{stroke:#ffd07a}:host(.summer) .twinkle:nth-child(odd){stroke:#fff0c8}:host(.spring) .snowed{display:none}
:host(.valentine) .twinkle{stroke:#ff7c93}:host(.valentine) .twinkle:nth-child(odd){stroke:#ffc3cd}
:host(.new-year) .twinkle{stroke:#ffd27a}
.hover{animation:hover 7s ease-in-out infinite alternate}
@keyframes hover{from{transform:translateY(-1.5px)}to{transform:translateY(1.5px)}}
@media (prefers-reduced-motion:reduce){.hover{animation:none}}
</style>
<svg viewBox="0 0 680 268" xmlns="http://www.w3.org/2000/svg" role="img">
<defs><radialGradient id="glow"><stop offset="0" stop-color="#ffd84d" stop-opacity=".75"/><stop offset=".45" stop-color="#ffd84d" stop-opacity=".26"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></radialGradient>
<linearGradient id="robe" x1="0" x2="1" y1="0" y2=".15"><stop offset="0" stop-color="#3d5066"/><stop offset=".3" stop-color="#263f59"/><stop offset=".75" stop-color="#1c3047"/><stop offset="1" stop-color="#34536f"/></linearGradient>
<linearGradient id="hood" x1="0" x2="1" y1=".6" y2="0"><stop offset="0" stop-color="#46586b"/><stop offset=".35" stop-color="#29435e"/><stop offset="1" stop-color="#3b5c7b"/></linearGradient>
<linearGradient id="inner" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#14233a"/><stop offset="1" stop-color="#1a2d47"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d141b" stop-opacity="0"/><stop offset="1" stop-color="#1e3a56"/></linearGradient>
<radialGradient id="mglow"><stop offset="0" stop-color="#fff3c9" stop-opacity=".8"/><stop offset=".16" stop-color="#fbeab5" stop-opacity=".55"/><stop offset=".32" stop-color="#d9dcc4" stop-opacity=".26"/><stop offset=".55" stop-color="#a9c0d2" stop-opacity=".09"/><stop offset=".8" stop-color="#8fb0d0" stop-opacity=".025"/><stop offset="1" stop-color="#7fa6cc" stop-opacity="0"/></radialGradient>
<radialGradient id="mdisc" cx=".42" cy=".4" r=".65"><stop offset="0" stop-color="#fffdf0"/><stop offset=".65" stop-color="#fdf2c8"/><stop offset="1" stop-color="#f0dc9c"/></radialGradient>
<radialGradient id="mlight" gradientUnits="userSpaceOnUse" cx="586" cy="62" r="430"><stop offset="0" stop-color="#c5dcf2" stop-opacity=".34"/><stop offset=".4" stop-color="#a5c6e6" stop-opacity=".2"/><stop offset="1" stop-color="#8fb4d8" stop-opacity="0"/></radialGradient>
<mask id="town" maskUnits="userSpaceOnUse" x="-1200" y="0" width="3080" height="252" style="mask-type:alpha"><use href="#t1"/><use href="#t2"/><use href="#t3"/><use href="#t4"/><use href="#t5"/></mask><radialGradient id="pool"><stop offset="0" stop-color="#ffd97a" stop-opacity=".5"/><stop offset=".45" stop-color="#f3c869" stop-opacity=".22"/><stop offset="1" stop-color="#f3c869" stop-opacity="0"/></radialGradient><radialGradient id="soft"><stop offset="0" stop-color="#a9c0d6" stop-opacity="1"/><stop offset=".5" stop-color="#a9c0d6" stop-opacity=".45"/><stop offset="1" stop-color="#a9c0d6" stop-opacity="0"/></radialGradient><linearGradient id="snowground" gradientUnits="userSpaceOnUse" x1="0" y1="248" x2="0" y2="270"><stop offset="0" stop-color="#8ba4bc"/><stop offset=".35" stop-color="#54697f"/><stop offset="1" stop-color="#1c2a3a"/></linearGradient><radialGradient id="mground"><stop offset="0" stop-color="#a9c8e6" stop-opacity=".26"/><stop offset="1" stop-color="#a9c8e6" stop-opacity="0"/></radialGradient></defs>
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
<rect x="-1200" y="250" width="3080" height="24" fill="#0a131e"/><path class="snowed" d="M-1200 250.200Q-1172 249.1 -1143 250.7Q-1111 247.8 -1078 250.4Q-1049 248.6 -1020 250.0Q-994 247.8 -969 250.7Q-936 248.7 -903 250.1Q-870 248.7 -837 250.7Q-804 248.6 -772 250.2Q-744 248.5 -717 250.0Q-694 249.2 -672 249.8Q-654 248.9 -636 250.1Q-609 248.5 -583 250.1Q-548 248.0 -513 250.2Q-492 248.9 -471 250.1Q-448 249.1 -425 250.1Q-398 249.4 -371 249.9Q-352 248.1 -334 250.6Q-306 248.1 -278 250.1Q-258 248.5 -238 249.8Q-208 249.4 -179 250.8Q-148 249.5 -118 249.8Q-96 249.5 -74 250.6Q-49 249.5 -25 250.4Q7 248.2 38 250.0Q63 247.9 88 250.2Q123 248.3 157 249.8Q175 247.9 193 250.6Q216 248.2 240 249.9Q274 248.4 309 250.0Q327 247.7 345 250.0Q374 247.9 404 249.8Q429 248.1 455 250.8Q474 248.7 494 250.6Q518 249.6 542 250.3Q564 248.4 585 249.8Q610 248.1 634 250.7Q666 248.6 698 249.8Q720 248.1 741 250.0Q762 249.3 784 249.9Q802 249.5 819 250.4Q854 248.4 889 250.7Q918 249.2 947 250.5Q973 247.8 998 250.0Q1031 249.4 1064 250.7Q1087 248.9 1110 250.6Q1139 249.2 1167 250.3Q1196 249.0 1225 250.1Q1258 249.5 1292 249.9Q1326 249.5 1361 250.5Q1379 249.4 1397 249.9Q1431 248.9 1465 249.9Q1485 248.9 1505 250.4Q1536 249.5 1566 250.0Q1583 249.4 1600 249.8Q1633 247.8 1666 250.6Q1697 249.4 1728 250.4Q1761 248.0 1794 250.5Q1817 249.4 1840 250.6Q1865 248.7 1891 249.8V274H-1200Z" fill="url(#snowground)"/><ellipse cx="575" cy="252" rx="230" ry="17" fill="url(#mground)" clip-path="inset(50% 0 0 0)"/>
<ellipse cx="478" cy="255" rx="42" ry="5" fill="url(#pool)"/>
<rect x="476.5" y="212" width="3" height="39" fill="#3d5268"/><g fill="#ffd97a"><circle cx="478" cy="208" r="24" fill="url(#glow)" opacity=".7"/><circle cx="478" cy="208" r="4.5"/></g>
<g class="snowed"><path d="M125.0 112.0L127.0 106.8L129.0 101.5L131.0 96.3L133.0 91.3L135.0 96.3L137.0 101.5L139.0 106.8L141.0 112.0L141.0 113.1L139.0 110.1L137.0 103.3L135.0 100.2L133.0 93.8L131.0 99.0L129.0 104.2L127.0 110.4L125.0 112.8ZM143.0 95.0L145.0 88.5L147.0 82.0L149.0 75.5L151.0 69.3L153.0 75.5L155.0 82.0L157.0 88.5L159.0 95.0L159.0 97.3L157.0 89.5L155.0 83.3L153.0 81.8L151.0 72.6L149.0 79.2L147.0 83.3L145.0 90.5L143.0 98.2ZM173.0 112.0L175.0 106.3L177.0 100.5L179.0 94.8L181.0 89.3L183.0 94.8L185.0 100.5L187.0 106.3L189.0 112.0L189.0 112.8L187.0 110.4L185.0 102.8L183.0 97.8L181.0 91.4L179.0 100.5L177.0 102.2L175.0 108.0L173.0 115.0Z" fill="#8fabc4"/><path d="M300 126.900H380" stroke="#bccfe0" stroke-width="2" stroke-dasharray="8 4"/><path d="M248 196.900H432" stroke="#aec3d6" stroke-width="2" stroke-dasharray="9 5"/><path d="M320.0 90.0L323.0 85.6L325.8 81.0L328.4 76.2L330.9 71.3L333.1 66.2L335.1 60.9L336.9 55.3L338.6 49.4L340.0 43.3L341.4 49.4L343.1 55.3L344.9 60.9L346.9 66.2L349.1 71.3L351.6 76.2L354.2 81.0L357.0 85.6L360.0 90.0L360.0 92.5L357.0 88.4L354.2 85.4L351.6 83.6L349.1 75.2L346.9 75.2L344.9 68.0L343.1 62.2L341.4 57.5L340.0 47.2L338.6 59.5L336.9 60.2L335.1 69.2L333.1 74.8L330.9 75.2L328.4 83.5L325.8 86.0L323.0 87.6L320.0 93.1ZM262.0 152.0L265.4 147.7L268.6 143.1L271.6 138.4L274.2 133.7L276.7 128.8L278.9 123.7L280.8 118.5L282.5 113.0L284.0 107.3L285.5 113.0L287.2 118.5L289.1 123.7L291.3 128.8L293.8 133.7L296.4 138.4L299.4 143.1L302.6 147.7L306.0 152.0L306.0 153.8L302.6 151.4L299.4 146.6L296.4 143.8L293.8 141.7L291.3 132.2L289.1 132.9L287.2 125.9L285.5 119.8L284.0 110.6L282.5 123.3L280.8 124.8L278.9 129.5L276.7 137.7L274.2 137.6L271.6 144.5L268.6 148.3L265.4 149.6L262.0 154.5ZM374.0 144.0L377.4 139.6L380.6 135.0L383.6 130.2L386.2 125.3L388.7 120.2L390.9 114.9L392.8 109.3L394.5 103.4L396.0 97.3L397.5 103.4L399.2 109.3L401.1 114.9L403.3 120.2L405.8 125.3L408.4 130.2L411.4 135.0L414.6 139.6L418.0 144.0L418.0 145.7L414.6 142.5L411.4 140.7L408.4 133.5L405.8 133.1L403.3 126.9L401.1 121.0L399.2 116.0L397.5 115.1L396.0 100.9L394.5 108.3L392.8 117.7L390.9 124.6L388.7 124.0L386.2 132.2L383.6 136.5L380.6 138.9L377.4 142.3L374.0 146.7ZM214.0 186.0L217.2 182.1L220.2 178.1L222.9 174.0L225.4 169.9L227.6 165.7L229.6 161.3L231.3 156.8L232.8 152.1L234.0 147.3L235.2 152.1L236.7 156.8L238.4 161.3L240.4 165.7L242.6 169.9L245.1 174.0L247.8 178.1L250.8 182.1L254.0 186.0L254.0 187.5L250.8 185.2L247.8 183.5L245.1 177.0L242.6 177.7L240.4 171.2L238.4 168.4L236.7 163.4L235.2 160.7L234.0 151.1L232.8 157.2L231.3 167.4L229.6 166.5L227.6 171.2L225.4 177.2L222.9 178.5L220.2 182.8L217.2 184.3L214.0 188.7ZM426.0 186.0L429.2 182.1L432.2 178.1L434.9 174.0L437.4 169.9L439.6 165.7L441.6 161.3L443.3 156.8L444.8 152.1L446.0 147.3L447.2 152.1L448.7 156.8L450.4 161.3L452.4 165.7L454.6 169.9L457.1 174.0L459.8 178.1L462.8 182.1L466.0 186.0L466.0 188.0L462.8 184.9L459.8 183.4L457.1 177.0L454.6 177.8L452.4 171.6L450.4 167.0L448.7 165.3L447.2 159.5L446.0 151.0L444.8 158.4L443.3 166.2L441.6 167.1L439.6 170.7L437.4 178.1L434.9 177.6L432.2 182.9L429.2 184.7L426.0 188.3ZM-58.0 203.0L-53.9 199.4L-50.0 195.9L-46.4 192.4L-43.1 189.2L-40.0 185.9L-37.1 182.7L-34.5 179.6L-32.1 176.4L-30.0 173.3L-27.9 176.4L-25.5 179.6L-22.9 182.7L-20.0 185.9L-16.9 189.2L-13.6 192.4L-10.0 195.9L-6.1 199.4L-2.0 203.0L-2.0 205.2L-6.1 202.1L-10.0 198.6L-13.6 199.1L-16.9 192.2L-20.0 191.1L-22.9 186.4L-25.5 186.2L-27.9 181.0L-30.0 177.9L-32.1 180.9L-34.5 187.0L-37.1 186.9L-40.0 192.0L-43.1 191.7L-46.4 198.3L-50.0 199.3L-53.9 201.7L-58.0 205.3ZM-122.0 185.0L-117.2 181.3L-112.8 177.4L-108.6 173.3L-104.6 169.2L-101.0 164.9L-97.6 160.3L-94.4 155.5L-91.6 150.5L-89.0 145.3L-86.4 150.5L-83.6 155.5L-80.4 160.3L-77.0 164.9L-73.4 169.2L-69.4 173.3L-65.2 177.4L-60.8 181.3L-56.0 185.0L-56.0 187.0L-60.8 184.2L-65.2 179.5L-69.4 179.8L-73.4 173.8L-77.0 168.9L-80.4 166.4L-83.6 161.9L-86.4 155.0L-89.0 148.5L-91.6 158.9L-94.4 158.7L-97.6 166.4L-101.0 170.7L-104.6 173.6L-108.6 177.2L-112.8 182.2L-117.2 183.6L-122.0 186.0ZM-246.0 203.0L-241.7 199.4L-237.7 195.8L-233.9 192.2L-230.4 188.8L-227.2 185.3L-224.2 181.9L-221.5 178.4L-219.1 174.8L-217.0 171.3L-214.9 174.8L-212.5 178.4L-209.8 181.9L-206.8 185.3L-203.6 188.8L-200.1 192.2L-196.3 195.8L-192.3 199.4L-188.0 203.0L-188.0 204.4L-192.3 203.0L-196.3 198.4L-200.1 197.0L-203.6 194.3L-206.8 189.8L-209.8 187.0L-212.5 181.9L-214.9 181.9L-217.0 174.4L-219.1 182.5L-221.5 182.8L-224.2 187.6L-227.2 188.2L-230.4 195.5L-233.9 195.9L-237.7 199.2L-241.7 202.9L-246.0 203.8ZM-306.0 191.0L-301.5 187.4L-297.2 183.6L-293.2 179.7L-289.5 176.0L-286.1 172.1L-282.9 168.1L-280.0 163.9L-277.4 159.7L-275.0 155.3L-272.6 159.7L-270.0 163.9L-267.1 168.1L-263.9 172.1L-260.5 176.0L-256.8 179.7L-252.8 183.6L-248.5 187.4L-244.0 191.0L-244.0 193.0L-248.5 190.2L-252.8 186.9L-256.8 183.9L-260.5 182.3L-263.9 175.4L-267.1 174.2L-270.0 169.7L-272.6 164.3L-275.0 159.2L-277.4 164.5L-280.0 170.0L-282.9 172.9L-286.1 177.0L-289.5 181.4L-293.2 183.8L-297.2 187.1L-301.5 190.9L-306.0 191.8ZM694.0 202.0L698.3 198.4L702.3 194.9L706.1 191.3L709.6 188.0L712.8 184.6L715.8 181.3L718.5 178.0L720.9 174.6L723.0 171.3L725.1 174.6L727.5 178.0L730.2 181.3L733.2 184.6L736.4 188.0L739.9 191.3L743.7 194.9L747.7 198.4L752.0 202.0L752.0 204.1L747.7 200.8L743.7 198.3L739.9 196.3L736.4 191.9L733.2 191.4L730.2 184.4L727.5 183.7L725.1 177.8L723.0 175.3L720.9 178.4L718.5 185.3L715.8 185.6L712.8 191.0L709.6 190.7L706.1 196.8L702.3 198.9L698.3 200.0L694.0 204.5ZM754.0 185.0L758.8 181.3L763.2 177.5L767.4 173.5L771.4 169.6L775.0 165.5L778.4 161.2L781.6 156.7L784.4 152.1L787.0 147.3L789.6 152.1L792.4 156.7L795.6 161.2L799.0 165.5L802.6 169.6L806.6 173.5L810.8 177.5L815.2 181.3L820.0 185.0L820.0 186.5L815.2 183.3L810.8 181.7L806.6 178.7L802.6 173.2L799.0 171.2L795.6 167.0L792.4 160.7L789.6 159.0L787.0 150.8L784.4 155.9L781.6 164.4L778.4 165.2L775.0 170.3L771.4 175.1L767.4 178.3L763.2 180.0L758.8 185.0L754.0 186.6ZM878.0 205.0L882.1 201.5L886.0 198.0L889.6 194.6L892.9 191.6L896.0 188.6L898.9 185.6L901.5 182.8L903.9 180.0L906.0 177.3L908.1 180.0L910.5 182.8L913.1 185.6L916.0 188.6L919.1 191.6L922.4 194.6L926.0 198.0L929.9 201.5L934.0 205.0L934.0 206.7L929.9 203.7L926.0 202.2L922.4 198.6L919.1 197.8L916.0 191.4L913.1 191.1L910.5 185.4L908.1 185.5L906.0 179.7L903.9 184.4L901.5 187.9L898.9 188.9L896.0 193.5L892.9 195.0L889.6 200.4L886.0 201.8L882.1 203.1L878.0 207.6ZM934.0 193.0L938.5 189.4L942.8 185.6L946.8 181.7L950.5 178.0L953.9 174.1L957.1 170.1L960.0 165.9L962.6 161.7L965.0 157.3L967.4 161.7L970.0 165.9L972.9 170.1L976.1 174.1L979.5 178.0L983.2 181.7L987.2 185.6L991.5 189.4L996.0 193.0L996.0 194.6L991.5 191.6L987.2 189.3L983.2 187.5L979.5 180.8L976.1 181.0L972.9 174.5L970.0 170.6L967.4 169.5L965.0 159.6L962.6 168.6L960.0 171.3L957.1 174.7L953.9 180.1L950.5 181.8L946.8 186.9L942.8 189.8L938.5 190.8L934.0 195.4ZM8.0 203.0L12.3 199.8L16.3 196.6L20.0 193.3L23.4 190.2L26.5 186.9L29.3 183.6L31.9 180.3L34.1 176.8L36.0 173.3L37.9 176.8L40.1 180.3L42.7 183.6L45.5 186.9L48.6 190.2L52.0 193.3L55.7 196.6L59.7 199.8L64.0 203.0L64.0 204.4L59.7 202.7L55.7 199.7L52.0 198.7L48.6 194.3L45.5 190.8L42.7 189.5L40.1 185.8L37.9 184.0L36.0 176.8L34.1 182.9L31.9 185.3L29.3 187.9L26.5 191.1L23.4 195.7L20.0 197.7L16.3 200.6L12.3 201.6L8.0 205.1ZM60.0 187.0L64.7 183.3L69.1 179.5L73.2 175.5L77.0 171.6L80.4 167.5L83.6 163.2L86.4 158.7L88.8 154.1L91.0 149.3L93.2 154.1L95.6 158.7L98.4 163.2L101.6 167.5L105.0 171.6L108.8 175.5L112.9 179.5L117.3 183.3L122.0 187.0L122.0 188.0L117.3 187.0L112.9 182.7L108.8 179.5L105.0 177.4L101.6 172.7L98.4 167.1L95.6 167.1L93.2 157.9L91.0 153.0L88.8 161.4L86.4 162.2L83.6 170.8L80.4 171.4L77.0 176.3L73.2 180.9L69.1 183.1L64.7 185.0L60.0 189.5ZM490.0 201.0L494.3 197.8L498.3 194.5L502.0 191.1L505.4 187.8L508.5 184.3L511.3 180.7L513.9 177.1L516.1 173.2L518.0 169.3L519.9 173.2L522.1 177.1L524.7 180.7L527.5 184.3L530.6 187.8L534.0 191.1L537.7 194.5L541.7 197.8L546.0 201.0L546.0 202.3L541.7 201.2L537.7 197.1L534.0 196.2L530.6 191.9L527.5 190.6L524.7 185.4L522.1 181.6L519.9 179.4L518.0 172.7L516.1 181.0L513.9 181.4L511.3 186.3L508.5 187.8L505.4 194.7L502.0 194.3L498.3 198.2L494.3 200.7L490.0 202.0ZM544.0 183.0L548.9 179.3L553.5 175.4L557.8 171.3L561.7 167.2L565.2 162.9L568.4 158.3L571.3 153.5L573.8 148.5L576.0 143.3L578.2 148.5L580.7 153.5L583.6 158.3L586.8 162.9L590.3 167.2L594.2 171.3L598.5 175.4L603.1 179.3L608.0 183.0L608.0 184.6L603.1 182.4L598.5 178.7L594.2 174.7L590.3 174.4L586.8 166.3L583.6 164.0L580.7 160.2L578.2 154.9L576.0 145.7L573.8 157.8L571.3 157.9L568.4 163.6L565.2 169.0L561.7 171.9L557.8 174.9L553.5 180.1L548.9 182.0L544.0 183.8ZM606.0 205.0L610.7 202.2L615.1 199.3L619.2 196.2L623.0 193.1L626.4 189.9L629.6 186.5L632.4 183.0L634.8 179.2L637.0 175.3L639.2 179.2L641.6 183.0L644.4 186.5L647.6 189.9L651.0 193.1L654.8 196.2L658.9 199.3L663.3 202.2L668.0 205.0L668.0 207.0L663.3 204.5L658.9 202.3L654.8 201.6L651.0 196.0L647.6 196.0L644.4 191.7L641.6 187.6L639.2 184.5L637.0 178.3L634.8 186.9L632.4 187.2L629.6 192.1L626.4 193.0L623.0 199.7L619.2 199.6L615.1 202.4L610.7 205.4L606.0 205.8ZM98 155.6Q98 152 104.0 151.8Q110 152 110 155.6ZM585 151.6Q585 148 591.0 147.8Q597 148 597 151.6ZM474 204.500Q474.500 201.500 478 201.300Q481.500 201.500 482 204.500Q478 203 474 204.500Z" fill="#c4d5e4"/></g>
</svg>
<svg class="move" viewBox="0 0 680 268" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<g fill="url(#soft)"><circle class="sm" cx="104" cy="152" r="9"/><circle class="sm" cx="104" cy="152" r="8"/><circle class="sm" cx="591" cy="148" r="9"/><circle class="sm" cx="591" cy="148" r="8"/></g>
<path id="flag" fill="#9c4450"/>
<g fill="#efc56c"><path id="d340" opacity="0" d="M328 250V231Q340 215 352 231V250Z"/><path id="d102" opacity="0" d="M95 250V228Q102 219 109 228V250Z"/><path id="d588" opacity="0" d="M581 250V227Q588 218 595 227V250Z"/></g>
<g class="party"><g class="hover" fill="none" stroke="#ffe3a0" stroke-linecap="round"><path id="yglow" stroke="#ffc94d" stroke-width="9" opacity=".2"/><path id="year" stroke-width="3.1"/></g></g>
<g id="wins"></g>
<g class="snowed lights" fill="none" stroke-linecap="round"><path d="M-304 191Q-289.5 195.2 -275 191M-275 191Q-260.5 195.2 -246 191M-244 203Q-230.5 207.2 -217 203M-217 203Q-203.5 207.2 -190 203M-120 185Q-104.5 189.2 -89 185M-89 185Q-73.5 189.2 -58 185M-56 203Q-43 207.2 -30 203M-30 203Q-17 207.2 -4 203M10 203Q23 207.2 36 203M36 203Q49 207.2 62 203M62 187Q76.5 191.2 91 187M91 187Q105.5 191.2 120 187M216 186Q234 190.8 252 186M264 152Q284 156.8 304 152M322 90Q340 94.8 358 90M376 144Q396 148.8 416 144M428 186Q446 190.8 464 186M492 201Q505 205.2 518 201M518 201Q531 205.2 544 201M546 183Q561 187.2 576 183M576 183Q591 187.2 606 183M608 205Q622.5 209.2 637 205M637 205Q651.5 209.2 666 205M696 202Q709.5 206.2 723 202M723 202Q736.5 206.2 750 202M756 185Q771.5 189.2 787 185M787 185Q802.5 189.2 818 185M880 205Q893 209.2 906 205M906 205Q919 209.2 932 205M936 193Q950.5 197.2 965 193M965 193Q979.5 197.2 994 193M300 134.5Q313.333 139.7 326.667 134.5M326.667 134.5Q340 139.7 353.333 134.5M353.333 134.5Q366.667 139.7 380 134.5M248 205Q266.5 213 285 205M285 205Q303.5 213 322 205M358 205Q376.5 213 395 205M395 205Q413.5 213 432 205M322 205Q340 208.2 358 205" stroke="#0a131e" stroke-width=".55"/><g class="twinkle" style="animation-delay:-0.0s" stroke="#ff6b5e"><path d="M-277.9 192.9h0M-254.7 193.9h0M-104.5 188.2h0M-79.7 187.9h0M-52.8 205.0h0M-26.8 205.0h0M13.2 205.0h0M88.1 188.9h0M231.0 189.4h0M267.3 153.8h0M294.0 154.9h0M495.2 203.0h0M521.2 203.0h0M573.0 184.9h0M597.0 185.9h0M645.7 207.9h0M699.4 204.0h0M783.9 186.9h0M922.2 208.1h0M973.7 195.9h0M303.3 136.7h0M356.7 136.7h0M275.8 209.1h0M385.8 209.1h0M325.0 206.6h0M349.0 207.3h0" stroke-width="7" opacity=".2"/><path d="M-277.9 192.9h0M-254.7 193.9h0M-104.5 188.2h0M-79.7 187.9h0M-52.8 205.0h0M-26.8 205.0h0M13.2 205.0h0M88.1 188.9h0M231.0 189.4h0M267.3 153.8h0M294.0 154.9h0M495.2 203.0h0M521.2 203.0h0M573.0 184.9h0M597.0 185.9h0M645.7 207.9h0M699.4 204.0h0M783.9 186.9h0M922.2 208.1h0M973.7 195.9h0M303.3 136.7h0M356.7 136.7h0M275.8 209.1h0M385.8 209.1h0M325.0 206.6h0M349.0 207.3h0" stroke-width="2.3"/></g><g class="twinkle" style="animation-delay:-1.3s" stroke="#ffd84d"><path d="M-295.3 193.9h0M-272.1 192.9h0M-248.9 192.9h0M-220.4 205.0h0M-193.4 205.0h0M-73.5 188.2h0M-46.2 206.1h0M-20.2 206.1h0M19.8 206.1h0M93.9 188.9h0M449.0 189.4h0M501.8 204.1h0M651.5 208.2h0M706.1 205.1h0M902.8 207.0h0M956.3 195.9h0M979.5 196.2h0M310.0 138.0h0M363.3 138.0h0M281.9 207.3h0M306.6 210.0h0M367.2 209.1h0M416.6 210.0h0M331.0 207.3h0" stroke-width="7" opacity=".2"/><path d="M-295.3 193.9h0M-272.1 192.9h0M-248.9 192.9h0M-220.4 205.0h0M-193.4 205.0h0M-73.5 188.2h0M-46.2 206.1h0M-20.2 206.1h0M19.8 206.1h0M93.9 188.9h0M449.0 189.4h0M501.8 204.1h0M651.5 208.2h0M706.1 205.1h0M902.8 207.0h0M956.3 195.9h0M979.5 196.2h0M310.0 138.0h0M363.3 138.0h0M281.9 207.3h0M306.6 210.0h0M367.2 209.1h0M416.6 210.0h0M331.0 207.3h0" stroke-width="2.3"/></g><g class="twinkle" style="animation-delay:-2.6s" stroke="#5fd08a"><path d="M-240.6 205.0h0M-213.6 205.0h0M-116.9 186.9h0M-92.1 186.9h0M26.2 206.1h0M76.5 190.2h0M243.0 188.9h0M349.0 92.9h0M392.7 147.4h0M534.2 204.1h0M634.1 206.9h0M657.3 207.9h0M739.9 205.1h0M883.2 207.0h0M909.2 207.0h0M938.9 194.9h0M962.1 194.9h0M312.8 209.1h0M373.4 210.0h0" stroke-width="7" opacity=".2"/><path d="M-240.6 205.0h0M-213.6 205.0h0M-116.9 186.9h0M-92.1 186.9h0M26.2 206.1h0M76.5 190.2h0M243.0 188.9h0M349.0 92.9h0M392.7 147.4h0M534.2 204.1h0M634.1 206.9h0M657.3 207.9h0M739.9 205.1h0M883.2 207.0h0M909.2 207.0h0M938.9 194.9h0M962.1 194.9h0M312.8 209.1h0M373.4 210.0h0" stroke-width="2.3"/></g><g class="twinkle" style="animation-delay:-3.9s" stroke="#6fb7ff"><path d="M-283.7 193.9h0M-260.5 194.2h0M-206.9 206.1h0M-110.7 187.9h0M-85.9 186.9h0M-33.2 205.0h0M-7.2 205.0h0M82.3 189.9h0M225.0 188.9h0M287.3 155.4h0M355.0 91.8h0M399.3 147.4h0M514.8 203.0h0M540.8 203.0h0M567.0 185.9h0M639.9 206.9h0M663.1 206.9h0M719.6 204.0h0M746.6 204.0h0M777.7 187.9h0M915.8 208.1h0M944.7 195.9h0M967.9 194.9h0M991.1 194.9h0M323.3 136.7h0M269.6 210.0h0M318.9 207.3h0M404.2 209.1h0M428.9 207.3h0M343.0 207.7h0" stroke-width="7" opacity=".2"/><path d="M-283.7 193.9h0M-260.5 194.2h0M-206.9 206.1h0M-110.7 187.9h0M-85.9 186.9h0M-33.2 205.0h0M-7.2 205.0h0M82.3 189.9h0M225.0 188.9h0M287.3 155.4h0M355.0 91.8h0M399.3 147.4h0M514.8 203.0h0M540.8 203.0h0M567.0 185.9h0M639.9 206.9h0M663.1 206.9h0M719.6 204.0h0M746.6 204.0h0M777.7 187.9h0M915.8 208.1h0M944.7 195.9h0M967.9 194.9h0M991.1 194.9h0M323.3 136.7h0M269.6 210.0h0M318.9 207.3h0M404.2 209.1h0M428.9 207.3h0M343.0 207.7h0" stroke-width="2.3"/></g><g class="twinkle" style="animation-delay:-5.2s" stroke="#ff6b5e"><path d="M-301.1 192.9h0M-227.1 206.1h0M-200.1 206.1h0M39.2 205.0h0M64.9 188.9h0M111.3 189.9h0M337.0 93.4h0M379.3 145.8h0M406.0 146.9h0M443.0 189.4h0M549.0 184.9h0M622.5 208.2h0M726.4 204.0h0M759.1 186.9h0M808.7 187.9h0M896.2 208.1h0M950.5 196.2h0M330.0 136.7h0M251.1 207.3h0M300.4 210.0h0M361.1 207.3h0M410.4 210.0h0" stroke-width="7" opacity=".2"/><path d="M-301.1 192.9h0M-227.1 206.1h0M-200.1 206.1h0M39.2 205.0h0M64.9 188.9h0M111.3 189.9h0M337.0 93.4h0M379.3 145.8h0M406.0 146.9h0M443.0 189.4h0M549.0 184.9h0M622.5 208.2h0M726.4 204.0h0M759.1 186.9h0M808.7 187.9h0M896.2 208.1h0M950.5 196.2h0M330.0 136.7h0M251.1 207.3h0M300.4 210.0h0M361.1 207.3h0M410.4 210.0h0" stroke-width="2.3"/></g><g class="twinkle" style="animation-delay:-6.5s" stroke="#ffd84d"><path d="M-98.3 187.9h0M45.8 206.1h0M70.7 189.9h0M117.1 188.9h0M237.0 189.4h0M274.0 154.9h0M300.7 153.8h0M343.0 93.4h0M386.0 146.9h0M412.7 145.8h0M527.8 204.1h0M555.0 185.9h0M579.0 184.9h0M603.0 184.9h0M628.3 207.9h0M733.1 205.1h0M765.3 187.9h0M790.1 186.9h0M814.9 186.9h0M928.8 207.0h0M336.7 138.0h0M257.2 209.1h0M391.9 207.3h0M355.0 206.6h0" stroke-width="7" opacity=".2"/><path d="M-98.3 187.9h0M45.8 206.1h0M70.7 189.9h0M117.1 188.9h0M237.0 189.4h0M274.0 154.9h0M300.7 153.8h0M343.0 93.4h0M386.0 146.9h0M412.7 145.8h0M527.8 204.1h0M555.0 185.9h0M579.0 184.9h0M603.0 184.9h0M628.3 207.9h0M733.1 205.1h0M765.3 187.9h0M790.1 186.9h0M814.9 186.9h0M928.8 207.0h0M336.7 138.0h0M257.2 209.1h0M391.9 207.3h0M355.0 206.6h0" stroke-width="2.3"/></g><g class="twinkle" style="animation-delay:-7.8s" stroke="#5fd08a"><path d="M-289.5 194.2h0M-266.3 193.9h0M-67.3 187.9h0M-39.8 206.1h0M-13.8 206.1h0M52.2 206.1h0M99.7 189.9h0M219.0 187.8h0M280.7 155.4h0M325.0 91.8h0M431.0 187.8h0M455.0 188.9h0M508.2 204.1h0M561.0 186.2h0M585.0 185.9h0M610.9 206.9h0M712.9 205.1h0M771.5 188.2h0M796.3 187.9h0M985.3 195.9h0M316.7 138.0h0M343.3 138.0h0M370.0 138.0h0M263.4 210.0h0M288.1 207.3h0M398.1 207.3h0M422.8 209.1h0M337.0 207.7h0" stroke-width="7" opacity=".2"/><path d="M-289.5 194.2h0M-266.3 193.9h0M-67.3 187.9h0M-39.8 206.1h0M-13.8 206.1h0M52.2 206.1h0M99.7 189.9h0M219.0 187.8h0M280.7 155.4h0M325.0 91.8h0M431.0 187.8h0M455.0 188.9h0M508.2 204.1h0M561.0 186.2h0M585.0 185.9h0M610.9 206.9h0M712.9 205.1h0M771.5 188.2h0M796.3 187.9h0M985.3 195.9h0M316.7 138.0h0M343.3 138.0h0M370.0 138.0h0M263.4 210.0h0M288.1 207.3h0M398.1 207.3h0M422.8 209.1h0M337.0 207.7h0" stroke-width="2.3"/></g><g class="twinkle" style="animation-delay:-9.1s" stroke="#6fb7ff"><path d="M-233.9 206.1h0M-61.1 186.9h0M32.8 205.0h0M58.8 205.0h0M105.5 190.2h0M249.0 187.8h0M331.0 92.9h0M437.0 188.9h0M461.0 187.8h0M591.0 186.2h0M616.7 207.9h0M802.5 188.2h0M889.8 208.1h0M350.0 136.7h0M376.7 136.7h0M294.2 209.1h0M379.6 210.0h0" stroke-width="7" opacity=".2"/><path d="M-233.9 206.1h0M-61.1 186.9h0M32.8 205.0h0M58.8 205.0h0M105.5 190.2h0M249.0 187.8h0M331.0 92.9h0M437.0 188.9h0M461.0 187.8h0M591.0 186.2h0M616.7 207.9h0M802.5 188.2h0M889.8 208.1h0M350.0 136.7h0M376.7 136.7h0M294.2 209.1h0M379.6 210.0h0" stroke-width="2.3"/></g></g>
<ellipse id="mpool" rx="32" ry="4.5" fill="url(#pool)"/><ellipse id="kpool" rx="26" ry="4" fill="url(#pool)"/>
<g class="patch"><g id="pbanner"><path d="M262 121L250 118L255 131L248 143L266 141ZM418 121L430 118L425 131L432 143L414 141Z" fill="#7d2f3b"/><path d="M258 119Q340 126 422 119V141Q340 148 258 141Z" fill="#b5475a"/><path d="M260 121.500Q340 128.500 420 121.500M260 138.500Q340 145.500 420 138.500" fill="none" stroke="#ffd84d" stroke-width="1" opacity=".8"/><path id="pbline" d="M260 137Q340 144 420 137" fill="none"/><text fill="#fff1b8" font-family="Pixelify Sans,sans-serif" font-weight="700" font-size="18" letter-spacing=".6" text-anchor="middle"><textPath href="#pbline" startOffset="50%">PATCH TUESDAY</textPath></text></g><g stroke="#7d5c3c" stroke-width="2.200" stroke-linecap="round"><path d="M424 251V172M466 251V172"/><path d="M420 226H470M420 199H470M422 176H468" stroke="#94704a" stroke-width="3"/><path d="M424 226L466 199M466 251L424 226" stroke-width="1.300"/></g><g id="pc0" transform="translate(266 224)"><path d="M0 -13L-2.500 -7.500L1.500 -3.500L-2 2L2.500 6L-.5 12M1.500 -3.500L6 -5.500M-2 2L-6.500 4M2.500 6L6 8.500" fill="none" stroke="#7f9dba" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".45"/><path d="M0 -13L-2.500 -7.500L1.500 -3.500L-2 2L2.500 6L-.5 12M1.500 -3.500L6 -5.500M-2 2L-6.500 4M2.500 6L6 8.500" fill="none" stroke="#060c14" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round"/></g><g id="ps0" transform="translate(266 224)" opacity="0"><rect x="-8" y="-12" width="9" height="7" rx="1.200" fill="#56779a"/><rect x="2" y="-12" width="6.500" height="7" rx="1.200" fill="#4b6b8c"/><rect x="-8" y="-4" width="6" height="7" rx="1.200" fill="#4b6b8c"/><rect x="-1" y="-4" width="9.500" height="7" rx="1.200" fill="#5d80a4"/><rect x="-8" y="4" width="10" height="7" rx="1.200" fill="#4f7092"/><rect x="3" y="4" width="5.500" height="7" rx="1.200" fill="#56779a"/></g><g id="pc1" transform="translate(310 224)"><path d="M0 -13L-2.500 -7.500L1.500 -3.500L-2 2L2.500 6L-.5 12M1.500 -3.500L6 -5.500M-2 2L-6.500 4M2.500 6L6 8.500" fill="none" stroke="#7f9dba" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".45"/><path d="M0 -13L-2.500 -7.500L1.500 -3.500L-2 2L2.500 6L-.5 12M1.500 -3.500L6 -5.500M-2 2L-6.500 4M2.500 6L6 8.500" fill="none" stroke="#060c14" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round"/></g><g id="ps1" transform="translate(310 224)" opacity="0"><rect x="-8" y="-12" width="9" height="7" rx="1.200" fill="#56779a"/><rect x="2" y="-12" width="6.500" height="7" rx="1.200" fill="#4b6b8c"/><rect x="-8" y="-4" width="6" height="7" rx="1.200" fill="#4b6b8c"/><rect x="-1" y="-4" width="9.500" height="7" rx="1.200" fill="#5d80a4"/><rect x="-8" y="4" width="10" height="7" rx="1.200" fill="#4f7092"/><rect x="3" y="4" width="5.500" height="7" rx="1.200" fill="#56779a"/></g><g id="pc2" transform="translate(372 224)"><path d="M0 -13L-2.500 -7.500L1.500 -3.500L-2 2L2.500 6L-.5 12M1.500 -3.500L6 -5.500M-2 2L-6.500 4M2.500 6L6 8.500" fill="none" stroke="#7f9dba" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".45"/><path d="M0 -13L-2.500 -7.500L1.500 -3.500L-2 2L2.500 6L-.5 12M1.500 -3.500L6 -5.500M-2 2L-6.500 4M2.500 6L6 8.500" fill="none" stroke="#060c14" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round"/></g><g id="ps2" transform="translate(372 224)" opacity="0"><rect x="-8" y="-12" width="9" height="7" rx="1.200" fill="#56779a"/><rect x="2" y="-12" width="6.500" height="7" rx="1.200" fill="#4b6b8c"/><rect x="-8" y="-4" width="6" height="7" rx="1.200" fill="#4b6b8c"/><rect x="-1" y="-4" width="9.500" height="7" rx="1.200" fill="#5d80a4"/><rect x="-8" y="4" width="10" height="7" rx="1.200" fill="#4f7092"/><rect x="3" y="4" width="5.500" height="7" rx="1.200" fill="#56779a"/></g><g id="pc3" transform="translate(414 224)"><path d="M0 -13L-2.500 -7.500L1.500 -3.500L-2 2L2.500 6L-.5 12M1.500 -3.500L6 -5.500M-2 2L-6.500 4M2.500 6L6 8.500" fill="none" stroke="#7f9dba" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".45"/><path d="M0 -13L-2.500 -7.500L1.500 -3.500L-2 2L2.500 6L-.5 12M1.500 -3.500L6 -5.500M-2 2L-6.500 4M2.500 6L6 8.500" fill="none" stroke="#060c14" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round"/></g><g id="ps3" transform="translate(414 224)" opacity="0"><rect x="-8" y="-12" width="9" height="7" rx="1.200" fill="#56779a"/><rect x="2" y="-12" width="6.500" height="7" rx="1.200" fill="#4b6b8c"/><rect x="-8" y="-4" width="6" height="7" rx="1.200" fill="#4b6b8c"/><rect x="-1" y="-4" width="9.500" height="7" rx="1.200" fill="#5d80a4"/><rect x="-8" y="4" width="10" height="7" rx="1.200" fill="#4f7092"/><rect x="3" y="4" width="5.500" height="7" rx="1.200" fill="#56779a"/></g><g id="pbar"><path d="M300 176V168M380 176V168" stroke="#4b637c" stroke-width="1.200"/><rect x="274" y="174" width="132" height="28" rx="5" fill="#0b1520" stroke="#ffd84d" stroke-opacity=".55"/><text id="ptext" x="340" y="186" fill="#ffefad" font-family="Inter,sans-serif" font-weight="600" font-size="9.500" text-anchor="middle"/><rect x="282" y="191" width="116" height="6" rx="3" fill="#22364a"/><rect id="pfill" x="282" y="191" width="0" height="6" rx="3" fill="#ffd84d"/></g><g id="psign"><path d="M512 251V222M552 251V222" stroke="#6b4a2c" stroke-width="3"/><rect x="488" y="203" width="88" height="29" rx="3" fill="#8a6540" stroke="#5a3d24" stroke-width="1.500"/><g fill="#fbeccb" font-family="Inter,sans-serif" font-weight="700" font-size="8.600" text-anchor="middle"><text x="532" y="215">Do not turn off</text><text x="532" y="226">your village</text></g></g><g id="pboard" display="none"><path d="M514 252L522 200M550 252L542 200M532 250V200" stroke="#6b4a2c" stroke-width="2.600" stroke-linecap="round"/><rect x="497" y="186" width="70" height="50" rx="2.500" fill="#1d3a34" stroke="#8a6540" stroke-width="3.200"/><path d="M503 231.500H509M555 190.500H561" stroke="#fff" stroke-width=".8" opacity=".25"/><g text-anchor="middle" fill="#e8f0ea" font-family="Inter,sans-serif" font-weight="600" font-size="7.600"><text x="532" y="199">Windows CVEs</text><text id="pcount" x="532" y="219" font-family="Lexend,Inter,sans-serif" font-weight="700" font-size="19" fill="#ffd84d"/><text id="pwhen" x="532" y="230"/></g></g></g>
<g id="cat" fill="none" stroke-linecap="round" stroke-linejoin="round"><g id="cawake"><g stroke="#070b11"><path id="cl0" stroke-width="3.6"/><path id="cl1" stroke-width="3.6"/></g><g stroke="#10161f"><path id="ctail" stroke-width="2.2"/><path id="cbody" stroke-width="9.4"/><path id="cneck" stroke-width="7.6"/><path id="cl2" stroke-width="3.6"/><path id="cl3" stroke-width="3.6"/></g><g fill="#10161f"><circle id="chaunch"/><path id="cears" stroke="#10161f" stroke-width=".8"/><ellipse id="chead" rx="5.9" ry="5.1"/><ellipse id="cmuz" rx="2.1" ry="1.7"/></g><g fill="#ffe066"><ellipse id="ce0"/><ellipse id="ce1"/></g></g><g id="cnap" opacity="0"><g id="cbreath"><path d="M-11.500 -4.200C-11.500 -10.500 -4.500 -12.400 1 -11.200C7 -10 10.500 -6.500 10 -2.500C9.700 .2 6 .3 0 .3C-7 .3 -11.500 .2 -11.500 -4.200Z" fill="#10161f"/><path d="M-6.500 -9.800C-9.500 -8.200 -9.800 -4.500 -7.500 -2.800" stroke="#263241" stroke-width=".9"/></g><path d="M-10.300 -2.600C-9 .3 -3 -.4 2.500 -.5" stroke="#263241" stroke-width="4.200"/><path d="M-10.300 -2.600C-9 .3 -3 -.4 2.500 -.5" stroke="#10161f" stroke-width="3"/><g><path d="M4 -7.200L3.700 -11.600L7.200 -9.100ZM9.200 -9.200L12.300 -11.300L12.600 -7Z" fill="#10161f" stroke="#10161f" stroke-width=".8"/><ellipse cx="8.300" cy="-4.700" rx="5.900" ry="4.700" fill="#10161f" stroke="#263241" stroke-width=".9"/><path d="M4 -7.600L3.900 -11L6.600 -9.200ZM9.900 -9.200L12.200 -10.800L12.300 -7.500Z" fill="#10161f"/><path d="M5.200 -4.700Q6.500 -3.500 7.800 -4.700M9.900 -4.700Q11.200 -3.500 12.500 -4.700" stroke="#d8bd52" stroke-width=".9"/><path d="M8.300 -3L8.850 -2.500L9.400 -3Z" fill="#7a5560" stroke="#7a5560" stroke-width=".5"/></g></g><g id="chat"><g class="sunny"><path d="M-3.500 0Q-3.600 -4.600 0 -4.700Q3.600 -4.600 3.500 0Z" fill="#e3bd6c"/><path d="M-3.550 -.9Q0 -2.500 3.550 -.9L3.550 -2.100Q0 -3.700 -3.500 -2.100Z" fill="#b5475a"/><path d="M-7.200 .7Q0 -2.300 7.200 .7Q0 2.900 -7.200 .7Z" fill="#efcb7c"/></g><g class="cold"><path d="M-3.900 .3Q-4 -5.800 0 -5.900Q4 -5.800 3.900 .3Z" fill="#3f8f8a"/><path d="M-3.700 -2.600Q0 -4 3.700 -2.600" fill="none" stroke="#bff0dc" stroke-width="1"/><path d="M-4 .2Q0 -1.500 4 .2" fill="none" stroke="#e4f3ee" stroke-width="2.300" stroke-linecap="round"/><circle cy="-6.800" r="1.700" fill="#e4f3ee"/></g><g class="spooky"><path d="M-3.700 .2L-2.200 -7Q-2.600 -10.500 -6.200 -12.200Q-.6 -13.400 1.500 -8.500L3.700 .2Z" fill="#4c3278"/><path d="M-3.450 -1.200L3.350 -1.200L3 -2.900L-3.050 -2.900Z" fill="#e08a35"/><rect x="-1.100" y="-3.300" width="2.300" height="2.400" fill="none" stroke="#ffd84d" stroke-width=".7"/><path d="M-7 .9Q0 -1.600 7 .9Q0 3 -7 .9Z" fill="#5b3d8e"/></g><g class="egg"><path d="M-3.600 .6C-6.400 -5 -6.200 -11.500 -4 -12C-1.900 -12.300 -1.300 -5.500 -1.600 .2ZM.2 .2C-.2 -6 1.600 -12.200 3.700 -11.700C5.800 -11 4.600 -4.500 2.300 .6Z" fill="#dfe5ec"/><path d="M-3.300 -1.500C-4.900 -5.500 -4.800 -9.600 -4 -10C-3 -10 -2.500 -5.500 -2.600 -1.500ZM.8 -1.500C.8 -5.500 2.300 -10 3.400 -9.700C4.300 -9.200 3.400 -5 2 -1.500Z" fill="#dc9aa8"/><path d="M-4 .7Q-.5 -1 3 .7" fill="none" stroke="#dfe5ec" stroke-width="1.500" stroke-linecap="round"/></g><g class="love" fill="#e05c76"><path d="M-2.600 -.4L-7 -3.700Q-8 -.4 -6.400 2.500ZM-2.600 -.4L1.700 -3.300Q2.600 -.2 1.200 2.500Z"/><circle cx="-2.600" cy="-.4" r="1.300" fill="#ffb3c0"/></g><g class="party"><path d="M-3.300 0L.6 -9.500L3.300 .4Q0 1.600 -3.300 0Z" fill="#c9566a"/><path d="M-1.900 -3.300L2.300 -2.600" stroke="#ffd84d" stroke-width="1.200"/><circle cx=".6" cy="-9.700" r="1.400" fill="#ffd84d"/></g><g class="santa"><path d="M-3.900 .4C-4.200 -3.600 -4.700 -5 -7.400 -3C-6.800 -7.600 -3.400 -9 -.6 -8.200C2.200 -7.400 3.800 -4 3.900 .4Z" fill="#b63f4c"/><path d="M-3.900 .3Q0 -1.700 3.900 .3" stroke="#dfe9f2" stroke-width="2.600"/><circle cx="-7.500" cy="-2.300" r="1.700" fill="#eef4f9"/></g></g></g>
<g id="yarn" opacity="0"><path id="ythread" fill="none" stroke="#c9607a" stroke-width=".9" stroke-linecap="round"/><g id="yball"><circle r="5.2" fill="#c9607a"/><path d="M-4.600 -1.800Q0 -4.600 4.300 -2.700M-5 .8Q0 -2 5 -.2M-4.200 3Q0 .6 4.700 2.200M-2.400 -4.500Q-3.800 0 -1.400 4.900M1.200 -5Q-.4 0 2 4.700" fill="none" stroke="#e79aac" stroke-width=".8" stroke-linecap="round"/></g></g>
<g class="patch"><g id="pg0" transform="translate(60 253)"><path id="pl0" fill="none" stroke="#3a1512" stroke-width=".9" stroke-linecap="round"/><ellipse rx="4.600" ry="3" cy="-3.200" fill="#d2543f"/><circle cx="4.300" cy="-3" r="1.900" fill="#3a1512"/><path d="M-1.800 -4.600h0M1.200 -2.500h0M-2.400 -2h0M1.500 -5h0" stroke="#3a1512" stroke-width="1.300" stroke-linecap="round"/><path d="M5.300 -4.500L7.200 -6.600M5.800 -3.900L8.200 -5.200" stroke="#3a1512" stroke-width=".7"/></g><g id="pg1" transform="translate(430 253)"><path id="pl1" fill="none" stroke="#3a1512" stroke-width=".9" stroke-linecap="round"/><ellipse rx="4.600" ry="3" cy="-3.200" fill="#d2543f"/><circle cx="4.300" cy="-3" r="1.900" fill="#3a1512"/><path d="M-1.800 -4.600h0M1.200 -2.500h0M-2.400 -2h0M1.500 -5h0" stroke="#3a1512" stroke-width="1.300" stroke-linecap="round"/><path d="M5.300 -4.500L7.200 -6.600M5.800 -3.900L8.200 -5.200" stroke="#3a1512" stroke-width=".7"/></g><g id="pg2" transform="translate(640 253)"><path id="pl2" fill="none" stroke="#3a1512" stroke-width=".9" stroke-linecap="round"/><ellipse rx="4.600" ry="3" cy="-3.200" fill="#d2543f"/><circle cx="4.300" cy="-3" r="1.900" fill="#3a1512"/><path d="M-1.800 -4.600h0M1.200 -2.500h0M-2.400 -2h0M1.500 -5h0" stroke="#3a1512" stroke-width="1.300" stroke-linecap="round"/><path d="M5.300 -4.500L7.200 -6.600M5.800 -3.900L8.200 -5.200" stroke="#3a1512" stroke-width=".7"/></g><text id="ptip" fill="#9be8a8" font-family="Inter,sans-serif" font-weight="700" font-size="9" text-anchor="middle" opacity="0">bug fixed!</text><g id="pzz" fill="#cfe0f0" font-family="Pixelify Sans,sans-serif"><text id="pz0" font-size="8" opacity="0">z</text><text id="pz1" font-size="11" opacity="0">z</text></g></g><g id="psparks" class="patch" fill="#ffe39a"><circle r="1.100" opacity="0"/><circle r="1.100" opacity="0"/><circle r="1.100" opacity="0"/><circle r="1.100" opacity="0"/><circle r="1.100" opacity="0"/><circle r="1.100" opacity="0"/><circle r="1.100" opacity="0"/><circle r="1.100" opacity="0"/></g><g class="bunnies"><g id="b0"><g fill="#b4c0cd"><path id="b0e0" fill="none" stroke="#b4c0cd" stroke-width="2.900" stroke-linecap="round"/><ellipse id="b0f0" ry="1.500"/></g><g fill="#d8dfe7"><ellipse id="b0body" ry="5.300"/><circle id="b0hip" r="4.700"/><ellipse id="b0f1" ry="1.600"/><ellipse id="b0p0" rx="1.500" ry="1.500"/><ellipse id="b0p1" rx="1.500" ry="1.500"/><circle id="b0head" r="3.900"/><path id="b0e1" fill="none" stroke="#d8dfe7" stroke-width="3" stroke-linecap="round"/></g><path id="b0in" fill="none" stroke="#d3909d" stroke-width="1.200" stroke-linecap="round"/><circle id="b0tail" r="2.200" fill="#eef2f6"/><g fill="#1a2230"><ellipse id="b0y0" ry=".95"/><ellipse id="b0y1" ry=".95"/></g><ellipse id="b0nose" ry=".6" fill="#d3909d"/></g><g id="b1"><g fill="#85694f"><path id="b1e0" fill="none" stroke="#85694f" stroke-width="2.900" stroke-linecap="round"/><ellipse id="b1f0" ry="1.500"/></g><g fill="#a98a70"><ellipse id="b1body" ry="5.300"/><circle id="b1hip" r="4.700"/><ellipse id="b1f1" ry="1.600"/><ellipse id="b1p0" rx="1.500" ry="1.500"/><ellipse id="b1p1" rx="1.500" ry="1.500"/><circle id="b1head" r="3.900"/><path id="b1e1" fill="none" stroke="#a98a70" stroke-width="3" stroke-linecap="round"/></g><path id="b1in" fill="none" stroke="#d3909d" stroke-width="1.200" stroke-linecap="round"/><circle id="b1tail" r="2.200" fill="#eef2f6"/><g fill="#1a2230"><ellipse id="b1y0" ry=".95"/><ellipse id="b1y1" ry=".95"/></g><ellipse id="b1nose" ry=".6" fill="#d3909d"/></g></g>
<g id="knight"><g fill="#4b6786"><rect class="kl" x="-4" y="-16" width="4.5" height="16" rx="2"/><rect class="kl" x="1" y="-16" width="4.5" height="16" rx="2"/></g><path id="cape" fill="#8c3d48"/><g id="kbody"><rect x="-5" y="-34" width="11" height="21" rx="4" fill="#6885a3"/><rect x="-5" y="-20" width="11" height="2.500" fill="#6b4a2c"/></g><g id="khead"><path d="M-6 -35V-41Q-5 -48 1 -48Q7 -48 8 -41V-35Q1 -31 -6 -35Z" fill="#8ba7c2"/><rect id="kvisor" y="-42" height="2.200" rx="1" fill="#142130"/></g><path id="kplume" class="plume" fill="#a84a55"/><g class="santa"><g id="khat"><path id="khatd" fill="#b63f4c"/><path d="M-3.900 .3Q0 -1.700 3.900 .3" fill="none" stroke="#dfe9f2" stroke-width="2.600" stroke-linecap="round"/><circle id="kpom" r="1.700" fill="#eef4f9"/></g></g><g id="kstick" opacity="0"><path d="M10 -26L30 -31" stroke="#8a6644" stroke-width="1.300" stroke-linecap="round"/><rect x="26.500" y="-34" width="7.500" height="6" rx="2" transform="rotate(-14 30 -31)" id="kmallow" fill="#fff6e6"/></g><g id="krose"><g class="bloom"><path d="M0 7L.6 -4M.4 2.500Q4 1 4.200 -3Q.9 -1.500 .4 2.500" fill="none" stroke="#5f9068" stroke-width="1.300" stroke-linecap="round"/><path d="M-2.700 -9.500L-1 -7.800L.7 -10.200L2.400 -7.800L4.100 -9.500Q4.900 -3.700 .7 -3.500Q-3.500 -3.700 -2.700 -9.500Z" fill="#f0c25c"/></g><g class="love"><path d="M0 7L.6 -4M.4 1.500Q3.500 1 4 -1.500Q1 -1.500 .4 1.500" fill="none" stroke="#5f9a6a" stroke-width="1.200" stroke-linecap="round"/><circle cx=".7" cy="-6" r="3.500" fill="#d9485f"/><path d="M-1 -6.800Q.7 -9 2.400 -6.800M-.8 -5Q.8 -6.800 2.300 -4.800" fill="none" stroke="#ff9aab" stroke-width=".9" stroke-linecap="round"/></g></g><rect id="karm" y="-29" height="3.500" rx="1.700" fill="#8ba7c2"/><g id="khammer" class="patch"><path d="M11 3V-12" stroke="#7d5c3c" stroke-width="2" stroke-linecap="round"/><path d="M6 -15.500h10.500l1 -.8v5.800l-1 -.8h-10.500q-1.500 -2.100 0 -4.200Z" fill="#a9b9c8"/><rect x="0" y="-1.750" width="12.500" height="3.500" rx="1.700" fill="#8ba7c2"/></g><g id="klamp"><circle cx="14" cy="-19" r="17" fill="url(#glow)" opacity=".75"/><path d="M14 -28V-24" stroke="#4b637c" stroke-width="1"/><rect x="11.500" y="-24" width="5" height="8" rx="2" fill="#ffd97a"/><g class="spooky"><path d="M9.500 -20Q14 -29 18.500 -20" fill="none" stroke="#2a2030" stroke-width="1"/><g transform="translate(14 -10.500) scale(.86)"><path d="M-.8 -12.200Q-1 -15 1.800 -15.600L2.600 -14.200Q1 -13.800 1.200 -12Z" fill="#56703f"/><ellipse cx="-4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cx="4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cy="-6.100" rx="5" ry="6.300" fill="#d9742c"/><path d="M-2.200 -11.600Q-4.600 -6 -2.200 -.6M2.200 -11.600Q4.600 -6 2.200 -.6" fill="none" stroke="#b4571d" stroke-width=".7"/><path class="flicker" d="M-4.400 -9.200L-1.700 -7.700L-4.400 -6.700ZM4.400 -9.200L1.700 -7.700L4.400 -6.700ZM-4.600 -2.200Q0 -6.400 4.600 -2.200Q2.500 -3.300 1.200 -2.800L.6 -1.800L-.6 -1.800L-1.200 -2.800Q-2.500 -3.300 -4.600 -2.200Z" fill="#ffd765"/></g></g></g></g>
<svg x="126" y="190" width="70" height="70" viewBox="-80 10 460 460" overflow="visible"><ellipse cx="200" cy="449" rx="128" ry="9" fill="#050a10" opacity=".55"/>
<g fill="#4a5f76"><rect x="319" y="140" width="11" height="308" rx="5.500"/></g><rect x="313" y="122" width="23" height="23" rx="6" fill="#d9b843"/><g class="love" transform="translate(324.500 128)"><path d="M0 .95C-1.250 .100 -1.050 -.850 -.500 -.850C-.180 -.850 0 -.620 0 -.420C0 -.620 .180 -.850 .500 -.850C1.050 -.850 1.250 .100 0 .95Z" transform="scale(34)" fill="#ff6f8b" opacity=".18"/><path d="M0 .95C-1.250 .100 -1.050 -.850 -.500 -.850C-.180 -.850 0 -.620 0 -.420C0 -.620 .180 -.850 .500 -.850C1.050 -.850 1.250 .100 0 .95Z" transform="scale(22)" fill="#ef6480"/><path d="M-11 -9Q-15 -5 -13 1" fill="none" stroke="#ffc3cd" stroke-width="3" stroke-linecap="round"/></g>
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
<g class="santa"><path d="M126 72C134 12 170 -34 214 -36C266 -38 298 4 304 52C290 30 274 24 262 30C270 44 274 58 274 72Z" fill="#b63f4c"/><path d="M262 30C250 12 236 4 222 4" fill="none" stroke="#8f2f3b" stroke-width="6" stroke-linecap="round"/><path d="M124 74Q200 40 276 74" fill="none" stroke="#dfe9f2" stroke-width="27" stroke-linecap="round"/><circle cx="305" cy="62" r="17" fill="#eef4f9"/></g><g class="bloom"><path d="M124 80Q200 26 276 80" fill="none" stroke="#5f9068" stroke-width="9" stroke-linecap="round"/><path d="M150 62l-8 -13M183 49l-4 -15M218 49l6 -14M250 62l10 -12" stroke="#5f9068" stroke-width="7" stroke-linecap="round"/><g transform="translate(136 72) rotate(10)"><path d="M0 -8v0M7.600 -2.500v0M4.700 6.500v0M-4.700 6.500v0M-7.600 -2.500v0" stroke="#f2a9bd" stroke-width="12" stroke-linecap="round"/><circle r="4.500" fill="#ffd97a"/></g><g transform="translate(166 53) rotate(40)"><path d="M0 -8v0M7.600 -2.500v0M4.700 6.500v0M-4.700 6.500v0M-7.600 -2.500v0" stroke="#e9eef4" stroke-width="12" stroke-linecap="round"/><circle r="4.500" fill="#ffd97a"/></g><g transform="translate(200 46) rotate(0)"><path d="M0 -8v0M7.600 -2.500v0M4.700 6.500v0M-4.700 6.500v0M-7.600 -2.500v0" stroke="#f2a9bd" stroke-width="12" stroke-linecap="round"/><circle r="4.500" fill="#ffd97a"/></g><g transform="translate(234 53) rotate(25)"><path d="M0 -8v0M7.600 -2.500v0M4.700 6.500v0M-4.700 6.500v0M-7.600 -2.500v0" stroke="#c9b3ee" stroke-width="12" stroke-linecap="round"/><circle r="4.500" fill="#ffd97a"/></g><g transform="translate(264 72) rotate(50)"><path d="M0 -8v0M7.600 -2.500v0M4.700 6.500v0M-4.700 6.500v0M-7.600 -2.500v0" stroke="#e9eef4" stroke-width="12" stroke-linecap="round"/><circle r="4.500" fill="#ffd97a"/></g></g><g class="patch"><rect x="284" y="262" width="66" height="96" rx="4" fill="#e9dcc0"/><rect x="278" y="254" width="78" height="14" rx="7" fill="#cdbb95"/><rect x="278" y="352" width="78" height="14" rx="7" fill="#cdbb95"/><path d="M308 284H338M308 302H338M308 320H338M308 338H330" stroke="#8a7a5c" stroke-width="5" stroke-linecap="round"/><path d="M291 283l4 4l6 -8M291 301l4 4l6 -8M291 319l4 4l6 -8" fill="none" stroke="#4f9a63" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><g class="party"><path d="M164 44Q200 24 238 46L212 -44Z" fill="#c9566a"/><path d="M177 11Q204 -1 229 14M191 -20Q208 -27 219 -19" fill="none" stroke="#ffd84d" stroke-width="8"/><circle cx="212" cy="-46" r="11" fill="#ffd84d"/></g><rect x="189" y="203" width="22" height="22" rx="6" fill="#e6c348"/>
<g id="lantern"><circle id="halo" cx="30" cy="308" r="98" fill="url(#glow)"/><path d="M14 272Q14 242 31 242Q46 242 46 272" fill="none" stroke="#4b637c" stroke-width="5"/>
<g class="lbody"><rect x="-1" y="268" width="62" height="13" rx="5" fill="#4b637c"/><rect x="4" y="279" width="52" height="64" rx="6" fill="#2c4056"/>
<g fill="#ffdf6b"><rect x="10" y="285" width="18" height="24" rx="3"/><rect x="32" y="285" width="18" height="24" rx="3"/><rect x="10" y="313" width="18" height="24" rx="3"/><rect x="32" y="313" width="18" height="24" rx="3"/></g><rect x="0" y="341" width="60" height="9" rx="4" fill="#4b637c"/></g><g class="spooky"><g transform="translate(30 352) scale(6.6)"><path d="M-.8 -12.200Q-1 -15 1.800 -15.600L2.600 -14.200Q1 -13.800 1.200 -12Z" fill="#56703f"/><ellipse cx="-4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cx="4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cy="-6.100" rx="5" ry="6.300" fill="#d9742c"/><path d="M-2.200 -11.600Q-4.600 -6 -2.200 -.6M2.200 -11.600Q4.600 -6 2.200 -.6" fill="none" stroke="#b4571d" stroke-width=".7"/><path class="flicker" d="M-4.600 -7.400L-1.600 -7L-3.300 -9.800ZM4.600 -7.400L1.600 -7L3.300 -9.800ZM-5 -4.600L-3 -3.700L-1.500 -4.700L0 -3.600L1.500 -4.700L3 -3.700L5 -4.600Q3.600 -1.300 0 -1.300Q-3.600 -1.300 -5 -4.600Z" fill="#ffd765"/></g></g></g></svg>
</svg>`;

  function startVillage() {
const $=s=>root.getElementById(s),NS='http://www.w3.org/2000/svg';
const P=[[333,98,14,20],[307,146,18,25],[331,146,18,25],[355,146,18,25],[277,164,14,20],[389,158,14,20],[227,196,14,20],[439,196,14,20],[20,209,13,17],[39,209,13,17],[73,194,14,19],[95,194,14,19],[73,222,14,18],[502,207,13,17],[521,207,13,17],[557,190,15,21],[580,190,15,21],[557,220,14,18],[618,211,13,17],[640,211,13,17],[-46,209,13,17],[-27,209,13,17],[-110,191,13,17],[-81,191,13,17],[-234,209,13,17],[-213,209,13,17],[-294,197,13,17],[-269,197,13,17],[706,208,13,17],[727,208,13,17],[766,191,13,17],[795,191,13,17],[890,211,13,17],[909,211,13,17],[946,199,13,17],[971,199,13,17]];
const C={
wizard:'<path d="M7 2L11 11H3Z" fill="#46377d"/><rect x="1.5" y="10" width="11" height="1.8" rx=".9" fill="#372b66"/><circle cx="7" cy="13" r="2.6" fill="#d9a67e"/><path d="M4.4 13.5Q7 21 9.6 13.5Z" fill="#f4f1e8"/><path d="M2 20Q3 16 5 16L7 19L9 16Q11 16 12 20Z" fill="#46377d"/>',
ghost:'<path d="M2.5 20V11Q3 5 7 5Q11 5 11.5 11V20Q10 17.5 8.5 19.5Q7 17.5 5.500 19.5Q4 17.5 2.500 20Z" fill="#f7fbff"/><circle cx="5.5" cy="11" r="1.1" fill="#1c2a3c"/><circle cx="8.7" cy="11" r="1.1" fill="#1c2a3c"/><ellipse cx="7" cy="14" rx="1" ry="1.3" fill="#1c2a3c"/>',
cat:'<path d="M2.5 20V8L5 10H9L11.5 8V20Z" fill="#1a2233"/><circle cx="5.3" cy="13" r="1.1" fill="#7fe09a"/><circle cx="8.7" cy="13" r="1.1" fill="#7fe09a"/>',
knight:'<path d="M3 17V10Q3 6 7 6Q11 6 11 10V17Z" fill="#6f879f"/><rect x="4" y="10.5" width="6" height="1.6" fill="#142130"/><path class="plume" d="M7 6Q8 2 12 4Q9 4.5 8 7Z" fill="#a84a55"/><g class="santa"><g transform="translate(7.1 8.4) scale(0.95)"><path d="M-3.900 .4C-4.200 -3.600 -4.700 -5 -7.400 -3C-6.800 -7.600 -3.400 -9 -.6 -8.200C2.200 -7.400 3.800 -4 3.900 .4Z" fill="#b63f4c"/><path d="M-3.900 .3Q0 -1.700 3.900 .3" fill="none" stroke="#dfe9f2" stroke-width="2.600" stroke-linecap="round"/><circle cx="-7.500" cy="-2.300" r="1.700" fill="#eef4f9"/></g></g><path d="M1.5 20Q2 16.5 7 16.5Q12 16.5 12.5 20Z" fill="#4b6786"/>',
queen:'<path d="M3.5 8L4 4L5.7 6L7 3L8.3 6L10 4L10.5 8Z" fill="#b9771c"/><path d="M3 18V10Q3 7.5 7 7.5Q11 7.5 11 10V18Z" fill="#6b3428"/><circle cx="7" cy="11.5" r="2.8" fill="#e2b48d"/><path d="M2 20Q3 15.5 7 15.5Q11 15.5 12 20Z" fill="#8c3d58"/><g class="love"><path d="M0 .95C-1.250 .100 -1.050 -.850 -.500 -.850C-.180 -.850 0 -.620 0 -.420C0 -.620 .180 -.850 .500 -.850C1.050 -.850 1.250 .100 0 .95Z" transform="translate(11.300 4.300) scale(2.200)" fill="#ff6f8b"/></g>'};
C.pumpkin='<path d="M1.500 20Q2 15.500 7 15.500Q12 15.500 12.500 20Z" fill="#2b2140"/><g transform="translate(7 16.800) scale(.86)"><path d="M-.8 -12.200Q-1 -15 1.800 -15.600L2.600 -14.200Q1 -13.800 1.200 -12Z" fill="#56703f"/><ellipse cx="-4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cx="4.200" cy="-6" rx="4.600" ry="5.900" fill="#b4571d"/><ellipse cy="-6.100" rx="5" ry="6.300" fill="#d9742c"/><path d="M-2.200 -11.600Q-4.600 -6 -2.200 -.6M2.200 -11.600Q4.600 -6 2.200 -.6" fill="none" stroke="#b4571d" stroke-width=".7"/><path d="M-4.600 -7.400L-1.600 -7L-3.300 -9.800ZM4.600 -7.400L1.600 -7L3.300 -9.800ZM-5 -4.600L-3 -3.700L-1.500 -4.700L0 -3.600L1.500 -4.700L3 -3.700L5 -4.600Q3.600 -1.300 0 -1.300Q-3.600 -1.300 -5 -4.600Z" fill="#ffd765"/></g>';C.bones='<path d="M2 20Q3 16.500 7 16.500Q11 16.500 12 20Z" fill="#1c2436"/><path d="M7 15.500V20M4.300 17.800Q7 16.800 9.700 17.800M4.600 19.400Q7 18.600 9.400 19.400" fill="none" stroke="#dfe5ea" stroke-width=".9"/><path d="M3 9.500Q3 5.500 7 5.500Q11 5.500 11 9.500Q11 11.600 9.600 12.300V14.300H4.400V12.300Q3 11.600 3 9.500Z" fill="#e6ebef"/><circle cx="5.300" cy="9.700" r="1.250" fill="#1c2436"/><circle cx="8.700" cy="9.700" r="1.250" fill="#1c2436"/><path d="M7 11.200L6.500 12.100H7.500ZM5.800 13.200V14.300M7 13.200V14.300M8.200 13.200V14.300" stroke="#1c2436" stroke-width=".5"/>';
const SPOOK=['ghost','ghost','pumpkin','bones','wizard','cat'],names=Object.keys(C).filter(n=>n!=='pumpkin'&&n!=='bones'),dark=[4,9,12,14,17,19,20,23,27,29,30,34],arch=(x,y,w,h)=>`M${x} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V${y+h}Z`;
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
// every idle motion repeats within 96 s, so the scene can loop cleanly
const CV=16,CT_=.8,DU=.62; // cat speed, step time, share of a step with the paw on the ground
const RV=115,RS=34; // running speed, length of one bound
let flee=null; // set when the mouse scares the cat: where, when, which way and how far it runs
const clamp=v=>Math.max(0,Math.min(1,v));
const running=t=>{const q=t-flee.t,a=.3,b=.4,far=flee.far/RV,end=far+(a+b)/2,p=q-end; // p: time since it stopped
 const w=q<a?q*q/(2*a):q<end-b?q-a/2:p<0?far-p*p/(2*b):far,r=Math.min(clamp(q/.2),clamp(-p/b)),u=clamp(q/.22);
 const c={x:flee.x+flee.dir*RV*w,d:flee.d0===flee.dir?flee.dir:flee.d0+(flee.dir-flee.d0)*u,m:r,turn:0,sit:flee.sit*clamp(1-q/.18),r,go:RV*w/RS};
 if(flee.look&&q<.18)c.look=flee.look*(1-q/.18);
 // stopped: sit down, look back over the shoulder, then stand up again
 if(p>0){const left=flee.stay-p;c.sit=clamp(Math.min(p/.8,left/1.1));c.look=1.6*clamp(Math.min((p-.6)/.35,(left-1.2)/.4))}
 return c};
let roast=0; // seconds the marshmallow has been over the fire (summer)
let held=null; // set while someone carries the cat
let nap=0; // 0 awake, 1 curled up asleep (Patch Tuesday)
let play=null; // set while the cat plays with a ball of yarn
function drawCat(c,t){
 const r=c.r||0,wv=r&&S(c.go*T),low=c.low||0,sw_=c.swat||0;
 const s=c.sit*c.sit*(3-2*c.sit),mix=(a,b)=>a+(b-a)*s,d=c.d,side=Math.sqrt(Math.max(0,1-d*d)),X=x=>x*d,n=v=>v.toFixed(2),ph=t/CT_;
 const bob=.35*c.m*S(ph*T*2)*(1-r)-r*(1.2+1.3*wv),breath=.25*S(t*T/3.2)*s;
 const hx=mix(-8,-4.5)+.7*low*S(t*24),hy=mix(-11,-6)+bob,sx=mix(7,3.6),sy=mix(-11.4,-12.8)-bob*.6-breath+3*low;
 // body: spine from hips to shoulders
 put($('cbody'),'d',`M${n(X(hx))} ${n(hy)}Q${n(X((hx+sx)/2-mix(0,1.5)))} ${n((hy+sy)/2+mix(.7,-1.2))} ${n(X(sx))} ${n(sy)}`);
 put($('chaunch'),'cx',n(X(hx+mix(0,.4))));put($('chaunch'),'cy',n(hy+mix(.4,.7)));put($('chaunch'),'r',n(mix(5,6.2)));
 // legs: hind-far, front-far, hind-near, front-near, stepping one after another like a real cat
 [[0,-1,.5],[1,-1,.75],[0,1,0],[1,1,.25]].forEach(([front,z,o],i)=>{
  const p=((ph+o)%1+1)%1,st=CV*DU*CT_,w=p<DU?0:(p-DU)/(1-DU),e=w*w*(3-2*w);
  const wk=(p<DU?st/2-st*p/DU:-st/2+st*e)*c.m,wl=(w?S(Math.PI*w):0)*(1.7*c.m+1.2*c.turn);
  // running: front paws together, back paws together
  const g=r&&(c.go+(front?.5:0)+z*.04)*T,paw=i===3?sw_:0,step=wk+r*(6.5*Math.cos(g)-wk)+7*paw,lift=wl+r*(Math.max(0,-S(g))*3.6-wl)+5*paw;
  const jx=front?sx+.3:hx-.6,jy=front?sy+3:hy+1.6,fx=(front?mix(7.4,5):mix(-8.4,.6))+z*.5*(1-s*front*.4)+step,fy=-1.1-lift;
  // simple one-piece legs: hip straight to paw
  const zz=z*2.1*side;put($('cl'+i),'d',`M${n(X(jx)+zz)} ${n(jy)}L${n(X(fx)+zz)} ${n(fy-.6)}`)});
 // head: turns towards you now and then while sitting
 const look=c.look??s*Math.max(0,S(t*T/9))*.85,hd=d*(1-look),hX=X(mix(13.6,6.2)),hY=mix(-18,-21.2)+3.6*low+bob*.5-breath-.5*c.m*S(ph*T*2+1),f=Math.asin(Math.max(-1,Math.min(1,hd)));
 put($('cneck'),'d',`M${n(X(sx))} ${n(sy-.5)}L${n(hX-hd*1.2)} ${n(hY+1.2)}`);put($('chat'),'transform',`translate(${n(hX-.9*hd)} ${n(hY-4.3)}) scale(${hd<0?-1:1} 1)`);
 put($('chead'),'cx',n(hX));put($('chead'),'cy',n(hY));put($('cmuz'),'cx',n(hX+4.6*Math.sin(f)));put($('cmuz'),'cy',n(hY+1.7));
 put($('cears'),'d',[-1,1].map(k=>{const x=hX-1.3*hd+3.7*Math.sin(f+k*1.15)*(1-.2*Math.abs(hd));return`M${n(x-2)} ${n(hY-3)}L${n(x+k*.6*Math.cos(f))} ${n(hY-7.8)}L${n(x+2)} ${n(hY-3)}Z`}).join(''));
 const bl=t%4.6>4.4?.15:1;
 [-1,1].forEach((k,i)=>{const a=f+k*.52,v=Math.cos(a);put($('ce'+i),'cx',n(hX+4.7*Math.sin(a)));put($('ce'+i),'cy',n(hY-.5));put($('ce'+i),'rx',n(Math.max(0,Math.min(1.35,v*2))));put($('ce'+i),'ry',n(1.4*bl));put($('ce'+i),'opacity',v>.12?1:0)});
 // tail: held up and swaying on a walk, curled on the ground when sitting
 const sw=S(t*T/2.4),tw=S(t*T/3.1)*Math.max(0,S(t*T/7));
 const rn=(a,b)=>a+(b-a)*r; // running: tail streams out behind
 put($('ctail'),'d',`M${n(X(mix(-11.4,-8.6)))} ${n(mix(-12.4,-3)+bob)}C${n(X(rn(mix(-16.5,-13),-16)))} ${n(rn(mix(-12,-1),-15+bob))} ${n(X(rn(mix(-15.5+sw,-17),-20)))} ${n(rn(mix(-20,-.8),-17+wv))} ${n(X(rn(mix(-18.5+1.8*sw,-19),-25)))} ${n(rn(mix(-24.5,-3.4-2.2*tw),-16-2*wv))}`);
 // asleep: curled up in a ball, breathing slowly. The hat moves to where the head is
 const z=c.nap||0,k=c.d<0?-1:1;put($('cawake'),'opacity',n(1-Math.max(0,z*1.6-.6)));put($('cnap'),'opacity',n(Math.min(1,z*1.6)));
 if(z>0){put($('cnap'),'transform',`scale(${k} ${n(.75+.25*z)})`);put($('cbreath'),'transform',`scale(1 ${(1+.035*S(t*T/3.6)).toFixed(3)})`);if(z>.5)put($('chat'),'transform',`translate(${n(7.700*k)} -8.700) scale(${k} 1)`)}
 put($('cat'),'transform',`translate(${n(c.x)} ${n(252-(c.y||0))})`)}
// the knight turns like the cat: each shape has a side view and a front view, and d (1 right, 0 front, -1 left) blends them
const blend=(d,side,front)=>{const k=d<0?-1:1,w=Math.abs(d);return side.map((p,i)=>`${(k*(p[0]*w+front[i][0]*(1-w))).toFixed(2)} ${(p[1]*w+front[i][1]*(1-w)).toFixed(2)}`)};
function turnKnight(d,cf){
 const f=Math.sqrt(Math.max(0,1-d*d)),n=v=>v.toFixed(2);
 put($('kbody'),'transform',`translate(${n(.5*d-.5)} 0)`);put($('khead'),'transform',`translate(${n(d-1)} 0)`);
 const vw=7+2*f;put($('kvisor'),'width',n(vw));put($('kvisor'),'x',n(1+3.5*d-vw/2));
 const a=Math.max(3.5,12*Math.abs(d));put($('karm'),'width',n(a));put($('karm'),'x',n(8*d-a/2));put($('karm'),'y',n(-29+1.5*f));put($('krose'),'transform',`translate(${n(10.5*d)} ${n(-28+1.5*f)})`);
 let p=blend(d,[[-3,-34],[-12+cf,-24],[-12+cf,-10],[-5,-9],[3,-14],[0,-24],[-3,-34]],[[-5,-34],[-9.5,-22],[-9,-9],[0,-7.5],[9,-9],[9.5,-22],[5,-34]]);
 put($('cape'),'d',`M${p[0]}Q${p[1]} ${p[2]}Q${p[3]} ${p[4]}Q${p[5]} ${p[6]}Z`);
 p=blend(d,[[1,-47],[-2,-56],[-10,-53],[-4,-50],[-3,-45]],[[3,-47],[3.5,-53],[0,-56],[-3.5,-53],[-3,-47]]);put($('kplume'),'d',`M${p[0]}Q${p[1]} ${p[2]}Q${p[3]} ${p[4]}Z`);
 p=blend(d,[[-3.9,.4],[-4.2,-3.6],[-4.7,-5],[-7.4,-3],[-6.8,-7.6],[-3.4,-9],[-.6,-8.2],[2.2,-7.4],[3.8,-4],[3.9,.4],[-7.5,-2.3]],[[-3.9,.4],[-4.1,-2.4],[-4,-4.4],[-3.3,-5.9],[-2.6,-7.4],[-1.5,-8.5],[0,-8.5],[2.2,-8.5],[3.8,-4.6],[3.9,.4],[0,-9]]);
 put($('khat'),'transform',`translate(${n(d)} -44.5) scale(1.85)`);put($('khatd'),'d',`M${p[0]}C${p[1]} ${p[2]} ${p[3]}C${p[4]} ${p[5]} ${p[6]}C${p[7]} ${p[8]} ${p[9]}Z`);
 put($('kpom'),'transform',`translate(${p[10]})`)}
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
 if(kk){const kn=path(kk,kt,.8),e=kk.length-1,s0=kt-kk[0][0],s1=kk[e][0]-kt,A=DOORS[kk[0][1]],B=DOORS[kk[e][1]];let z=1,o=1;
  if(A&&s0<1){z=A+(1-A)*s0;o=Math.min(1,s0/.35)}if(B&&s1<1){z=B+(1-B)*s1;o=Math.min(1,s1/.35)}
  if(A)put($('d'+kk[0][1]),'opacity',Math.max(0,Math.min(1,(1.8-s0)/.8)).toFixed(3));
  if(B&&s1<1.8)put($('d'+kk[e][1]),'opacity',Math.min(1,(1.8-s1)/.8,s1/.5).toFixed(3));
  put($('knight'),'opacity',o.toFixed(3));put($('knight'),'transform',`translate(${kn.x.toFixed(2)} ${(249+3*Math.min(1,(z-.5)*2)-kn.m*(.5-.5*Math.cos(t*T/.4))).toFixed(1)}) scale(${z.toFixed(3)})`);
  root.querySelectorAll('.kl').forEach((e,i)=>put(e,'transform',`translate(${(.75*kn.d-.75).toFixed(2)} 0) rotate(${((20*kn.m+7*kn.turn)*S(t*T/.8+i*Math.PI)).toFixed(1)} ${[-2,3][i]} -16)`));
  const sw=(1.5+5*kn.m)*S(t*T/1.6);put($('klamp'),'transform',`translate(${(14*kn.d-14).toFixed(2)} ${(1.5*kn.turn).toFixed(2)}) rotate(${(sw*kn.d).toFixed(2)} 14 -28)`);
  put($('kpool'),'transform',`translate(${(kn.x+kn.d*z*(14-.45*sw)).toFixed(2)} 255) scale(${z.toFixed(3)})`);put($('kpool'),'opacity',(o*(.9+.1*S(t*T/.9))).toFixed(3));
  const cf=kn.m*1.5*S(t*T/.8)+(1-kn.m)*(2.5+.4*S(t*T/3));turnKnight(kn.d,cf);
  if(host.camp){const at=!host.fix&&!kn.m&&Math.abs(kn.x-host.camp-28)<2&&kn.d<-.9&&host.classList.contains('is-snowed');roast=at?roast+dt:0;put($('kstick'),'opacity',Math.min(1,roast*2).toFixed(2));put($('klamp'),'opacity',(1-Math.min(1,roast*2)).toFixed(2));
   if(at){const g=Math.min(1,roast/17),c=(a,b)=>Math.round(a+(b-a)*g);put($('kstick'),'transform',`scale(-1 1) rotate(${(2.200*S(t*T/3.4)).toFixed(2)} 11 -27)`);put($('kmallow'),'fill',`rgb(${c(255,176)},${c(246,112)},${c(230,52)})`)}}
  if(host.fix)put($('khammer'),'transform',`translate(${(2*kn.d).toFixed(2)} -27) scale(${kn.d.toFixed(2)} 1) rotate(${(host.fix.ang||0).toFixed(1)})`)}
 const ct=live?t:t%96,cc=CT.find(k=>ct>=k[0][0]&&ct<=k[k.length-1][0]),c=held?held.cat:play?play.cat:flee?running(t):cc?path(cc,ct,1):null;put($('cat'),'opacity',+!!c);nap=c&&!held&&!play&&!flee&&(host.fix||host.camp&&Math.abs(c.x-host.camp+29)<3)&&c.sit>.9?Math.min(1,nap+dt/.7):0;if(c){c.nap=nap*nap*(3-2*nap);drawCat(c,t)}
 put($('yarn'),'opacity',play?play.o.toFixed(2):0);
 if(play){const b=play.ball,h=Math.min(1,b.y/30),k=b.way;put($('yarn'),'transform',`translate(${b.x.toFixed(2)} ${(247.6-b.y).toFixed(2)})`);put($('yball'),'transform',`rotate(${b.turn.toFixed(1)})`);
  put($('ythread'),'d',`M${-k*3} 4Q${-k*9} ${(6+4*h).toFixed(1)} ${-k*12} ${(4+7*h).toFixed(1)}T${-k*19} ${(4.6+9*h).toFixed(1)}`)}
 const f=1.6*S(t*T/2);put($('flag'),'d',`M340 46V32Q349 ${34+f} 358 ${31-f}Q354 ${36-f} 357 ${41-f}Q349 ${42+f} 341 41Z`);
}
function enter(i,n,h=1){const w=W[i];w.h=h;w.busy=true;w.on=true;w.who.innerHTML=C[n];w.up=true}
function leave(i){W[i].up=false}
// two bunnies (spring only). Round parts simply move around the body, so they turn like real things and never look flat
const bun=[{x:262,d:1},{x:415,d:-1}].map(b=>({...b,face:b.d,y:0,mode:'rest',wait:1+Math.random()*3,goal:b.x,up:0,low:0,ear:0,twitch:0,q:0,far:0,v:0,jumps:0}));
function drawBunny(b,i){
 const p='b'+i,d=b.d,s=Math.sqrt(Math.max(0,1-d*d)),n=v=>v.toFixed(2),X=x=>n(x*d),air=Math.min(1,b.y/5),g=(id,o)=>{const e=$(p+id);for(const k in o)put(e,k,o[k])};
 const hx=5.600-2.600*b.up+1.200*air,hy=-11.500-4.600*b.up+7*b.low-.6*air,f=Math.asin(Math.max(-1,Math.min(1,d))),lean=b.up*2.200;
 g('',{transform:`translate(${n(b.x)} ${n(252-b.y)}) rotate(${n(b.pitch*d||0)} 0 -5)`});
 g('body',{cx:X(.8-lean*.3),cy:n(-6.200-b.up*1.600),rx:n(5+2.200*Math.abs(d)*(1-b.up*.5)+1.200*air*Math.abs(d))});g('hip',{cx:X(-3-1.200*air),cy:n(-5)});
 g('tail',{cx:X(-7.600-1.500*air),cy:-5.400});
 g('f0',{cx:n(-2*d-5*air*d-2.200*s),cy:n(-1.200+air*.6),rx:n(1.700+2.400*Math.abs(d))});g('f1',{cx:n(-1.400*d-5*air*d+2.200*s),cy:n(-1.100+air*.6),rx:n(1.700+2.500*Math.abs(d))});
 [-1,1].forEach((k,j)=>g('p'+j,{cx:n((5+2.500*air-lean)*d+k*1.700*s+k*.5*d),cy:n(-1.300-5*b.up-1.500*air)}));
 g('head',{cx:X(hx),cy:n(hy)});g('nose',{cx:n((hx)*d+3.800*Math.sin(f)),cy:n(hy+.9),rx:n(.5+.4*s)});
 let inner='';[-1,1].forEach((k,j)=>{const bx=(hx-1)*d+k*1.700*s-k*.5*d,back=(2.500+5*air+b.ear*(j?1:.3)*2.500)*d,tip=8.500-3*air,x1=bx-back+k*1.300*s,y1=hy-2.800-tip;
  g('e'+j,{d:`M${n(bx)} ${n(hy-2.600)}Q${n(bx-back*.2)} ${n(hy-3-tip*.6)} ${n(x1)} ${n(y1)}`});if(j||s>.5)inner+=`M${n(bx-back*.08)} ${n(hy-4)}Q${n(bx-back*.25)} ${n(hy-3-tip*.6)} ${n(x1*.92+bx*.08)} ${n(y1+1)}`});g('in',{d:inner});
 [-1,1].forEach((k,j)=>{const a=f+k*.75,v=Math.cos(a);g('y'+j,{cx:n(hx*d+3.300*Math.sin(a)),cy:n(hy-.7),rx:n(Math.max(0,Math.min(.85,v*1.300))),opacity:v>.1?1:0})})}
bun.forEach(drawBunny);
if(matchMedia('(prefers-reduced-motion: reduce)').matches){enter(2,'wizard');enter(15,'ghost');draw(0,9);return}
let last='',t=0,prev=performance.now(),nextFlip=1,nextVisit=2+Math.random()*4,jobs=[];
const pick=a=>a[Math.floor(Math.random()*a.length)];
live=true;
// visible scene width in drawing units, so walkers always enter from off screen
const half=()=>Math.max(340,host.clientWidth/host.clientHeight*134),L=()=>340-half()-40,Rt=()=>340+half()+40,seen=w=>Math.abs(w.x-340)<half()-12;
const R=(a,b)=>a+Math.random()*(b-a),spots=(a,lo,hi)=>Array.from({length:pick([0,1,1,2])},()=>[pick(a),R(lo,hi)]);
let kOut=null,fix=null;
const newKnight=at=>{if(host.camp&&!fix&&Math.random()<.6)return toFire(at);const S=['L',102,340,588,'R'],X=p=>p==='L'?L():p==='R'?Rt():p,a=pick(S.filter(p=>p!==kOut)),b=pick(S.filter(p=>p!==a)),from=X(a),to=X(b);kOut=b;KT=[trip(at,from,spots([60,240,300,395,470,530,650],3,8),to)]};
// summer: the knight likes to roast marshmallows, and the cat sleeps by the fire
const toFire=at=>{const a=pick([340,588]);KT=[trip(at,a===588?588:340,[[host.camp+28,R(17,26)]],pick([340,588,Rt()]))]};
host.goCamp=x=>{host.camp=x;if(!fix)toFire(t+.8);if(!play&&!flee)CT=[trip(t-16,x+80,[[x-29,60]],L(),CV)]};
const newCat=at=>{if(host.camp&&Math.random()<.6){CT=[trip(at,Rt(),[[host.camp-29,R(30,60)]],L(),CV)];return}const e=[L(),Rt()],from=pick(e),to=pick(e),s=spots([60,280,310,430,520,640],6,18);CT=[trip(at,from,s.length?s:[[pick([280,430,520]),R(8,18)]],to,CV)]};
const ends=k=>k[0][k[0].length-1][0];
// the cat runs from the mouse (or a finger). Only the last position is kept, in this variable: it is never saved or sent
let mouse=null;
let hurry=0,movedAt=0; // how fast the mouse moves: come slowly and the cat stays
const see=e=>{const n=performance.now(),d=mouse?Math.hypot(e.clientX-mouse[0],e.clientY-mouse[1]):0,v=d/Math.max(8,n-movedAt)*1000/(host.clientHeight/268);hurry=Math.max(v>5?hurry*Math.exp(-(n-movedAt)/160)*.6+v*.4:0,e.type==='pointerdown'?400:0,hurry*Math.exp(-(n-movedAt)/160));movedAt=n;mouse=[e.clientX,e.clientY]},lost=()=>{mouse=null},lift=e=>{if(e.pointerType!=='mouse')setTimeout(lost,200)};
addEventListener('pointermove',see,{passive:true});addEventListener('pointerdown',see,{passive:true});
addEventListener('pointerup',lift);addEventListener('pointercancel',lift);document.documentElement.addEventListener('mouseleave',lost);
// after running or playing: walk on calmly
const walkOn=(x,d)=>{CT=[trip(t,x,spots([60,280,310,430,520,640],6,18).filter(s=>(s[0]-x)*d>30),d<0?L():Rt(),CV)]};
// a click on the village drops one ball of yarn. The cat plays with it for 20 seconds, then it fades away
let calm=0,press=null;
const shown=()=>host.clientWidth/host.clientHeight*134;
// only where the village itself is showing: not on links, buttons or cards
const bare=el=>{
 if(!(el instanceof Element)||el.closest('a,button,input,textarea,select,label,summary,pre,nav'))return false;
 for(let n=el;n&&n!==document.body&&n!==document.documentElement;n=n.parentElement){const c=getComputedStyle(n);if(c.backgroundImage!=='none'||!/^(transparent|rgba\(.*, 0\))$/.test(c.backgroundColor))return false}
 return true};
// pick up the cat: press on it, carry it anywhere on the page, let go and it lands on its feet
const where=()=>{if(held)return null;const k=CT[0];return play?play.cat:flee?running(t):t>=k[0][0]&&t<=ends(CT)?path(k,t,1):null};
const onCat=(x,y,big)=>{const c=where();if(!c)return null;const s=host.clientHeight/268,dx=Math.abs(340+(x-host.clientWidth/2)/s-c.x),dy=(innerHeight-y)/s-16-(c.y||0);return dx<Math.max(15,big/s)&&dy>-6&&dy<Math.max(27,big*1.6/s)?c:null};
const CARRY='<g id="hang"><path class="t" d="M3 26Q11 27 11.500 19Q11.500 14 15 13" fill="none" stroke="#10161f" stroke-width="2.600"/><g fill="none" stroke="#070b11" stroke-width="3.900"><path class="p" d="M-3.400 24L-4.200 33"/><path class="p" d="M3.400 24L4.200 33"/></g><path d="M-4.300 9Q-6.900 18 -5.300 25Q0 29.500 5.300 25Q6.900 18 4.300 9Z" fill="#10161f"/><path d="M-2.200 15Q0 23 2.200 15" fill="none" stroke="#1d2733" stroke-width="1.200"/><g fill="none" stroke="#10161f" stroke-width="3.700"><path class="p" d="M-3.900 12.500L-6.600 19.500"/><path class="p" d="M3.900 12.500L6.600 19.500"/></g><g fill="#10161f" stroke="#10161f" stroke-width=".8"><path d="M-5.300 3.500L-5.100 -1.900L-1.300 1.200ZM5.300 3.500L5.100 -1.900L1.300 1.200Z"/><ellipse cy="6" rx="6.200" ry="5.200"/></g><g fill="#ffe066"><ellipse cx="-2.500" cy="5.600" rx="1.500" ry="1.700"/><ellipse cx="2.500" cy="5.600" rx="1.500" ry="1.700"/></g><g fill="#10161f"><circle cx="-2.500" cy="5.700" r=".75"/><circle cx="2.500" cy="5.700" r=".75"/></g><path d="M-.6 7.900L0 8.500L.6 7.900" fill="none" stroke="#8a6570" stroke-width=".7"/></g>';
function pickUp(e,c){
 const s=host.clientHeight/268,off=e.pointerType==='touch'?-42:19,o=document.createElementNS(NS,'svg');o.setAttribute('aria-hidden','true');o.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;overflow:visible;pointer-events:none;z-index:90;filter:brightness(.9) drop-shadow(0 0 1px rgba(190,212,238,.95)) drop-shadow(0 3px 5px rgba(0,0,0,.45))';
 o.innerHTML='<g stroke-linecap="round" stroke-linejoin="round">'+CARRY+'</g>';
 const hat=[...$('chat').children].find(g=>+getComputedStyle(g).opacity>.5);if(hat){const h=hat.cloneNode(true);h.removeAttribute('class');h.setAttribute('transform','translate(0 1.700)');o.querySelector('#hang').appendChild(h)}  // it keeps its hat
 document.body.appendChild(o);
 held={o,g:o.firstChild,legs:[...o.querySelectorAll('.p')],x:e.clientX,y:e.clientY-(e.pointerType==='touch'?20:3)*s,px:e.clientX,py:e.clientY+off*s,off,vx:0,vy:0,a:0,w:0,age:0,mode:'carry',cat:null,s,id:e.pointerId};
 flee=null;press=null;document.documentElement.style.userSelect=document.documentElement.style.webkitUserSelect='none';document.documentElement.style.cursor='grabbing'}
function carrying(dt){
 const h=held,s=host.clientHeight/268,floor=innerHeight-(16+33.500)*s;h.age+=dt;
 if(h.mode==='land'){                                          // paws on the ground: a little squash, then it sits down and looks at you
  h.cat.low=Math.max(0,1-h.age/.45);
  if(h.age>.5){const x=h.cat.x,busy=play;held=null;calm=t+2;
   if(busy){Object.assign(play.cat,{x,y:0,v:0,low:0,sit:0,look:0,r:0});play.mode='see';play.wait=.3;return}
   const hot=host.camp&&Math.abs(x-host.camp)<20,hide=x>108&&x<212,dir=hot?(x<host.camp?-1:1):hide?(x<150?-1:1):h.cat.d,far=hot?R(60,90)*(dir<0&&host.camp-90<212?.35:1):hide?Math.abs((dir<0?98:218)-x):.01;
   flee={x,t:far>1?t:t-.36,dir,d0:h.cat.d,sit:0,look:0,far,dash:true,stay:R(4,7)}}
  return}
 const ox=h.x,oy=h.y;
 if(h.mode==='carry'){const k=1-Math.exp(-dt*22);h.x+=(h.px-h.x)*k;h.y=Math.min(floor,h.y+(h.py-h.y)*k);h.vx=(h.x-ox)/Math.max(dt,.001);h.vy=(h.y-oy)/Math.max(dt,.001);
  h.w+=(-h.a*70-h.w*5-Math.max(-2200,Math.min(2200,h.vx))*.022)*dt}
 else{h.vy+=900*s*dt;h.vx*=Math.exp(-dt*1.500);h.x+=h.vx*dt;h.y+=h.vy*dt;h.w+=(-h.a*120-h.w*12)*dt;
  const v=(shown()-16)*s,m=host.clientWidth/2;if(h.x<m-v||h.x>m+v){h.x=Math.max(m-v,Math.min(m+v,h.x));h.vx=0}
  if(h.y>=floor){h.o.remove();h.mode='land';h.age=0;h.cat={x:340+(h.x-m)/s,d:h.vx<0?-1:1,y:0,m:0,turn:0,sit:0,low:1,r:0,go:0};return}}
 h.a=Math.max(-1.100,Math.min(1.100,h.a+h.w*dt));
 const kick=h.mode==='carry'?Math.max(.25,1-h.age/1.600):1;h.legs.forEach((l,i)=>l.setAttribute('transform',`rotate(${(kick*13*S(t*11+i*1.900)*(i<2?1:.8)).toFixed(1)} ${i%2?3.500:-3.500} ${i<2?24:12})`));
 h.g.setAttribute('transform',`translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) scale(${s.toFixed(3)}) rotate(${(h.a*57.3).toFixed(1)})`)}
const letGo=()=>{if(!held||held.mode!=='carry')return false;held.mode='fall';held.vx=Math.max(-900,Math.min(900,held.vx));held.vy=Math.max(-700,Math.min(500,held.vy));document.documentElement.style.userSelect=document.documentElement.style.webkitUserSelect=document.documentElement.style.cursor='';return true};
addEventListener('pointerdown',e=>{if(e.isPrimary&&!e.button&&bare(e.target)){const c=onCat(e.clientX,e.clientY,e.pointerType==='touch'?24:0);if(c)pickUp(e,c)}});
addEventListener('mousedown',e=>{if(held)e.preventDefault()});                                     // no text selection while carrying
addEventListener('touchstart',e=>{const f=e.touches[0];if(held&&held.mode==='carry'||e.touches.length===1&&bare(e.target)&&onCat(f.clientX,f.clientY,24))e.preventDefault()},{passive:false});   // and no scrolling
addEventListener('pointermove',e=>{if(held&&held.mode==='carry'&&e.pointerId===held.id){held.px=e.clientX;held.py=e.clientY+held.off*host.clientHeight/268}});
addEventListener('pointerup',e=>{if(held&&e.pointerId===held.id)letGo()});addEventListener('pointercancel',letGo);addEventListener('blur',letGo);
let hand=false;                                                                                     // show the hand when the mouse is over the cat
const pointAt=()=>{if(held)return;const on=!!(mouse&&onCat(mouse[0],mouse[1],0)&&bare(document.elementFromPoint(mouse[0],mouse[1])));if(on!==hand){hand=on;document.documentElement.style.cursor=on?'grab':''}};
addEventListener('pointerdown',e=>{if(held)return;press=e.isPrimary&&!e.button?[e.clientX,e.clientY,performance.now()]:null});
addEventListener('pointerup',e=>{
 const p=press;press=null;if(!p||Math.hypot(e.clientX-p[0],e.clientY-p[1])>8||performance.now()-p[2]>600)return;
 const s=host.clientHeight/268,y=(innerHeight-e.clientY)/s-20;if(y<-20||y>225)return;
 if(!bare(e.target))return;
 if(pickBug(340+(e.clientX-host.clientWidth/2)/s,y+20,s)||host.pickEgg&&host.pickEgg(340+(e.clientX-host.clientWidth/2)/s,y+20,s)||play)return;   // did they click a bug or an Easter egg?
 const v=shown()-26,x=Math.max(340-v,Math.min(340+v,340+(e.clientX-host.clientWidth/2)/s));
 const left=[340-v,92],right=[224,340+v],zone=x<160&&left[1]-left[0]>110?left:right; // never behind the mascot
 const k=CT[0],c=flee?running(t):t>=k[0][0]&&t<=ends(CT)?path(k,t,1):null,from=x<340?L():Rt(),d=c?c.d:x<340?1:-1;
 play={o:1,until:0,mode:'see',wait:c?.45:.1,zone,ball:{x,y:Math.max(0,y),vx:0,vy:0,turn:0,way:1},
  cat:{x:c?c.x:from,d,face:d<0?-1:1,v:c?(c.r?flee.dir*RV*c.r:c.m*CV*d):0,sit:c?c.sit:0,look:c&&c.look||0,m:0,turn:0,r:0,go:c&&c.go||0,y:0,low:0,swat:0}};flee=null});
const near=(v,to,step)=>v<to?Math.min(to,v+step):Math.max(to,v-step);
function playing(dt){
 const {ball:b,cat:c,zone:z}=play;if(held&&play.until&&t>play.until){play.o-=dt/.6;if(play.o<=0){play=null;return}}
 // the ball: falls, bounces, rolls and slows down
 b.vy-=520*dt;b.y+=b.vy*dt;if(b.y<=0){b.y=0;b.vy=b.vy<-45?-b.vy*.48:0}
 const out=b.x<z[0]?1:b.x>z[1]?-1:0;
 if(out)b.vx=out*Math.max(55,Math.abs(b.vx)*.7);else if(!b.y)b.vx=near(b.vx,0,42*dt);
 b.x+=b.vx*dt;b.turn+=b.vx*dt*11;if(Math.abs(b.vx)>4)b.way=Math.sign(b.vx);
 if(held)return;
 // the cat
 const gap=b.x-c.x,side=gap<0?-1:1;let goal=0,low=0,swat=0;play.wait-=dt;
 if(play.until&&t>play.until&&play.mode!=='end'&&!c.y){play.mode='end';play.wait=.9}
 if(play.mode==='see'){if(play.wait<0)play.mode='chase'}
 else if(play.mode==='chase'){c.face=side;const far=Math.abs(gap)-17;
  if(far>2)goal=side*Math.min(RV,14+far*2.6);
  else if(Math.abs(b.vx)<14&&!out&&b.y<2){play.until=play.until||t+20;play.mode='aim';play.wait=.35+Math.random()*.7;play.pounce=Math.random()<.35}}
 else if(play.mode==='aim'){c.face=side;low=1;if(play.wait<0){play.mode='hit';play.wait=.34;play.done=false}}
 else if(play.mode==='hit'){const q=1-Math.max(0,play.wait)/.34;
  if(play.pounce){c.y=9*S(Math.PI*q);goal=c.face*34}else swat=S(Math.PI*q);
  if(q>.5&&!play.done){play.done=true;
   const room=c.face>0?z[1]-b.x:b.x-z[0],back=room<30||Math.random()<.2;b.vx=(back?-1:1)*c.face*(48+Math.random()*42);b.vy=back?105:25+Math.random()*75}
  if(play.wait<0){c.y=0;play.mode='see';play.wait=.15+Math.random()*.5}}
 else{play.o=Math.max(0,Math.min(1,play.wait/.6));if(play.wait<0){const d=c.d<0?-1:1;play=null;calm=t+3;walkOn(c.x,d);return}}
 // smooth everything, so no pose ever jumps
 c.v=near(c.v,goal,(Math.abs(goal)>Math.abs(c.v)?320:460)*dt);c.x+=c.v*dt;const sp=Math.abs(c.v);
 c.d=near(c.d,c.face,8*dt);c.turn=Math.sqrt(1-c.d*c.d);c.m=Math.min(1,sp/CV);c.r=near(c.r,Math.max(0,Math.min(1,(sp-24)/30)),7*dt);c.go+=sp/RS*dt;
 c.sit=near(c.sit,0,4*dt);c.look=near(c.look,0,6*dt);c.low=near(c.low,low,6*dt);c.swat=near(c.swat,swat,14*dt)}
// each scare is a short run, then it sits and looks back: the mouse never makes it leave the village
function scare(){
 if(play||held)return;
 const k=CT[0],c=flee?running(t):t>=k[0][0]&&t<=ends(CT)?path(k,t,1):null;if(!c)return;
 const p=flee?t-flee.t-flee.far/RV-.35:-1; // time since it stopped
 // nobody chased it: walk on calmly
 if(flee&&p>flee.stay){walkOn(c.x,flee.dir);flee=null;return}
 if(!mouse||t<calm||flee&&p<0&&flee.dash)return;
 const s=host.clientHeight/268,dx=340+(mouse[0]-host.clientWidth/2)/s-c.x,dy=268-(innerHeight-mouse[1])/s-241;
 if(Math.abs(dx)>48||Math.abs(dy)>34)return;
 if(hurry*Math.exp(-(performance.now()-movedAt)/160)<130)return; // a slow hand does not scare it
 let dir=dx>0?-1:1;if(flee&&p<0&&(t-flee.t<.6||dir===flee.dir))return;
 // where it stops: on screen, and never hidden behind the mascot
 const edge=host.clientWidth/host.clientHeight*134-30,stop=(d,far)=>{const at=c.x+d*far;return at>105&&at<214?Math.abs((d<0?c.x>280?214:105:c.x<40?105:214)-c.x):far};
 let far=stop(dir,R(110,160)),dash=false;
 if(Math.abs(c.x+dir*far-340)>edge){const room=edge-dir*(c.x-340);
  if(room>70)far=stop(dir,room);
  if(room<=70||Math.abs(c.x+dir*far-340)>edge){dir=-dir;far=stop(dir,R(150,190));dash=true}} // cornered: it darts past the mouse
 flee={x:c.x,t,dir,d0:c.d,sit:c.sit,look:c.look||0,far,dash,stay:R(7,11)}}
newKnight(.5);newCat(R(1,6));
const spring=()=>host.classList.contains('spring')&&host.classList.contains('is-snowed');
host.cheer=()=>bun.forEach((b,i)=>{b.jumps=5;b.wait=i*.15});
function hopAbout(b,i,dt){
 const near=(v,to,s)=>v<to?Math.min(to,v+s):Math.max(to,v-s),edge=Math.min(half(),shown())-26,o=bun[1-i];b.wait-=dt;
 const free=x=>Math.max(340-edge,Math.min(340+edge,x>108&&x<212?(x<160?100:220):x));   // on screen, and not resting behind the mascot
 if(b.mode==='hop'){
  b.q+=dt/b.time;const q=Math.min(1,b.q);b.y=b.high*4*q*(1-q);b.x+=b.v*dt*(b.q<1?1:0);b.pitch=-16*(1-2*q)*(b.v?1:0);
  if(b.q>=1){b.y=0;b.pitch=0;b.mode='land';b.wait=b.fast?.03:.1+Math.random()*.08}
 }else{
  const m=mouse&&t>calm&&(()=>{const s=host.clientHeight/268;return[340+(mouse[0]-host.clientWidth/2)/s-b.x,268-(innerHeight-mouse[1])/s-243]})();
  if(m&&!b.fast&&!b.jumps&&Math.abs(m[0])<34&&Math.abs(m[1])<26){let dir=m[0]>0?-1:1;if(Math.abs(b.x+dir*70-340)>edge)dir=-dir;b.goal=free(b.x+dir*R(75,120));b.fast=true;b.wait=0;b.mode='land'}
  if(b.wait<0){const gap=b.goal-b.x;
   if(b.jumps>0){b.jumps--;b.mode='hop';b.q=0;b.time=.46;b.high=13;b.v=0;b.goal=b.x}
   else if(Math.abs(gap)>4){b.face=Math.sign(gap);if(Math.abs(b.d-b.face)<.5||b.fast){const len=Math.min(Math.abs(gap),b.fast?25:15);b.mode='hop';b.q=0;b.time=b.fast?.3:.4;b.high=b.fast?8:5.500+len*.12;b.v=b.face*len/b.time}}
   else if(b.mode!=='rest'){b.mode='rest';b.fast=false;b.wait=R(2,7);b.act=pick(['up','low','sit','up','low']);if(Math.abs(o.x-b.x)<60&&Math.random()<.7)b.face=Math.sign(o.x-b.x)||1}
   else{b.act='sit';b.goal=free(Math.random()<.55?o.x+pick([-1,1])*R(22,34):340+R(-1,1)*edge);if(Math.abs(b.goal-o.goal)<18)b.goal=free(b.goal+26*(Math.sign(b.goal-o.goal)||1));b.mode='land';b.wait=.1}}}
 const rest=b.mode==='rest';b.d=near(b.d,b.face,(b.fast?11:6.500)*dt);b.up=near(b.up,rest&&b.act==='up'?1:0,4*dt);
 b.low=near(b.low,rest&&b.act==='low'?.8+.2*S(t*9+i):0,3.500*dt);
 b.twitch-=dt;if(b.twitch<0)b.twitch=R(1.500,5);b.ear=b.twitch<.35?Math.abs(S(b.twitch*18)):0;
 drawBunny(b,i)}
/* Patch Tuesday: the knight repairs the castle, then the village restarts */
const CRACKS=[266,310,372,414],AT=[246,290,352,394];
host.startFix=finished=>{
 const bugs=[430,640,60].map((x,i)=>({x,d:i%2?-1:1,wait:0,dead:0}));
 if(finished)fix={stops:CRACKS.map(()=>[-99]),pct:99,end:t-30,off:true,back:true,bugs};       // the day after: everything is already repaired
 else{KT=[trip(t+.6,102,AT.map(x=>[x,4.2]),588)];const k=KT[0],stops=AT.map(x=>[k[k.findIndex((p,i)=>i&&p[1]===x&&k[i-1][1]===x)-1][0]]),end=stops[3][0]+4.2;
  k.forEach(p=>{if(p[0]>=end-.01)p[0]+=15});fix={stops,pct:0,end,bugs}}                          // he waits for the restart before he leaves
 if(!play&&!flee)CT=[trip(t-14,660,[[615,90]],720,CV)];host.fix=fix};
host.stopFix=()=>{if(fix&&fix.off&&!fix.back)W.forEach(v=>{v.on=v.was});fix=host.fix=null};
// a click on a bug fixes it
let tip=null;
const pickBug=(x,up,s)=>{const b=fix&&fix.bugs.filter(b=>!b.dead&&Math.abs(b.x-x)<Math.max(9,18/s)&&up>4&&up<34).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];if(!b)return false;b.dead=.001;tip={x:b.x,t};calm=t+1.5;return true};
function patching(dt){
 const n=v=>v.toFixed(2);let ang=-8+3*S(t*2),hitAge=9,hx=0;
 fix.stops.forEach(([a,,],i)=>{const b=a+4.200,q=t-a;if(t>a&&t<b){const u=(q-.5)/.62;if(u>0&&u<5){const f=u%1;ang=f<.62?-8-42*S(f/.62*Math.PI/2):f<.8?-50+108*((f-.62)/.18):58-66*((f-.8)/.2);hitAge=(f>=.8?f-.8:f+.2)*.62;if(u<.8)hitAge=9;hx=CRACKS[i]}}
  const done=Math.max(0,Math.min(1,(q-3)/.7));put($('pc'+i),'opacity',n(1-done));put($('ps'+i),'opacity',n(done))});
 const e=[...root.querySelectorAll('#psparks circle')];e.forEach((c,i)=>{const a=-2.700+i*.33,v=26+((i*37)%17);put(c,'opacity',hitAge<.42?n(1-hitAge/.42):0);put(c,'cx',n(hx+Math.cos(a)*v*hitAge*1.300));put(c,'cy',n(224+Math.sin(a)*v*hitAge+60*hitAge*hitAge))});
 fix.ang=ang;
 const fixed=fix.stops.filter(s=>t>s[0]+3.500).length,goal=fixed===4?99:fixed*25,over=t-fix.end;fix.pct+=Math.min(1,dt*1.600)*(goal-fix.pct);if(goal-fix.pct<.6)fix.pct=goal;
 let text=`Updating village… ${Math.round(fix.pct)}%`,w=fix.pct,color='#ffd84d';
 if(fixed===4&&over>1.500&&over<4.500)text='Almost there… 99%';
 if(over>4.500){text='Restarting…';if(!fix.off){fix.off=true;W.forEach(v=>{v.was=v.on;v.on=false})}}
 if(over>6.600){if(!fix.back){fix.back=true;[...W].sort((a,b)=>a.x-b.x).forEach((v,i)=>jobs.push([t+i*.07,()=>{v.on=true}]))}if(over>8.800){text='Village is up to date ✓';w=100;color='#6fd08a'}}
 if(over>4.500&&over<14)nextFlip=nextVisit=t+3;
 if($('ptext').textContent!==text)$('ptext').textContent=text;put($('pfill'),'width',n(116*w/100));put($('pfill'),'fill',color);
 fix.bugs.forEach((b,i)=>{b.wait-=dt;const go=!b.dead&&b.wait<0;if(go){b.x+=b.d*9*dt;if(Math.random()<.004)b.wait=R(.5,2);if(Math.abs(b.x-340)>300)b.d*=-1}
  if(b.dead){b.dead+=dt;if(b.dead>7){b.dead=0;b.x=340+R(-1,1)*280}}const sq=b.dead?Math.max(0,1-(b.dead-.5)/.8):1;put($('pg'+i),'opacity',n(sq));put($('pg'+i),'transform',`translate(${n(b.x)} 253) scale(${b.d*(b.dead?1.300:1)} ${b.dead?.3:1})`);
  put($('pl'+i),'d',[-2.600,0,2.600].map((x,j)=>`M${x} -1.500L${n(x+(go?1.300*S(t*16+j*2):.4))} .8`).join(''))});
 if(tip){const q=(t-tip.t)/1.4;put($('ptip'),'opacity',n(q>1?0:Math.min(1,(1-q)*2)));put($('ptip'),'x',n(tip.x));put($('ptip'),'y',n(240-16*q));if(q>1)tip=null}
 const cat=CT[0]&&path(CT[0],t,1);if(nap>.8&&cat)[0,1].forEach(i=>{const q=(t/3+i*.5)%1;put($('pz'+i),'x',n(cat.x+(cat.d<0?-1:1)*(12+7*q)+3*S(q*7)-3));put($('pz'+i),'y',n(238-24*q));put($('pz'+i),'opacity',n(Math.sin(q*Math.PI)))});else[0,1].forEach(i=>put($('pz'+i),'opacity',0))}
let raf=0;
function frame(now){const dt=Math.min(.1,(now-prev)/1000);prev=now;t+=dt;
 if(t>ends(KT))newKnight(t+R(3,11));if(held)carrying(dt);if(play)playing(dt);if(!held&&!play&&!flee&&t>ends(CT))newCat(t+R(4,16));scare();pointAt();if(spring())bun.forEach((b,i)=>hopAbout(b,i,dt));
 jobs=jobs.filter(([s,f])=>t<s||(f(),false));
 if(t>nextFlip){const free=W.filter(w=>!w.busy&&seen(w)),lit=free.filter(w=>w.on),off=free.filter(w=>!w.on);
  if(off.length&&(lit.length<9||Math.random()<.45))pick(off).on=true;else if(lit.length)pick(lit).on=false;nextFlip=t+1.5+Math.random()*6}
 if(t>nextVisit){const w=pick(W.filter(w=>!w.busy&&seen(w))),i=W.indexOf(w),spook=host.classList.contains('halloween')&&host.classList.contains('is-snowed'),n=pick((spook?SPOOK:names).filter(n=>n!==last&&(n!=='knight'||t<KT[0][0][0])));last=n;enter(i,n,Math.random()<.3?.6:1);const stay=3.5+Math.random()*6;
  jobs.push([t+stay,()=>leave(i)],[t+stay+1.2,()=>{w.busy=false;w.who.innerHTML='';if(Math.random()<.6)w.on=false}]);nextVisit=t+(spook?.5:1)*(Math.random()<.25?1.5:4+Math.random()*10)}
 if(fix)patching(dt);draw(t,dt);raf=requestAnimationFrame(frame)}
draw(0,0);
// only animate while the village is on screen
new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting){prev=performance.now();raf=requestAnimationFrame(frame)}}).observe(host);
  }
  startVillage();

  /* ── HANGING THINGS ── The wooden sign and the quest board hang on two chains.
     They swing when the mouse or a finger touches them, and nothing runs while they hang still.
     hooks() says where the chains start: [[x, y], [x, y]] on the screen, or nothing for no chains and no swing */
  function hang(box, hooks, soft) {
    if (!box) return;
    const parent = box.parentElement, chains = [0, 1].map(() => { const c = document.createElement('i'); c.className = 'chain'; parent.insertBefore(c, box); return c; });
    let long = 0, a = 0, v = 0, raf = 0, last = 0, mouse = null;         // a and v: angle and speed, in radians
    const place = () => {
      const o = parent.getBoundingClientRect(), from = hooks(o); long = 0;
      chains.forEach((c, i) => {
        c.hidden = !from; if (!from) return;
        const y = from[i][1] - o.top; long = box.offsetTop - y;
        c.style.cssText = `left:${from[i][0] - o.left}px;top:${y - 2}px;height:${long + 5}px`;
      });
      show();
    };
    const show = () => {
      chains.forEach(c => { c.style.transform = a ? `rotate(${a}rad)` : ''; });
      box.style.transform = a && long ? `translate(${-long * Math.sin(a)}px,${long * (Math.cos(a) - 1)}px) rotate(${a * .16 * soft}rad)` : '';
    };
    const step = now => {
      const dt = Math.min(.03, (now - last) / 1000); last = now;
      v += (-12 * a - 1.1 * v) * dt; a += v * dt;
      if (Math.abs(a) < .0015 && Math.abs(v) < .006) { a = v = 0; raf = 0; show(); return; }
      show(); raf = requestAnimationFrame(step);
    };
    const push = f => {
      if (!long || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
      v = Math.max(-.27, Math.min(.27, v + f * soft)); if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    };
    box.addEventListener('pointerenter', e => { mouse = [e.clientX, e.timeStamp]; const r = box.getBoundingClientRect(); push(e.clientX < r.left + r.width / 2 ? -.22 : .22); });   // away from the side it is touched on
    if (soft === 1) box.addEventListener('pointermove', e => { if (mouse && e.timeStamp > mouse[1]) push(-Math.max(-1, Math.min(1, (e.clientX - mouse[0]) / 30)) * .05); mouse = [e.clientX, e.timeStamp]; });
    place(); addEventListener('load', place); addEventListener('resize', place); document.fonts.ready.then(place);
    const watch = new ResizeObserver(place); document.querySelectorAll('.hero,.hero-card,.btn,nav,.hang').forEach(e => watch.observe(e));
  }
  const quest = document.querySelector('.quest'), sign = document.querySelector('.sign'), menu = document.querySelector('nav');
  const under = () => { const b = document.querySelector('.hero .btn'); return quest && b && quest.getBoundingClientRect().top < b.getBoundingClientRect().bottom; };   // wide screen: the board is next to the buttons
  // the board hangs from the menu; on a phone it just stands under the buttons
  hang(quest, o => under() && [.24, .76].map(k => [o.left + o.width * k, menu.offsetHeight - scrollY]), .95);
  // the sign hangs from the bar under the two links, from the quest board on a phone, or from the menu on the All Scrolls page
  hang(sign, o => {
    const at = y => [.24, .76].map(k => [o.left + sign.offsetWidth * k, y]);
    if (!quest) return at(menu.offsetHeight - scrollY);
    return under() ? [...document.querySelectorAll('.rail .btn')].map(b => { const r = b.getBoundingClientRect(); return [r.left + r.width / 2, b.parentElement.getBoundingClientRect().bottom]; }) : at(quest.parentElement.getBoundingClientRect().bottom);
  }, 1);

  /* ── EVENTS ── Snow, New Year, Valentine, Easter and Patch Tuesday live in their own file,
     so visitors only download it on days when something is going on */
  const today = new Date(), m = today.getMonth(), d = today.getDate(), patchDay = 8 + (9 - new Date(today.getFullYear(), m, 1).getDay()) % 7;
  if (m === 11 || (m === 0 && d <= 15) || (m === 1 && d >= 5 && d <= 15) || m === 2 || m === 3 || (m === 9 && d >= 20) || (m === 0 && d >= 16) || (m === 1 && d <= 4) || (m === 5 && d >= 21) || m === 6 || m === 7 || d === patchDay || d === patchDay + 1) {
    const s = document.createElement('script');
    s.src = '/village-events.js?v=10';                        // change the number when that file changes
    s.onload = () => window.villageEvents(host, root, patchDay);
    document.body.appendChild(s);
  }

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
  if(navEl){fetch('/nav.html').then(r=>r.text()).then(html=>{navEl.innerHTML=html;const t=document.querySelector('.nav-toggle'),l=document.querySelector('.nav-links');if(t&&l)t.addEventListener('click',()=>l.classList.toggle('open'));quick(navEl);night(navEl);});}
  // the menu at night: stars, and a yellow light on the rod under the page you are on, which slides to the link you touch
  function night(inner){
    const nav=inner.parentElement,here=location.pathname.replace(/index\.html$/,''),links=[...inner.querySelectorAll('.nav-links a')];
    const tab=links.find(a=>a.pathname===here||(here.startsWith('/posts/')&&a.pathname==='/scrolls.html'));
    if(tab){tab.classList.add('open-tab');tab.setAttribute('aria-current',tab.pathname===here?'page':'true')}
    const light=document.createElement('i');light.className='here';nav.appendChild(light);
    const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','night');s.setAttribute('aria-hidden','true');nav.prepend(s);
    const star=(x,y,r,o)=>{const k=r*.14;return `<path d="M${x} ${y-r}Q${x+k} ${y-k} ${x+r} ${y}Q${x+k} ${y+k} ${x} ${y+r}Q${x-k} ${y+k} ${x-r} ${y}Q${x-k} ${y-k} ${x} ${y-r}Z" opacity="${o}"/>`};
    const at=(e,side)=>e.getBoundingClientRect()[side]-nav.getBoundingClientRect().left;
    const shine=(a,slide)=>{light.classList.toggle('slide',!!slide&&light.classList.contains('on'));light.classList.toggle('on',!!a);if(a){light.style.width=a.offsetWidth+'px';light.style.transform=`translateX(${at(a,'left')}px)`}};
    const draw=()=>{
      const w=nav.offsetWidth,h=nav.offsetHeight-6,from=at(inner.querySelector('.logo'),'right')+30,room=at(innerWidth>900?links[0]:inner.querySelector('.quick'),'left')-30-from,x=k=>+(from+room*k).toFixed(1),y=k=>+(k*h).toFixed(1);
      let sky=room>150?[[.06,.3,4.5,.75],[.19,.72,3,.5],[.33,.25,3,.55],[.47,.62,5.5,.8],[.62,.33,3,.5],[.76,.76,3.5,.55],[.93,.27,4.5,.7]].map(([a,b,r,o])=>star(x(a),y(b),r,o)).join('')+[[.13,.43],[.27,.48],[.41,.4],[.55,.8],[.69,.54],[.85,.58]].map(([a,b])=>`<circle cx="${x(a)}" cy="${y(b)}" r=".9" opacity=".45"/>`).join(''):'';
      if(w>1180)sky+=[[24,24,3,.5],[62,50,4,.6],[w-38,22,4,.6],[w-20,50,3,.45]].map(a=>star(...a)).join('');
      s.innerHTML=`<g fill="#cfe0f0">${sky}</g>`;shine(tab)};
    links.forEach(a=>{a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')shine(a,true)});a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))shine(a,true)});a.addEventListener('blur',()=>shine(tab,true))});
    inner.querySelector('.nav-links').addEventListener('pointerleave',()=>shine(tab,true));
    draw();const watch=new ResizeObserver(draw);[nav,inner.querySelector('.quick'),...links].forEach(e=>watch.observe(e));document.fonts.ready.then(draw);
    if(window.dressBoxes)window.dressBoxes();                 // snow, grass or pumpkins on the open tab too
  }
  // the moon in the menu opens a search box, so you can type right away without leaving the page
  function quick(nav){
    const form=nav.querySelector('.quick');if(!form)return;
    const input=form.querySelector('input'),moon=form.querySelector('.moon'),found=form.querySelector('.found');let asked=false;
    const load=()=>{if(asked||window.quickSearch){if(!asked){asked=true;window.quickSearch(input,found)}return}asked=true;const s=document.createElement('script');s.src='/scripts/search.js?v=3';s.onload=()=>window.quickSearch(input,found);s.onerror=()=>{asked=false;s.remove()};document.body.appendChild(s)};
    const open=on=>{form.classList.toggle('open',on);if(on){load();input.focus()}else{input.value='';found.innerHTML='';found.hidden=true;input.blur()}};
    moon.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();const page=document.getElementById('search-input');if(page){page.focus();page.select();return}open(!form.classList.contains('open'))});
    form.addEventListener('submit',e=>{e.preventDefault();const all=found.querySelector('.all');if(all)all.click()});
    form.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();open(false);moon.focus();return}
      if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
      const all=[...found.querySelectorAll('a')];if(!all.length)return;e.preventDefault();
      const i=all.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);i<0?input.focus():all[Math.min(i,all.length-1)].focus()});
    addEventListener('pointerdown',e=>{if(form.classList.contains('open')&&!form.contains(e.target))open(false)});
    form.addEventListener('focusout',e=>{if(e.relatedTarget&&!form.contains(e.relatedTarget))open(false)});
  }
  const footerEl=document.querySelector('footer');
if(footerEl)fetch('/footer.html').then(r=>r.text()).then(html=>{footerEl.innerHTML=html;});


})();
