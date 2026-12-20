// All HTML and SVG here are static artwork. Chat fields enter through textContent only.
const css = `.at{padding:12px 4px 16px;box-sizing:border-box}
.at *{box-sizing:border-box}
.at .housing{
 --accent:#89f5ee;--metal:#f7c986;--ocean:#053647;--deep:#041326;--surface:#3596a2;--light:#ffb56a;
 --shine:linear-gradient(110deg,#5b341f 0%,#e6b46c 10%,#fff4c3 14%,#9d642e 28%,#694021 38%,#f3c880 55%,#fff4c2 60%,#b9783c 71%,#6d4223 82%,#f0bd73 94%,#653717);
 position:relative;isolation:isolate;container-type:inline-size;margin:auto;max-width:478px;padding:3px;
 color:#fff1d5;background:var(--shine);border-radius:24px 24px 14px 14px;
 box-shadow:0 15px 36px #020e1940,0 2px 4px #020b1266;overflow:hidden;
 font:16px/1.45 Georgia,"Times New Roman",serif
}
.at .dial-body{background:radial-gradient(ellipse at 50% 25%,#205052,transparent 74%),repeating-linear-gradient(100deg,#ffffff03 0 1px,transparent 1px 4px),#08191e;border-radius:21px 21px 11px 11px;box-shadow:inset 0 0 0 3px #051115,inset 0 0 0 4px #a27444;overflow:hidden}
.at .dial-title{display:flex;align-items:center;gap:10px;min-height:58px;list-style:none;padding:12px 19px;color:#ffdfaa}

.at .dial-title strong{font:normal clamp(21px,6.2cqw,28px)/1.2 Georgia,serif;letter-spacing:.01em}
.at .day{margin-left:auto;color:#ffe8bd;font:600 13px/1.2 system-ui;white-space:nowrap}


.at .aperture{position:relative;margin:0 5px}
.at svg{display:block}
.at .panorama{width:100%;height:auto}
.at .time{position:absolute;left:15%;right:15%;bottom:4.8%;height:14.5%;display:grid;place-items:center;color:#ffebbc;font:normal 7.9cqw/1 Georgia,serif;letter-spacing:.035em;text-shadow:0 2px 3px #020f16}
.at .register{display:grid;grid-template-columns:1.3fr 1fr;margin:0 6% 0;padding:12px 0 15px;text-align:center}
.at .register>div{padding:0 7px;min-width:0;overflow-wrap:anywhere}
.at .register>div+div{border-left:1px solid #b78951a1}
.at .register strong{display:block;font:normal clamp(16px,4.45cqw,21px)/1.3 Georgia,serif}
.at small{display:block;text-transform:uppercase;letter-spacing:.16em;font:600 10px/1.6 system-ui;letter-spacing:.16em;color:#acd3cf;margin-bottom:4px}
.at .dispatch{margin:0 4.5% 16px;padding:13px 15px 15px;border-top:1px solid #c99856;border-bottom:1px solid #a17c4e;position:relative;background:linear-gradient(110deg,#101e24,#07141d);box-shadow:inset 0 0 23px #0005}
.at .dispatch:before{content:"";position:absolute;width:41%;left:29.5%;top:-1px;height:1px;background:var(--accent);box-shadow:0 0 8px var(--accent)}
.at .dispatch header{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px}
.at .dispatch small{margin:0;color:#d8bc8b}
.at .signature{font:600 12px/1.6 system-ui;letter-spacing:.16em;color:var(--accent)}
.at .dispatch p{margin:0;color:#ebf1ee;font:normal clamp(15px,4cqw,17px)/1.47 Georgia,serif}
.at .index{transform-origin:300px 302px;transform:rotate(var(--angle,15deg));transition:transform 1.1s cubic-bezier(.22,.75,.2,1)}
.at .water{animation:ug-sway 10s ease-in-out infinite alternate}
.at .bell{transform-box:fill-box;transform-origin:50% 95%;animation:ug-bell 3.8s ease-in-out infinite}
.at .lamp{animation:ug-lamp 5s ease-in-out infinite alternate}
.at .drift{animation:ug-drift 10s ease-in-out infinite alternate}
.at .bubbles{animation:ug-rise 16s linear infinite}
.at .railcar{offset-path:path("M -32 247 Q 263 414 644 232");offset-rotate:auto;animation:ug-train 21s linear infinite;animation-delay:-6s}
@keyframes ug-sway{to{transform:translate(-20px,2px);opacity:.54}}
@keyframes ug-bell{50%{transform:scale(.91,1.08)}}
@keyframes ug-lamp{to{opacity:.42}}
@keyframes ug-drift{to{transform:translate(11px,-19px)}}
@keyframes ug-rise{0%{opacity:0;transform:translateY(36px)}15%,75%{opacity:.86}100%{opacity:0;transform:translateY(-134px)}}
@keyframes ug-train{0%{offset-distance:0%}85%,100%{offset-distance:100%}}
.at .still *{animation-play-state:paused!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.at .index{transition:none}}
@media(max-width:360px){.at .dial-title{gap:7px;padding-inline:14px}.at .register{margin-inline:4%}}
.at .enamel{background:linear-gradient(135deg,#1b4042,#07171f 80%);border-radius:21px 21px 11px 11px;padding:0 7px 20px;box-shadow:inset 0 0 0 3px #081519,inset 0 0 0 4px #b48752;text-align:center}
.at .mast{color:#edc78c;letter-spacing:.17em;font:600 11px system-ui;display:flex;align-items:center;justify-content:center;gap:10px;height:54px}
.at .mast:before,.at .mast:after{content:"";width:9%;height:4px;border-block:1px solid #b38954}
.at .place{font:normal 8.3cqw Georgia;color:#ffdfae}
.at .air{font:16px Georgia;color:#c5e1db;padding:9px 0}
.at .ledger{margin:0 6% 14px}
.at .ledger div{border-top:1px solid #87745288;display:flex;gap:10px;justify-content:space-between;align-items:center;text-align:right;padding:8px 0;font:16px/1.3 Georgia}
.at .ledger small{margin:0;white-space:nowrap;color:#e6c290}
.at .day{font:normal clamp(16px,4.7cqw,21px) Georgia;color:var(--accent)}
.at .housing{background:linear-gradient(122deg,var(--bronze),var(--metal) 14%,var(--bronze) 38%,var(--metal) 66%,var(--bronze))}
.at .dial-body,.at .enamel{background:radial-gradient(ellipse at 48% 5%,var(--top),var(--deep) 80%);box-shadow:inset 0 0 0 3px #050f19,inset 0 0 0 4px var(--metal)}
.at .place,.at .dial-title,.at .mast,.at .ledger small,.at .dispatch small,.at .time{color:var(--metal)}
.at .dispatch{background:linear-gradient(120deg,var(--deep),#061019);border-color:var(--metal)}
.at .mast:before,.at .mast:after{border-color:var(--metal)}
.at .mast{letter-spacing:.11em;gap:6px}
.at[data-ai=ADAM] .caption{font-family:monospace;font-size:14px}
:host{display:block;white-space:normal;letter-spacing:normal;text-align:left;font-style:normal;font-weight:400;line-height:normal;text-shadow:none;--shadowWidth:0}
.at .housing{--accent:#7df4ed;--metal:#ffcc88;--bronze:#50331f;--top:#1c4549;--deep:#061c24;--surface:#358694;--ocean:#063041;--angle:16deg;overflow-wrap:anywhere}
.at .dial-title{flex-wrap:wrap}
.at .day{white-space:normal}
.at .ledger div{flex-wrap:wrap}
.at .ledger span{margin-left:auto}
.at .place{font-size:clamp(18px,7.5cqw,34px)}
.at .air{padding-inline:10px}
.at .caption{height:40px}
.at .dispatch p{white-space:pre-line}
.at .celestial{max-width:912px}
.at .celestial .enamel{padding:10px 11px 13px}
.at .celestial .mast{height:auto;min-height:32px;letter-spacing:.08em}
.at .celestial .place{font-size:clamp(19px,5.6cqw,26px);line-height:1.12;text-wrap:balance}
.at .celestial .air{font:15px/1.35 Georgia,serif;padding:7px 8px 2px;text-wrap:balance}
@container (min-width:520px){
 .at .celestial .enamel{display:grid;grid-template-columns:46% minmax(0,1fr);grid-template-rows:auto auto;align-content:center;align-items:center;padding:12px;column-gap:2%}
 .at .celestial svg{grid-row:1/3;grid-column:1}
 .at .celestial .mast{align-self:end;min-height:26px;font-size:clamp(10px,1.4cqw,12px)}
 .at .celestial .inscription{align-self:start;padding:0 2% 6px}
 .at .celestial .caption{color:var(--accent);margin-bottom:5px}
 .at .celestial .caption:before,.at .celestial .caption:after{display:none}
 .at .celestial .place{font-size:clamp(21px,3.55cqw,32px)}
 .at .celestial .air{padding-top:10px;font-size:clamp(14px,1.95cqw,17px)}
}
.at [hidden]{display:none!important}
.at .time{white-space:nowrap}
.at .long{font-size:6.9cqw}
.at[data-offscreen] *{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){.at *{animation:none!important;transition:none!important}}
`;
const sceneArt = `<div class="housing celestial">
<div class="enamel">
<div class="mast"><span>◇</span> NEO-RAPTURE ARCHIVES <span>◇</span></div>
<svg viewBox="0 0 600 360" width="100%" aria-label="ADAM’s viewfinder over the waterfront" role="img">
<defs><linearGradient id="roadGold"><stop stop-color="#754323"/><stop offset=".12" stop-color="#fac986"/><stop offset=".22" stop-color="#9c6238"/><stop offset=".35" stop-color="#e1aa65"/><stop offset=".48" stop-color="#fff2c3"/><stop offset=".67" stop-color="#bb7e3d"/><stop offset=".78" stop-color="#7e4c24"/><stop offset=".9" stop-color="#f1ce8e"/><stop offset="1" stop-color="#62351b"/></linearGradient>

<linearGradient id="skyNR" x2="0" y2="1"><stop stop-color="#09243c"/><stop offset=".4" stop-color="#586382"/><stop offset=".76" stop-color="#e08067"/><stop offset="1" stop-color="#ffc378"/></linearGradient>
<linearGradient id="lakeNR" x2="0" y2="1"><stop stop-color="#754952"/><stop offset=".3" stop-color="#304958"/><stop offset="1" stop-color="#09192a"/></linearGradient>
<radialGradient id="haloNR"><stop stop-color="#fffbc1"/><stop offset=".27" stop-color="#ffb55b" stop-opacity=".7"/><stop offset="1" stop-color="#ff8258" stop-opacity="0"/></radialGradient>
<pattern id="winNR" width="9" height="11" patternUnits="userSpaceOnUse"><rect width="4" height="6" fill="#ffd290"/></pattern>
<g id="postNR"><path d="M0 0V-175Q0 -196 20 -196H62L90 -181H23L0 -159" fill="#152133" stroke="#a99272" stroke-width="3"/><path d="M6 -175L23 -190H56M3 -146L13 -158V-10H-4" fill="#0b1925" stroke="#956d4b" stroke-width="2"/><rect x="47" y="-181" width="38" height="6" fill="#fff2b5"/><circle cx="66" cy="-178" r="61" fill="url(#haloNR)" class="lamp"/><path d="M47 -175L-2 16H175L86 -175" fill="#ffd59a12"/></g>
</defs>
<rect width="600" height="221" fill="url(#skyNR)"/>
<circle cx="407" cy="172" r="147" fill="url(#haloNR)"/><circle cx="407" cy="172" r="51" fill="#ffe4a2"/>
<path d="M0 108H250L69 116M562 148H383L555 155M136 162H422L338 169" fill="#ffe4cf55"/>
<path d="M0 180L158 119 236 169 281 153 368 190 482 161 529 141 600 160V230H0Z" fill="#54435a"/>
<path d="M0 175L165 148 250 188 377 211 514 170 600 194V222H0Z" fill="#263346"/>
<g id="nrTowers"></g>
<path d="M0 220H600V360H0Z" fill="url(#lakeNR)"/><g id="nrRipples"></g>
<g class="road"><path d="M0 160L112 192 224 224Q479 260 273 360H0" fill="#091a23"/>
<path d="M0 360C30 299 394 260 202 222C399 252 177 297 369 360Z" fill="#334052"/>
<path d="M160 360C126 313 378 259 214 224" fill="none" stroke="#ffce82" stroke-width="4" stroke-dasharray="25 14 18 12 12 11 7 9 5 7 4 6"/>
<path d="M0 345Q570 243 193 222M410 360C204 302 463 258 223 221" fill="none" stroke="#0b1a28" stroke-width="12"/>
<path d="M0 340Q570 243 193 218M410 355C204 297 463 253 223 217" fill="none" stroke="#dcaa75" stroke-width="2"/>
<path d="M205 352L121 346L215 336L175 330L248 325M259 293L231 287L289 283" fill="#ffc08862"/>
<use href="#postNR" transform="translate(206 252) scale(.23)"/><use href="#postNR" transform="translate(155 281) scale(.52)"/><use href="#postNR" transform="translate(55 323) scale(1.24)"/></g>
<g id="roadTone"></g><path d="M0 0H600V360H0Z" fill="none" stroke="url(#roadGold)" stroke-width="7"/>
<path d="M0 64L69 0M0 84L85 0M600 64L531 0M600 84L515 0M0 304L57 360M600 304L543 360" fill="none" stroke="url(#roadGold)" stroke-width="3"/>
</svg>
<div class="inscription"><div class="mast caption"></div>
<div class="place"></div>
<div class="air"></div></div>
</div></div>`;
const clockArt = ` <div class="housing" aria-label="Chronology instrument">
  <div class="dial-body">
   <div class="dial-title">
    <svg width="28" height="32" viewBox="0 0 28 32" aria-hidden="true"><g stroke="currentColor" fill="none"><path d="M14 2 26 12 24 23 14 30 4 23 2 12Z M14 7 21 13 20 21 14 25 8 21 7 13Z M14 2V8M14 25V30M2 12 8 14M26 12 20 14"/><path d="M14 10v7l4 2"/></g><circle cx="14" cy="17" r="1.7" fill="var(--accent)"/></svg>
    <strong>Chronology</strong><span class="day"></span>
   </div>
   <div class="aperture">
    <svg class="panorama" viewBox="0 0 600 484" role="img" aria-label="A brass time dial over the underwater skyline of Neo-Rapture">
     <defs>
      <linearGradient id="ug7br"><stop stop-color="#754323"/><stop offset=".12" stop-color="#fac986"/><stop offset=".22" stop-color="#9c6238"/><stop offset=".35" stop-color="#e1aa65"/><stop offset=".48" stop-color="#fff2c3"/><stop offset=".67" stop-color="#bb7e3d"/><stop offset=".78" stop-color="#7e4c24"/><stop offset=".9" stop-color="#f1ce8e"/><stop offset="1" stop-color="#62351b"/></linearGradient>
      <linearGradient id="ug7rim" x2=".22" y2="1"><stop stop-color="#ffeab5"/><stop offset=".22" stop-color="#a46b35"/><stop offset=".53" stop-color="#4d2d1d"/><stop offset=".81" stop-color="#efb16c"/><stop offset="1" stop-color="#92623b"/></linearGradient>
      <linearGradient id="ug7night" x2=".08" y2="1"><stop stop-color="var(--surface)"/><stop offset=".47" stop-color="var(--ocean)"/><stop offset="1" stop-color="var(--deep)"/></linearGradient>
      <linearGradient id="ug7jet" x2="0" y2="1"><stop stop-color="#c4fffb" stop-opacity=".49"/><stop offset="1" stop-color="#71c4f1" stop-opacity="0"/></linearGradient>
      <linearGradient id="ug7fog" x2="0" y2="1"><stop stop-color="#79e5e4" stop-opacity="0"/><stop offset="1" stop-color="#58b3c2" stop-opacity=".46"/></linearGradient>
      <linearGradient id="ug7enamel" x2="0" y2="1"><stop stop-color="#20454a"/><stop offset=".3" stop-color="#0b252c"/><stop offset="1" stop-color="#010d14"/></linearGradient>
      <linearGradient id="ug7building"><stop stop-color="#081827"/><stop offset=".35" stop-color="#214453"/><stop offset=".58" stop-color="#112738"/><stop offset="1" stop-color="#020f1a"/></linearGradient>
      <radialGradient id="ug7lamp"><stop stop-color="#fffbe0"/><stop offset=".12" stop-color="var(--light)"/><stop offset=".38" stop-color="var(--light)" stop-opacity=".32"/><stop offset="1" stop-color="var(--light)" stop-opacity="0"/></radialGradient>
      <radialGradient id="ug7mist"><stop stop-color="#93eee2" stop-opacity=".78"/><stop offset="1" stop-color="#4cdced" stop-opacity="0"/></radialGradient>
      <radialGradient id="ug7jelly" cy=".94" r=".91"><stop stop-color="#fffbeb"/><stop offset=".3" stop-color="#ff92b4" stop-opacity=".81"/><stop offset=".74" stop-color="#fc689c" stop-opacity=".27"/><stop offset="1" stop-color="#ffccc5" stop-opacity=".72"/></radialGradient>
      <radialGradient id="ug7shade"><stop offset=".68" stop-color="#001520" stop-opacity="0"/><stop offset="1" stop-color="#000b17" stop-opacity=".87"/></radialGradient>
      <clipPath id="ug7glass"><circle cx="300" cy="302" r="246"/></clipPath>
      <pattern id="ug7windows" width="9" height="13" patternUnits="userSpaceOnUse"><rect x="1" width="4" height="7" fill="#ffc683"/><rect x="1" y="1" width="3" height="3" fill="#fff1b0"/><path d="M0 10H8" stroke="#c77749" opacity=".62"/></pattern>
      <pattern id="ug7slots" width="6" height="4" patternUnits="userSpaceOnUse"><path d="M0 1H6" stroke="#dca458" stroke-width=".7"/></pattern>
      <g id="ug7tower">
       <path d="M-42 0v-122h9v-36h9v-27h11v-18h8v-14H5v14h8v18h11v27h9v36h9V0" fill="url(#ug7building)" stroke="#50b0b6" stroke-width="1.3"/>
       <path d="M-33-10v-130h6v130m5-5v-157h8v157m4-4v-162h19v162m5-2v-139h7v139m6-2v-101h6v101" fill="url(#ug7windows)"/>
       <path d="M-24-185h48m-48 4h48m-37-22h26m-46 45h10m46 0h10m-75 36h18m48 0h18M0-218v-26" fill="none" stroke="#fcd28f" stroke-width="2"/>
       <path d="M-38-3v-115m76 0V0M-26-157v140M26-157v140M-4-212v23M4-212v23M-9-201v12M9-201v12" stroke="var(--accent)" stroke-width="1.8"/>
       <circle cy="-244" r="11" fill="url(#ug7lamp)"/>
      </g>
      <g id="ug7medusa">
       <ellipse rx="63" ry="49" fill="url(#ug7mist)" opacity=".35"/>
       <g fill="none" stroke-linecap="round">
        <path d="M-33 0C-44 33 8 29-12 58S-4 99 8 117M-18 0C-33 30 1 41-2 55S-17 91 0 96M-6 0C26 48-42 43-19 78T-18 120M16 0C-5 45 43 46 26 81S14 101 27 123M29 0C14 26 50 57 35 66S26 100 39 102" stroke="#ffbaca" opacity=".8" stroke-width="1.2"/>
        <path d="M-14 0Q0 13-10 27T-4 51T4 73M3 0Q21 23 10 38T9 65T17 92M22 0Q6 22 24 36T27 65" stroke="#ff99b5" stroke-width="5" opacity=".46"/>
        <path d="M-14 0Q0 13-10 27T-4 51T4 73M3 0Q21 23 10 38T9 65T17 92M22 0Q6 22 24 36T27 65" stroke="#fff2c9" stroke-dasharray="1 4" stroke-width="2"/>
       </g>
       <g class="bell">
        <path d="M-43 1C-42-50 40-53 43 1Q36 9 29 4Q20 13 10 5Q0 14-10 5Q-20 13-29 4Q-37 9-43 1Z" fill="url(#ug7jelly)" stroke="#ffb6b7" stroke-width="1.4"/>
        <path d="M-43 1Q0-13 43 1M-30 4Q-30-28-3-36Q-15-16-10 5M30 4Q31-25 3-36Q13-10 10 5" fill="none" stroke="#ffe1cc" opacity=".78"/>
        <path d="M-40-4Q0-18 40-4" stroke="#fff2dc" stroke-width="3" stroke-linecap="round" stroke-dasharray=".5 5" fill="none"/>
       </g>
      </g>
      <g id="ug7car"><rect x="-32" y="-9" width="64" height="11" rx="5" fill="#142937" stroke="#ffdc9e"/><path d="M-27-4H26" stroke="#ffe197" stroke-width="5" stroke-dasharray="5 2"/><circle cx="30" cy="-3" r="14" fill="url(#ug7lamp)"/></g>
      <g id="ug7corner" fill="none" stroke="url(#ug7br)">
       <path d="M0 5H158L99 38H72V58H49V85L8 155V9H0M17 114V15H113L85 30H62V49H40V73Z" stroke-width="2"/>
       <path d="M22 21L60 48M22 21L43 60M22 21L74 29M22 21L28 87M22 21L90 19" stroke-width="3"/>
       <path d="M29 30V68L39 50L56 38Z" fill="#aa7242"/>
       <path d="M22 21L24 47L37 32Z" fill="#f6d9a5"/>
      </g>
      <g id="ug7side">
       <path d="M0 198L20 173 42 211V383H0Z" fill="url(#ug7enamel)" stroke="url(#ug7br)" stroke-width="2"/>
       <path d="M4 215L20 189 36 215V366H4Z" fill="url(#ug7br)"/>
       <path d="M9 220L20 200 31 220V359H9Z" fill="#08171a"/>
       <rect x="16" y="224" width="8" height="102" rx="4" fill="var(--accent)"/>
       <path d="M10 240H31M10 247H31M10 302H31M10 309H31" stroke="#664528" stroke-width="3"/>
       <circle cx="20" cy="345" r="8" fill="url(#ug7rim)"/><path d="M16 349l8-8" stroke="#403121" stroke-width="2"/>
      </g>
     </defs>
     <use href="#ug7corner"/><use href="#ug7corner" transform="translate(600 0) scale(-1 1)"/>
     <circle cx="300" cy="302" r="291" fill="url(#ug7rim)" stroke="#cd9855" stroke-width="2"/>
     <circle cx="300" cy="302" r="283" fill="#041319" stroke="#321e15" stroke-width="5"/>
     <circle cx="300" cy="302" r="278" stroke="#d8ab68" stroke-width="1" fill="none"/>
     <circle cx="300" cy="302" r="250" fill="url(#ug7br)" stroke="#f6cb85" stroke-width="2"/>
     <g clip-path="url(#ug7glass)">
      <rect width="600" height="560" fill="url(#ug7night)"/>
      <ellipse cx="297" cy="115" rx="205" ry="146" fill="url(#ug7mist)" opacity=".64"/>
      <g class="water" fill="url(#ug7jet)">
       <path d="M241 25L56 321 274 38ZM289 28L166 332 321 39ZM325 23L296 332 351 40ZM361 29L471 340 387 42ZM411 29L493 234 427 30Z"/>
      </g>
      <g id="ug7far" opacity=".42"></g>
      <path d="M0 220H600V368H0Z" fill="url(#ug7fog)"/>
      <g id="ug7near"></g>
      <g transform="translate(300 380) scale(1.13)">
       <use href="#ug7tower"/>
       <path d="M-36-52V-156L-15-180H15L36-156V-52" fill="url(#ug7building)" stroke="#dea14d"/>
       <path d="M-27-65V-151L-16-163V-65M27-65V-151L16-163V-65" fill="url(#ug7windows)"/>
       <path d="M-10-69V-169L0-177 10-169V-69Z" fill="#113039" stroke="#ebb560"/>
       <path d="M0-165V-61M-5-163V-80M5-163V-80" stroke="var(--accent)" stroke-width="2"/>
       <circle cy="-155" r="15" fill="#12262a" stroke="url(#ug7br)" stroke-width="3"/>
       <path d="M0-167L3-158L10-155 3-152 0-143 -3-152 -10-155 -3-158Z" fill="#ffe4a1"/>
       <circle cy="-155" r="4" fill="var(--accent)"/>
      </g>
      <path d="M-32 247Q263 414 644 232" fill="none" stroke="#071526" stroke-width="17"/>
      <path d="M-32 241Q263 408 644 226M-32 253Q263 420 644 238" fill="none" stroke="#d8ad77" stroke-width="1.5"/>
      <path d="M-32 247Q263 414 644 232" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="3 6"/>
      <g transform="translate(0 -7)"><g class="railcar"><use href="#ug7car"/></g></g>
      <g id="ug7front"></g>
      <g id="ug7plankton"></g>
      <g transform="translate(165 168) rotate(-21) scale(.93)"><g class="drift"><use href="#ug7medusa"/></g></g>
      <g transform="translate(434 186) rotate(14) scale(.54)"><g class="drift" style="animation-delay:-5s"><use href="#ug7medusa"/></g></g>
      <g transform="translate(393 140) rotate(12) scale(.25)"><g class="drift"><use href="#ug7medusa"/></g></g>
      <g id="clockTone"></g><circle cx="300" cy="302" r="247" fill="url(#ug7shade)"/>
      <path d="M30 185L353 4H397L21 235ZM16 259L407 21H418L16 268Z" fill="#dcffff" opacity=".056"/>
     </g>
     <g id="ug7ticks"></g>
     <g class="index"><circle cx="300" cy="39" r="43" fill="url(#ug7lamp)"/><path d="M300 12L314 34 300 65 286 34Z" fill="url(#ug7br)" stroke="#71462a" stroke-width="2"/><path d="M300 20L308 34 300 51 292 34Z" fill="#10272e"/><circle cx="300" cy="34" r="5" fill="var(--light)"/></g>
     <use href="#ug7side"/><use href="#ug7side" transform="translate(600) scale(-1 1)"/>
     <path d="M0 352L101 377H180L214 355H386L420 377H499L600 352V484H0Z" fill="url(#ug7enamel)" stroke="url(#ug7br)" stroke-width="4"/>
     <path d="M0 375L123 399H477L600 375V454H0Z" fill="url(#ug7slots)"/>
     <g fill="none" stroke="url(#ug7br)" stroke-width="3">
      <path d="M0 372L100 394H500L600 372M0 393L99 412H501L600 393M0 414L100 430H500L600 414M0 435L105 448H495L600 435"/>
      <path d="M0 462H189L206 478H394L411 462H600"/>
     </g>
     <path d="M140 385H204L219 365H381L396 385H460L477 420 457 462H143L123 420Z" fill="url(#ug7br)" stroke="#4a2c1e" stroke-width="2"/>
     <path d="M145 391H207L222 372H378L393 391H455L469 420 453 455H147L131 420Z" fill="#06161b" stroke="#fff1bd"/>
     <path d="M250 385H284L300 376 316 385H350" stroke="#c9a264" stroke-width="2" fill="none"/>
     <circle cx="300" cy="385" r="4" fill="var(--accent)"/>
     <path d="M21 476H150M450 476H579" stroke="#bd8a58" stroke-width="2"/>
    </svg>
    <div class="time" aria-live="polite"></div>
   </div>
<div class="register"><div><small class="date"></small><strong class="calendar"></strong></div><div><small>Since last reply</small><strong class="elapsed"></strong></div></div>
<div class="ledger"></div>
<aside class="dispatch"><header><small>Mind Note</small><span class="signature">ADAM</span></header><p></p></aside>
  </div>
 </div>`;

function illustrate(root, scene, phase, rain) {
 const get = selector => root.querySelector(selector);
 const a = '#7df4ed', m = '#ffcc88', d = '#061c24';
 let seed=451;
 function rand(){
   seed=(seed*16807)%2147483647;
   return seed/2147483647;
 }
 function draw(container,tag,attributes){
   const element=document.createElementNS("http://www.w3.org/2000/svg",tag);
   for(const [attribute,value] of Object.entries(attributes)) element.setAttribute(attribute,value);
   container.appendChild(element);
   return element;
 }
 if (!scene) {
 for(let i=-54;i<=54;i++){
   const main=i%9===0;
   draw(get("#ug7ticks"),"path",{d:"M300 28v"+(main?18:i%3===0?11:6),stroke:main?"#fff1be":"#d6aa70","stroke-width":main?3:1.6,transform:"rotate("+(i*2)+" 300 302)"});
 }
 for(const [layer,count,baseline,scale] of [["far",23,325,.35],["near",12,375,.43],["front",14,450,.3]]){
   for(let i=0;i<count;i++){
     const x=48+i*510/count+rand()*13;
     const height=scale+rand()*.37;
     const width=height*(.7+rand()*.5);
     draw(get("#ug7"+layer),"use",{href:"#ug7tower",transform:"translate("+x+" "+(baseline+rand()*25)+") scale("+width+" "+height+")"});
   }
 }
 const particles=get("#ug7plankton");
 for(let i=0;i<118;i++){
   draw(particles,"circle",{cx:50+rand()*500,cy:55+rand()*345,r:.4+rand()*1.6,fill:i%4?"#bcfbfa":"#ffdfaa",opacity:.25+.6*rand(),class:i%6===0?"bubbles":"lamp",style:"animation-delay:-"+(rand()*14)+"s"});
 }
 } else {
for(let i=0;i<18;i++){
 let x=442+i*10,y=218-15-rand()*42-(i===9?53:0);
 draw(get("#nrTowers"),"rect",{x,y,width:16,height:222-y,fill:"#162637",stroke:"#be906a"});
 draw(get("#nrTowers"),"rect",{x:x+3,y:y+7,width:10,height:211-y,fill:"url(#winNR)"});
 draw(get("#nrTowers"),"path",{d:"M"+(x+8)+" "+y+"v-13",stroke:"#ffdf9a"});
}
for(let i=0;i<140;i++){
 let x=347+rand()*253;
 draw(get("#nrRipples"),"path",{d:"M"+x+" "+(222+rand()*135)+"h"+(4+rand()*24),stroke:x<440?"#ffc081":"#89c7d6",opacity:rand()*.65,class:"lamp",style:"animation-delay:-"+(rand()*4)+"s"});
}
 }
 const g=get(scene?"#roadTone":"#clockTone");g.replaceChildren();
 function path(d,c=m,w=2,f="none",attrs={}){return draw(g,"path",{d,fill:f,stroke:c,"stroke-width":w,...attrs})}
 function dot(cx,cy,r,fill,attrs={}){return draw(g,"circle",{cx,cy,r,fill,...attrs})}
 if(scene){
 for(const y of [3,335]){draw(g,"rect",{x:0,y,width:600,height:22,fill:d});for(let x=9;x<600;x+=28)draw(g,"rect",{x,y:y+5,width:16,height:12,rx:2,fill:m,opacity:.78})}
 path("M54 104V57H115M485 57H546V104M54 252V299H115M485 299H546V252",a,3);dot(77,80,7,"#ff6b46",{class:"lamp"});
 }else{
 for(let i=0;i<12;i++)path("M300 56Q373 56 424 89L392 99L278 62Z",m,1,"#091821bd",{transform:"rotate("+i*30+" 300 302)"});
 }
 let x=scene?407:300,y=scene?171:205;dot(x,y,67,"none",{stroke:a,"stroke-width":2,"stroke-dasharray":"25 8 2 8"});path("M-20 0H20M0 -20V20",scene?d:m,2,"none",{transform:"translate("+x+" "+y+")"});
 const palette = {
  Dawn:['#734375','#e59891','#ffb985','#ffe0ad','#a77484','#41335b',-81],
  Morning:['#146582','#74c5cd','#fcda99','#ffecc5','#5caeb5','#0a4b66',-49],
  Afternoon:['#06456a','#42a2ba','#fbca93','#ffe6b5','#4cbbcb','#0a5878',-16],
  Dusk:['#0c2941','#926878','#ef8654','#ffcf86','#358694','#063041',16],
  Night:['#040c24','#192b57','#425779','#857388','#384c83','#122754',49],
  Midnight:['#030619','#101539','#282348','#544a66','#202a50','#101738',81]
 }[phase];
 const housing=get('.housing');
 if (palette) {
   housing.style.setProperty('--angle',palette[6]+'deg');
   housing.style.setProperty('--surface',palette[4]);
   housing.style.setProperty('--ocean',palette[5]);
 } else if(!scene) get('.index').style.display='none';
 if(scene){
   const sky=rain?['#17222c','#394750','#738592','#b8ada0']:palette;
   if(sky) root.querySelectorAll('#skyNR stop').forEach((stop,i)=>stop.setAttribute('stop-color',sky[i]));
   if(phase==='Night'||phase==='Midnight'||rain){
     get('circle[cx="407"]').setAttribute('opacity','.22');
     get('circle[r="51"]').setAttribute('fill',rain?'#dae5df66':'#deecff');
   }
   if(rain)for(let k=0;k<68;k++)draw(g,'path',{d:'M'+rand()*600+' '+rand()*360+'l-6 14',stroke:'#d5f6ff',opacity:.35});
 }
}

export function card(kind, data) {
 const scene=kind==='scene';
 const host=document.createElement('div');
 host.setAttribute('data-archives-art',kind);
 const shadow=host.attachShadow({mode:'open'});
 const style=document.createElement('style');
 style.textContent=css;
 const root=document.createElement('div');
 root.className='at';
 root.dataset.ai='ADAM';
 root.innerHTML=scene?sceneArt:clockArt;
 shadow.append(style,root);
 const get=selector=>root.querySelector(selector);
 const text=(selector,value)=>{get(selector).textContent=value||'';};
 illustrate(root,scene,data.phase,data.rain);
 if(scene){
   get('.road').style.display=data.road?'':'none';
   text('.place',data.location);
   text('.air',data.atmosphere);
   get('.air').hidden=!data.atmosphere;
   text('.caption',data.road?'◆  ON THE ROAD  ◆':'◆  THROUGH THE LENS  ◆');
 } else {
   text('.time',data.phase||data.time||'—');
   if(get('.time').textContent.length>7)get('.time').classList.add('long');
   text('.day',data.clock||data.day);
   text('.date',[data.day,data.weekday].filter(Boolean).join(' · '));
   text('.calendar',data.calendar);
   text('.elapsed',data.elapsed||'—');
   for(const [label,key] of [['Moon phase','moon'],['Time since','since'],['Upcoming','upcoming']]){
     if(!data[key])continue;
     const line=document.createElement('div'),keyNode=document.createElement('small'),value=document.createElement('span');
     keyNode.textContent=label;
     value.textContent=data[key];
     line.append(keyNode,value);
     get('.ledger').append(line);
   }
   get('.ledger').hidden=!get('.ledger').childElementCount;
   get('.dispatch').hidden=!data.note;
   text('.dispatch p',data.note);
 }
 return host;
}
