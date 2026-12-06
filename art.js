window.RIK_SPRITES={"pc-retro":[305,312],"pc-pink":[271,315],"lamp-gold":[187,258],"lamp-lantern":[140,230],"rug-red":[357,253],"rug-pink":[406,239],"plant-pot":[225,246],"plant-vine":[270,279],"shelf-cabinet":[248,351],"shelf-books":[332,246],"picture-floral":[185,311],"books-tea":[275,228],"bed-basic":[347,328],"bed-pink":[351,331],"bed-red":[359,356],"desk-basic":[324,302],"desk-cream":[324,304],"desk-walnut":[346,312],"chair-pink":[210,302],"wall-gray":[346,312],"wall-cream":[345,311],"wall-pink":[345,311],"wall-wine":[345,311],"wall-sage":[344,310],"wall-blue":[345,311],"floor-gray":[359,184],"floor-warm":[360,184],"floor-white":[359,184],"floor-walnut":[359,185],"floor-parquet":[361,185],"floor-dark":[359,187],"chair-wood":[315,493],"chair-green":[408,555],"bed-royal":[691,694],"cat-leather":[304,485],"cat-blackhood":[312,485],"cat-cap":[321,485],"cat-varsity":[315,486],"room-base":[1216,1012],"television":[565,546],"console":[721,502],"game-case":[384,567],"pc-laptop":[469,493],"pc-tablet":[500,450],"pc-black":[544,658],"cat-bow":[340,461],"cat-pinksweater":[341,461],"cat-greenhood":[341,461],"cat-beret":[340,460],"cat-glasses":[341,460],"cat-scarf":[342,460],"cat-idle":[358,458],"cat-happy":[359,457],"cat-sleep":[421,311],"cat-stand":[422,447],"cat-read":[365,496],"cat-redscarf":[369,500],"texture-gray":[49,47],"texture-cream":[49,47],"texture-pink":[49,47],"texture-wine":[49,47],"texture-sage":[49,47],"texture-blue":[49,47]};
(() => {
 'use strict';
 const M=window.RIK_SPRITES,src=n=>'assets/sprites/'+n+'.png';
 const map={w0:'wall-gray',w1:'wall-pink',w2:'wall-sage',w3:'wall-blue',w4:'wall-cream',w5:'wall-wine',f0:'floor-gray',f1:'floor-parquet',f2:'floor-walnut',f3:'floor-warm',f4:'floor-white',f5:'floor-dark',b0:'bed-basic',b1:'bed-pink',b2:'bed-red',b3:'bed-royal',d0:'desk-basic',d1:'desk-cream',d2:'desk-walnut',c0:'chair-wood',c1:'chair-green',c2:'chair-pink',l1:'lamp-gold',l2:'lamp-lantern',r1:'rug-red',r2:'rug-pink',p1:'plant-pot',p2:'plant-vine',m1:'pc-retro',m2:'pc-pink',m3:'pc-laptop',m4:'pc-tablet',m5:'pc-black',o0:'cat-idle',o1:'cat-redscarf',o2:'cat-pinksweater',o3:'cat-greenhood',o4:'cat-leather',o5:'cat-blackhood',o6:'cat-varsity',o7:'cat-scarf',h0:'cat-idle',h1:'cat-glasses',h4:'cat-bow',h5:'cat-cap',h6:'cat-beret',t1:'television',g1:'console',a1:'game-case',s1:'shelf-cabinet',s2:'shelf-books',q1:'picture-floral',j1:'books-tea'};
 const h=(name,w)=>M[name]?w*M[name][1]/M[name][0]:0;
 const img=(name,x,y,w,hh=h(name,w),extra='')=>M[name]?'<image href="'+src(name)+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" preserveAspectRatio="none" '+extra+'/>':'';
 const bottom=(name,x,y,w)=>img(name,x,y-h(name,w),w);
 const spriteFor=id=>map[id];
 const flip=(x,w,markup)=>'<g transform="translate('+(2*x+w)+' 0) scale(-1 1)">'+markup+'</g>';
 function catGroup(r,pose='idle',animate=true){
   let outfit=map[r.outfit]||'cat-idle',hat=map[r.hat],base=outfit;
   if(r.outfit==='o0'&&r.hat==='h0'&&M['cat-'+pose])base='cat-'+pose;
   if(r.outfit==='o0'&&r.hat!=='h0'&&hat)base=hat;
   const bw=Math.min(121,132*M[base][0]/M[base][1]),bh=h(base,bw),bx=(128-bw)/2,by=135-bh;
   let a=img(base,bx,by,bw,bh);
   // The accessory assets are authored as full poses. For dressed cats, mask the head or neck portion.
   if(r.outfit!=='o0'&&hat&&r.hat!=='h0'){
     const hw=bw,hh=h(hat,hw),hy=135-hh,clip='head-'+r.hat;
     const top=r.hat==='h4'?hy+hh*.42:hy,ph=r.hat==='h4'?hh*.18:hh*.49;
     a+='<defs><clipPath id="'+clip+'"><rect x="'+(bx-1)+'" y="'+top+'" width="'+(hw+2)+'" height="'+ph+'"/></clipPath></defs>'+img(hat,bx,hy,hw,hh,'clip-path="url(#'+clip+')"');
   }
   if(r.hat==='h2')a+='<g fill="#d68eab" stroke="#714454" stroke-width="1.5"><path d="M23 55Q13 13 59 8Q105 9 100 55" fill="none" stroke="#d68eab" stroke-width="5"/><rect x="19" y="45" width="10" height="22" rx="4"/><rect x="93" y="45" width="10" height="22" rx="4"/></g>';
   if(r.hat==='h3')a+='<path d="M35 22L31 2 49 13 60 1 75 13 90 3 86 22Z" fill="#d9b456" stroke="#7f5a32" stroke-width="2"/>';
   const motion=animate?'cat-pixel pose-'+pose:'';let hint='';if(pose==='sleep')hint='<text x="98" y="30" font-size="15" fill="#96515d" class="cat-signal">z z</text>';if(pose==='read'&&base!=='cat-read')hint='<text x="109" y="62" font-size="17" class="cat-signal">📖</text>';if(pose==='happy')hint='<text x="100" y="21" font-size="19" fill="#b74764" class="cat-signal">♥</text>';return '<g class="'+motion+'">'+a+hint+'</g>';
 }
 function catSvg(r,pose='idle',animate=false){return '<svg viewBox="0 0 128 135" role="img" aria-label="Котик РиК">'+catGroup(r,pose,animate)+'</svg>'}
 function roomSvg(r,light=false,pose='idle'){
   let wall=(map[r.wall]||'wall-gray').replace('wall-',''),floor=map[r.floor]||'floor-gray';
   const w='49',hh='47',left='49,340 608,61 608,440 49,717',right='608,61 1167,339 1167,717 608,440',floorPoly='35,754 608,466 1180,754 725,978 488,978';
   let o='<svg class="room-svg '+(light?'cozy-light':'')+'" viewBox="0 0 1216 1012" role="img" aria-label="Пиксельная комната котика"><defs><clipPath id="pixel-wall-left"><polygon points="'+left+'"/></clipPath><clipPath id="pixel-wall-right"><path d="M608 61L1167 339V717L608 440Z M820 232L1017 316V528L820 432Z" fill-rule="evenodd" clip-rule="evenodd"/></clipPath><clipPath id="pixel-floor"><polygon points="'+floorPoly+'"/></clipPath><radialGradient id="pixel-glow"><stop offset="0" stop-color="#ffd789" stop-opacity=".52"/><stop offset="1" stop-color="#ffd789" stop-opacity="0"/></radialGradient><pattern id="pixel-wall-paper" patternUnits="userSpaceOnUse" width="98" height="94">'+img('texture-'+wall,0,0,98,94)+'</pattern></defs>';
   o+=img('room-base',0,0,1216,1012);
   if(wall!=='gray'){
    o+='<rect x="0" y="0" width="1216" height="750" fill="url(#pixel-wall-paper)" clip-path="url(#pixel-wall-left)"/><rect x="0" y="0" width="1216" height="750" fill="url(#pixel-wall-paper)" clip-path="url(#pixel-wall-right)"/><polygon points="'+right+'" fill="#6c4e4c" opacity=".10" clip-path="url(#pixel-wall-right)"/>';
   }
   o+=img(floor,30,463,1157,591,'clip-path="url(#pixel-floor)"');
   if(r.window==='v1'||r.window==='v2'||light){o+='<path d="M865 279L919 307V373L865 345Z M936 315L980 338V403L936 380Z M865 363L919 391V453L865 425Z M936 399L980 422V463L936 449Z" fill="'+(r.window==='v2'&&!light?'#f2a273':'#42516e')+'" opacity=".85"/>';}
   if(r.tv==='t1')o+=img('television',146,244,221);
   if(r.picture==='q1')o+=img('picture-floral',415,215,96);
   if(r.shelf==='s2')o+=img('shelf-books',475,246,160);
   if(r.rug!=='r0'&&map[r.rug])o+=bottom(map[r.rug],450,925,344);
   if(r.shelf==='s1')o+=bottom('shelf-cabinet',476,621,153);
   if(r.plant==='p1')o+=bottom('plant-pot',647,620,102);
   if(r.plant==='p2')o+=img('plant-vine',1065,337,107);
   const bed=map[r.bed]||'bed-basic';let bw=bed==='bed-royal'?455:434;
   o+=(bed==='bed-royal'?flip(100,bw,bottom(bed,100,858,bw)):bottom(bed,100,858,bw));
   if(r.console!=='g0'||r.game!=='a0'){
     o+=bottom('desk-basic',466,733,117);
     if(r.console==='g1')o+=bottom('console',479,659,85);
     if(r.game==='a1')o+=bottom('game-case',548,657,32);
   }
   const desk=map[r.desk]||'desk-basic',deskW=355,deskY=793;
   // Workstation faces the right wall; mirror the whole tabletop as one unit.
   let workstation='';
   workstation+=bottom(desk,742,deskY,deskW);
   if(r.computer!=='m0'&&map[r.computer]){const n=map[r.computer],cw=n==='pc-black'?149:n==='pc-tablet'?121:145;workstation+=bottom(n,845,627,cw)}
   if(r.lamp!=='l0'&&map[r.lamp])workstation+=bottom(map[r.lamp],1000,593,r.lamp==='l1'?57:43);
   if(r.deskdecor==='j1')workstation+=bottom('books-tea',773,655,91);
   o+=flip(742,deskW,workstation);
   const chair=map[r.chair]||'chair-wood',chairW=chair==='chair-green'?167:chair==='chair-pink'?153:147;
   o+=flip(687,chairW,bottom(chair,687,855,chairW));
   o+='<ellipse cx="584" cy="940" rx="68" ry="15" fill="#543122" opacity=".22"/><g transform="translate(499 748) scale(1.43)"><g id="room-cat">'+catGroup(r,pose,true)+'</g></g>';
   if(light)o+='<g class="pixel-atmosphere" pointer-events="none"><path d="M608 4L1210 310V768L725 1004H488L5 768V310Z" fill="#241c40" opacity=".40"/><ellipse cx="915" cy="600" rx="304" ry="245" fill="url(#pixel-glow)"/><ellipse cx="400" cy="790" rx="380" ry="165" fill="url(#pixel-glow)" opacity=".5"/></g>';
   return o+'</svg>';
 }
 function thumbnail(i,r){const name=map[i.id];if(['outfit','hat'].includes(i.slot))return catSvg({outfit:'o0',hat:'h0',[i.slot]:i.id});if(i.slot==='window'){const color=i.id==='v1'?'#555d89':i.id==='v2'?'#f4b0a7':'#b9d9e3';return '<svg viewBox="0 0 120 100" role="img" aria-label="'+i.name+'"><rect x="13" y="9" width="94" height="82" rx="5" fill="#ba8d70"/><rect x="19" y="15" width="82" height="70" fill="'+color+'"/><path d="M60 15v70M19 50h82" stroke="#f8e3c9" stroke-width="5"/>'+(i.id==='v1'?'<circle cx="83" cy="29" r="10" fill="#ffe8b1"/>':i.id==='v2'?'<circle cx="38" cy="33" r="11" fill="#ffe8b1"/>':'')+'</svg>'}if(!name)return '<span class="no-asset">∅</span>';return '<img class="sprite-thumb" src="'+src(name)+'" alt="" loading="lazy">'}
 window.RIK_ART={roomSvg,catSvg,catGroup,thumbnail,spriteFor,meta:M};
})();
