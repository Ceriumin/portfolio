var f=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var ni=f((cD,Qr)=>{"use strict";Qr.exports={aliceblue:[240,248,255],antiquewhite:[250,235,215],aqua:[0,255,255],aquamarine:[127,255,212],azure:[240,255,255],beige:[245,245,220],bisque:[255,228,196],black:[0,0,0],blanchedalmond:[255,235,205],blue:[0,0,255],blueviolet:[138,43,226],brown:[165,42,42],burlywood:[222,184,135],cadetblue:[95,158,160],chartreuse:[127,255,0],chocolate:[210,105,30],coral:[255,127,80],cornflowerblue:[100,149,237],cornsilk:[255,248,220],crimson:[220,20,60],cyan:[0,255,255],darkblue:[0,0,139],darkcyan:[0,139,139],darkgoldenrod:[184,134,11],darkgray:[169,169,169],darkgreen:[0,100,0],darkgrey:[169,169,169],darkkhaki:[189,183,107],darkmagenta:[139,0,139],darkolivegreen:[85,107,47],darkorange:[255,140,0],darkorchid:[153,50,204],darkred:[139,0,0],darksalmon:[233,150,122],darkseagreen:[143,188,143],darkslateblue:[72,61,139],darkslategray:[47,79,79],darkslategrey:[47,79,79],darkturquoise:[0,206,209],darkviolet:[148,0,211],deeppink:[255,20,147],deepskyblue:[0,191,255],dimgray:[105,105,105],dimgrey:[105,105,105],dodgerblue:[30,144,255],firebrick:[178,34,34],floralwhite:[255,250,240],forestgreen:[34,139,34],fuchsia:[255,0,255],gainsboro:[220,220,220],ghostwhite:[248,248,255],gold:[255,215,0],goldenrod:[218,165,32],gray:[128,128,128],green:[0,128,0],greenyellow:[173,255,47],grey:[128,128,128],honeydew:[240,255,240],hotpink:[255,105,180],indianred:[205,92,92],indigo:[75,0,130],ivory:[255,255,240],khaki:[240,230,140],lavender:[230,230,250],lavenderblush:[255,240,245],lawngreen:[124,252,0],lemonchiffon:[255,250,205],lightblue:[173,216,230],lightcoral:[240,128,128],lightcyan:[224,255,255],lightgoldenrodyellow:[250,250,210],lightgray:[211,211,211],lightgreen:[144,238,144],lightgrey:[211,211,211],lightpink:[255,182,193],lightsalmon:[255,160,122],lightseagreen:[32,178,170],lightskyblue:[135,206,250],lightslategray:[119,136,153],lightslategrey:[119,136,153],lightsteelblue:[176,196,222],lightyellow:[255,255,224],lime:[0,255,0],limegreen:[50,205,50],linen:[250,240,230],magenta:[255,0,255],maroon:[128,0,0],mediumaquamarine:[102,205,170],mediumblue:[0,0,205],mediumorchid:[186,85,211],mediumpurple:[147,112,219],mediumseagreen:[60,179,113],mediumslateblue:[123,104,238],mediumspringgreen:[0,250,154],mediumturquoise:[72,209,204],mediumvioletred:[199,21,133],midnightblue:[25,25,112],mintcream:[245,255,250],mistyrose:[255,228,225],moccasin:[255,228,181],navajowhite:[255,222,173],navy:[0,0,128],oldlace:[253,245,230],olive:[128,128,0],olivedrab:[107,142,35],orange:[255,165,0],orangered:[255,69,0],orchid:[218,112,214],palegoldenrod:[238,232,170],palegreen:[152,251,152],paleturquoise:[175,238,238],palevioletred:[219,112,147],papayawhip:[255,239,213],peachpuff:[255,218,185],peru:[205,133,63],pink:[255,192,203],plum:[221,160,221],powderblue:[176,224,230],purple:[128,0,128],rebeccapurple:[102,51,153],red:[255,0,0],rosybrown:[188,143,143],royalblue:[65,105,225],saddlebrown:[139,69,19],salmon:[250,128,114],sandybrown:[244,164,96],seagreen:[46,139,87],seashell:[255,245,238],sienna:[160,82,45],silver:[192,192,192],skyblue:[135,206,235],slateblue:[106,90,205],slategray:[112,128,144],slategrey:[112,128,144],snow:[255,250,250],springgreen:[0,255,127],steelblue:[70,130,180],tan:[210,180,140],teal:[0,128,128],thistle:[216,191,216],tomato:[255,99,71],turquoise:[64,224,208],violet:[238,130,238],wheat:[245,222,179],white:[255,255,255],whitesmoke:[245,245,245],yellow:[255,255,0],yellowgreen:[154,205,50]}});var lt=f((dD,ti)=>{var ie=ni(),ei={};for(let e of Object.keys(ie))ei[ie[e]]=e;var I={rgb:{channels:3,labels:"rgb"},hsl:{channels:3,labels:"hsl"},hsv:{channels:3,labels:"hsv"},hwb:{channels:3,labels:"hwb"},cmyk:{channels:4,labels:"cmyk"},xyz:{channels:3,labels:"xyz"},lab:{channels:3,labels:"lab"},lch:{channels:3,labels:"lch"},hex:{channels:1,labels:["hex"]},keyword:{channels:1,labels:["keyword"]},ansi16:{channels:1,labels:["ansi16"]},ansi256:{channels:1,labels:["ansi256"]},hcg:{channels:3,labels:["h","c","g"]},apple:{channels:3,labels:["r16","g16","b16"]},gray:{channels:1,labels:["gray"]}};ti.exports=I;for(let e of Object.keys(I)){if(!("channels"in I[e]))throw new Error("missing channels property: "+e);if(!("labels"in I[e]))throw new Error("missing channel labels property: "+e);if(I[e].labels.length!==I[e].channels)throw new Error("channel and label counts mismatch: "+e);let{channels:n,labels:t}=I[e];delete I[e].channels,delete I[e].labels,Object.defineProperty(I[e],"channels",{value:n}),Object.defineProperty(I[e],"labels",{value:t})}I.rgb.hsl=function(e){let n=e[0]/255,t=e[1]/255,r=e[2]/255,i=Math.min(n,t,r),s=Math.max(n,t,r),o=s-i,u,a;s===i?u=0:n===s?u=(t-r)/o:t===s?u=2+(r-n)/o:r===s&&(u=4+(n-t)/o),u=Math.min(u*60,360),u<0&&(u+=360);let h=(i+s)/2;return s===i?a=0:h<=.5?a=o/(s+i):a=o/(2-s-i),[u,a*100,h*100]};I.rgb.hsv=function(e){let n,t,r,i,s,o=e[0]/255,u=e[1]/255,a=e[2]/255,h=Math.max(o,u,a),C=h-Math.min(o,u,a),y=function(v){return(h-v)/6/C+1/2};return C===0?(i=0,s=0):(s=C/h,n=y(o),t=y(u),r=y(a),o===h?i=r-t:u===h?i=1/3+n-r:a===h&&(i=2/3+t-n),i<0?i+=1:i>1&&(i-=1)),[i*360,s*100,h*100]};I.rgb.hwb=function(e){let n=e[0],t=e[1],r=e[2],i=I.rgb.hsl(e)[0],s=1/255*Math.min(n,Math.min(t,r));return r=1-1/255*Math.max(n,Math.max(t,r)),[i,s*100,r*100]};I.rgb.cmyk=function(e){let n=e[0]/255,t=e[1]/255,r=e[2]/255,i=Math.min(1-n,1-t,1-r),s=(1-n-i)/(1-i)||0,o=(1-t-i)/(1-i)||0,u=(1-r-i)/(1-i)||0;return[s*100,o*100,u*100,i*100]};function Ya(e,n){return(e[0]-n[0])**2+(e[1]-n[1])**2+(e[2]-n[2])**2}I.rgb.keyword=function(e){let n=ei[e];if(n)return n;let t=1/0,r;for(let i of Object.keys(ie)){let s=ie[i],o=Ya(e,s);o<t&&(t=o,r=i)}return r};I.keyword.rgb=function(e){return ie[e]};I.rgb.xyz=function(e){let n=e[0]/255,t=e[1]/255,r=e[2]/255;n=n>.04045?((n+.055)/1.055)**2.4:n/12.92,t=t>.04045?((t+.055)/1.055)**2.4:t/12.92,r=r>.04045?((r+.055)/1.055)**2.4:r/12.92;let i=n*.4124+t*.3576+r*.1805,s=n*.2126+t*.7152+r*.0722,o=n*.0193+t*.1192+r*.9505;return[i*100,s*100,o*100]};I.rgb.lab=function(e){let n=I.rgb.xyz(e),t=n[0],r=n[1],i=n[2];t/=95.047,r/=100,i/=108.883,t=t>.008856?t**(1/3):7.787*t+16/116,r=r>.008856?r**(1/3):7.787*r+16/116,i=i>.008856?i**(1/3):7.787*i+16/116;let s=116*r-16,o=500*(t-r),u=200*(r-i);return[s,o,u]};I.hsl.rgb=function(e){let n=e[0]/360,t=e[1]/100,r=e[2]/100,i,s,o;if(t===0)return o=r*255,[o,o,o];r<.5?i=r*(1+t):i=r+t-r*t;let u=2*r-i,a=[0,0,0];for(let h=0;h<3;h++)s=n+1/3*-(h-1),s<0&&s++,s>1&&s--,6*s<1?o=u+(i-u)*6*s:2*s<1?o=i:3*s<2?o=u+(i-u)*(2/3-s)*6:o=u,a[h]=o*255;return a};I.hsl.hsv=function(e){let n=e[0],t=e[1]/100,r=e[2]/100,i=t,s=Math.max(r,.01);r*=2,t*=r<=1?r:2-r,i*=s<=1?s:2-s;let o=(r+t)/2,u=r===0?2*i/(s+i):2*t/(r+t);return[n,u*100,o*100]};I.hsv.rgb=function(e){let n=e[0]/60,t=e[1]/100,r=e[2]/100,i=Math.floor(n)%6,s=n-Math.floor(n),o=255*r*(1-t),u=255*r*(1-t*s),a=255*r*(1-t*(1-s));switch(r*=255,i){case 0:return[r,a,o];case 1:return[u,r,o];case 2:return[o,r,a];case 3:return[o,u,r];case 4:return[a,o,r];case 5:return[r,o,u]}};I.hsv.hsl=function(e){let n=e[0],t=e[1]/100,r=e[2]/100,i=Math.max(r,.01),s,o;o=(2-t)*r;let u=(2-t)*i;return s=t*i,s/=u<=1?u:2-u,s=s||0,o/=2,[n,s*100,o*100]};I.hwb.rgb=function(e){let n=e[0]/360,t=e[1]/100,r=e[2]/100,i=t+r,s;i>1&&(t/=i,r/=i);let o=Math.floor(6*n),u=1-r;s=6*n-o,(o&1)!==0&&(s=1-s);let a=t+s*(u-t),h,C,y;switch(o){default:case 6:case 0:h=u,C=a,y=t;break;case 1:h=a,C=u,y=t;break;case 2:h=t,C=u,y=a;break;case 3:h=t,C=a,y=u;break;case 4:h=a,C=t,y=u;break;case 5:h=u,C=t,y=a;break}return[h*255,C*255,y*255]};I.cmyk.rgb=function(e){let n=e[0]/100,t=e[1]/100,r=e[2]/100,i=e[3]/100,s=1-Math.min(1,n*(1-i)+i),o=1-Math.min(1,t*(1-i)+i),u=1-Math.min(1,r*(1-i)+i);return[s*255,o*255,u*255]};I.xyz.rgb=function(e){let n=e[0]/100,t=e[1]/100,r=e[2]/100,i,s,o;return i=n*3.2406+t*-1.5372+r*-.4986,s=n*-.9689+t*1.8758+r*.0415,o=n*.0557+t*-.204+r*1.057,i=i>.0031308?1.055*i**(1/2.4)-.055:i*12.92,s=s>.0031308?1.055*s**(1/2.4)-.055:s*12.92,o=o>.0031308?1.055*o**(1/2.4)-.055:o*12.92,i=Math.min(Math.max(0,i),1),s=Math.min(Math.max(0,s),1),o=Math.min(Math.max(0,o),1),[i*255,s*255,o*255]};I.xyz.lab=function(e){let n=e[0],t=e[1],r=e[2];n/=95.047,t/=100,r/=108.883,n=n>.008856?n**(1/3):7.787*n+16/116,t=t>.008856?t**(1/3):7.787*t+16/116,r=r>.008856?r**(1/3):7.787*r+16/116;let i=116*t-16,s=500*(n-t),o=200*(t-r);return[i,s,o]};I.lab.xyz=function(e){let n=e[0],t=e[1],r=e[2],i,s,o;s=(n+16)/116,i=t/500+s,o=s-r/200;let u=s**3,a=i**3,h=o**3;return s=u>.008856?u:(s-16/116)/7.787,i=a>.008856?a:(i-16/116)/7.787,o=h>.008856?h:(o-16/116)/7.787,i*=95.047,s*=100,o*=108.883,[i,s,o]};I.lab.lch=function(e){let n=e[0],t=e[1],r=e[2],i;i=Math.atan2(r,t)*360/2/Math.PI,i<0&&(i+=360);let o=Math.sqrt(t*t+r*r);return[n,o,i]};I.lch.lab=function(e){let n=e[0],t=e[1],i=e[2]/360*2*Math.PI,s=t*Math.cos(i),o=t*Math.sin(i);return[n,s,o]};I.rgb.ansi16=function(e,n=null){let[t,r,i]=e,s=n===null?I.rgb.hsv(e)[2]:n;if(s=Math.round(s/50),s===0)return 30;let o=30+(Math.round(i/255)<<2|Math.round(r/255)<<1|Math.round(t/255));return s===2&&(o+=60),o};I.hsv.ansi16=function(e){return I.rgb.ansi16(I.hsv.rgb(e),e[2])};I.rgb.ansi256=function(e){let n=e[0],t=e[1],r=e[2];return n===t&&t===r?n<8?16:n>248?231:Math.round((n-8)/247*24)+232:16+36*Math.round(n/255*5)+6*Math.round(t/255*5)+Math.round(r/255*5)};I.ansi16.rgb=function(e){let n=e%10;if(n===0||n===7)return e>50&&(n+=3.5),n=n/10.5*255,[n,n,n];let t=(~~(e>50)+1)*.5,r=(n&1)*t*255,i=(n>>1&1)*t*255,s=(n>>2&1)*t*255;return[r,i,s]};I.ansi256.rgb=function(e){if(e>=232){let s=(e-232)*10+8;return[s,s,s]}e-=16;let n,t=Math.floor(e/36)/5*255,r=Math.floor((n=e%36)/6)/5*255,i=n%6/5*255;return[t,r,i]};I.rgb.hex=function(e){let t=(((Math.round(e[0])&255)<<16)+((Math.round(e[1])&255)<<8)+(Math.round(e[2])&255)).toString(16).toUpperCase();return"000000".substring(t.length)+t};I.hex.rgb=function(e){let n=e.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);if(!n)return[0,0,0];let t=n[0];n[0].length===3&&(t=t.split("").map(u=>u+u).join(""));let r=parseInt(t,16),i=r>>16&255,s=r>>8&255,o=r&255;return[i,s,o]};I.rgb.hcg=function(e){let n=e[0]/255,t=e[1]/255,r=e[2]/255,i=Math.max(Math.max(n,t),r),s=Math.min(Math.min(n,t),r),o=i-s,u,a;return o<1?u=s/(1-o):u=0,o<=0?a=0:i===n?a=(t-r)/o%6:i===t?a=2+(r-n)/o:a=4+(n-t)/o,a/=6,a%=1,[a*360,o*100,u*100]};I.hsl.hcg=function(e){let n=e[1]/100,t=e[2]/100,r=t<.5?2*n*t:2*n*(1-t),i=0;return r<1&&(i=(t-.5*r)/(1-r)),[e[0],r*100,i*100]};I.hsv.hcg=function(e){let n=e[1]/100,t=e[2]/100,r=n*t,i=0;return r<1&&(i=(t-r)/(1-r)),[e[0],r*100,i*100]};I.hcg.rgb=function(e){let n=e[0]/360,t=e[1]/100,r=e[2]/100;if(t===0)return[r*255,r*255,r*255];let i=[0,0,0],s=n%1*6,o=s%1,u=1-o,a=0;switch(Math.floor(s)){case 0:i[0]=1,i[1]=o,i[2]=0;break;case 1:i[0]=u,i[1]=1,i[2]=0;break;case 2:i[0]=0,i[1]=1,i[2]=o;break;case 3:i[0]=0,i[1]=u,i[2]=1;break;case 4:i[0]=o,i[1]=0,i[2]=1;break;default:i[0]=1,i[1]=0,i[2]=u}return a=(1-t)*r,[(t*i[0]+a)*255,(t*i[1]+a)*255,(t*i[2]+a)*255]};I.hcg.hsv=function(e){let n=e[1]/100,t=e[2]/100,r=n+t*(1-n),i=0;return r>0&&(i=n/r),[e[0],i*100,r*100]};I.hcg.hsl=function(e){let n=e[1]/100,r=e[2]/100*(1-n)+.5*n,i=0;return r>0&&r<.5?i=n/(2*r):r>=.5&&r<1&&(i=n/(2*(1-r))),[e[0],i*100,r*100]};I.hcg.hwb=function(e){let n=e[1]/100,t=e[2]/100,r=n+t*(1-n);return[e[0],(r-n)*100,(1-r)*100]};I.hwb.hcg=function(e){let n=e[1]/100,r=1-e[2]/100,i=r-n,s=0;return i<1&&(s=(r-i)/(1-i)),[e[0],i*100,s*100]};I.apple.rgb=function(e){return[e[0]/65535*255,e[1]/65535*255,e[2]/65535*255]};I.rgb.apple=function(e){return[e[0]/255*65535,e[1]/255*65535,e[2]/255*65535]};I.gray.rgb=function(e){return[e[0]/100*255,e[0]/100*255,e[0]/100*255]};I.gray.hsl=function(e){return[0,0,e[0]]};I.gray.hsv=I.gray.hsl;I.gray.hwb=function(e){return[0,100,e[0]]};I.gray.cmyk=function(e){return[0,0,0,e[0]]};I.gray.lab=function(e){return[e[0],0,0]};I.gray.hex=function(e){let n=Math.round(e[0]/100*255)&255,r=((n<<16)+(n<<8)+n).toString(16).toUpperCase();return"000000".substring(r.length)+r};I.rgb.gray=function(e){return[(e[0]+e[1]+e[2])/3/255*100]}});var ii=f((fD,ri)=>{var be=lt();function Ka(){let e={},n=Object.keys(be);for(let t=n.length,r=0;r<t;r++)e[n[r]]={distance:-1,parent:null};return e}function Xa(e){let n=Ka(),t=[e];for(n[e].distance=0;t.length;){let r=t.pop(),i=Object.keys(be[r]);for(let s=i.length,o=0;o<s;o++){let u=i[o],a=n[u];a.distance===-1&&(a.distance=n[r].distance+1,a.parent=r,t.unshift(u))}}return n}function za(e,n){return function(t){return n(e(t))}}function Ja(e,n){let t=[n[e].parent,e],r=be[n[e].parent][e],i=n[e].parent;for(;n[i].parent;)t.unshift(n[i].parent),r=za(be[n[i].parent][i],r),i=n[i].parent;return r.conversion=t,r}ri.exports=function(e){let n=Xa(e),t={},r=Object.keys(n);for(let i=r.length,s=0;s<i;s++){let o=r[s];n[o].parent!==null&&(t[o]=Ja(o,n))}return t}});var oi=f((DD,si)=>{var at=lt(),Za=ii(),kn={},Qa=Object.keys(at);function nh(e){let n=function(...t){let r=t[0];return r==null?r:(r.length>1&&(t=r),e(t))};return"conversion"in e&&(n.conversion=e.conversion),n}function eh(e){let n=function(...t){let r=t[0];if(r==null)return r;r.length>1&&(t=r);let i=e(t);if(typeof i=="object")for(let s=i.length,o=0;o<s;o++)i[o]=Math.round(i[o]);return i};return"conversion"in e&&(n.conversion=e.conversion),n}Qa.forEach(e=>{kn[e]={},Object.defineProperty(kn[e],"channels",{value:at[e].channels}),Object.defineProperty(kn[e],"labels",{value:at[e].labels});let n=Za(e);Object.keys(n).forEach(r=>{let i=n[r];kn[e][r]=eh(i),kn[e][r].raw=nh(i)})});si.exports=kn});var ci=f((TD,_i)=>{"use strict";var ui=(e,n)=>(...t)=>`\x1B[${e(...t)+n}m`,li=(e,n)=>(...t)=>{let r=e(...t);return`\x1B[${38+n};5;${r}m`},ai=(e,n)=>(...t)=>{let r=e(...t);return`\x1B[${38+n};2;${r[0]};${r[1]};${r[2]}m`},ye=e=>e,hi=(e,n,t)=>[e,n,t],qn=(e,n,t)=>{Object.defineProperty(e,n,{get:()=>{let r=t();return Object.defineProperty(e,n,{value:r,enumerable:!0,configurable:!0}),r},enumerable:!0,configurable:!0})},ht,Un=(e,n,t,r)=>{ht===void 0&&(ht=oi());let i=r?10:0,s={};for(let[o,u]of Object.entries(ht)){let a=o==="ansi16"?"ansi":o;o===n?s[a]=e(t,i):typeof u=="object"&&(s[a]=e(u[n],i))}return s};function th(){let e=new Map,n={modifier:{reset:[0,0],bold:[1,22],dim:[2,22],italic:[3,23],underline:[4,24],inverse:[7,27],hidden:[8,28],strikethrough:[9,29]},color:{black:[30,39],red:[31,39],green:[32,39],yellow:[33,39],blue:[34,39],magenta:[35,39],cyan:[36,39],white:[37,39],blackBright:[90,39],redBright:[91,39],greenBright:[92,39],yellowBright:[93,39],blueBright:[94,39],magentaBright:[95,39],cyanBright:[96,39],whiteBright:[97,39]},bgColor:{bgBlack:[40,49],bgRed:[41,49],bgGreen:[42,49],bgYellow:[43,49],bgBlue:[44,49],bgMagenta:[45,49],bgCyan:[46,49],bgWhite:[47,49],bgBlackBright:[100,49],bgRedBright:[101,49],bgGreenBright:[102,49],bgYellowBright:[103,49],bgBlueBright:[104,49],bgMagentaBright:[105,49],bgCyanBright:[106,49],bgWhiteBright:[107,49]}};n.color.gray=n.color.blackBright,n.bgColor.bgGray=n.bgColor.bgBlackBright,n.color.grey=n.color.blackBright,n.bgColor.bgGrey=n.bgColor.bgBlackBright;for(let[t,r]of Object.entries(n)){for(let[i,s]of Object.entries(r))n[i]={open:`\x1B[${s[0]}m`,close:`\x1B[${s[1]}m`},r[i]=n[i],e.set(s[0],s[1]);Object.defineProperty(n,t,{value:r,enumerable:!1})}return Object.defineProperty(n,"codes",{value:e,enumerable:!1}),n.color.close="\x1B[39m",n.bgColor.close="\x1B[49m",qn(n.color,"ansi",()=>Un(ui,"ansi16",ye,!1)),qn(n.color,"ansi256",()=>Un(li,"ansi256",ye,!1)),qn(n.color,"ansi16m",()=>Un(ai,"rgb",hi,!1)),qn(n.bgColor,"ansi",()=>Un(ui,"ansi16",ye,!0)),qn(n.bgColor,"ansi256",()=>Un(li,"ansi256",ye,!0)),qn(n.bgColor,"ansi16m",()=>Un(ai,"rgb",hi,!0)),n}Object.defineProperty(_i,"exports",{enumerable:!0,get:th})});var fi=f((pD,di)=>{"use strict";di.exports=(e,n=process.argv)=>{let t=e.startsWith("-")?"":e.length===1?"-":"--",r=n.indexOf(t+e),i=n.indexOf("--");return r!==-1&&(i===-1||r<i)}});var pi=f((gD,Ti)=>{"use strict";var rh=require("os"),Di=require("tty"),tn=fi(),{env:U}=process,yn;tn("no-color")||tn("no-colors")||tn("color=false")||tn("color=never")?yn=0:(tn("color")||tn("colors")||tn("color=true")||tn("color=always"))&&(yn=1);"FORCE_COLOR"in U&&(U.FORCE_COLOR==="true"?yn=1:U.FORCE_COLOR==="false"?yn=0:yn=U.FORCE_COLOR.length===0?1:Math.min(parseInt(U.FORCE_COLOR,10),3));function _t(e){return e===0?!1:{level:e,hasBasic:!0,has256:e>=2,has16m:e>=3}}function ct(e,n){if(yn===0)return 0;if(tn("color=16m")||tn("color=full")||tn("color=truecolor"))return 3;if(tn("color=256"))return 2;if(e&&!n&&yn===void 0)return 0;let t=yn||0;if(U.TERM==="dumb")return t;if(process.platform==="win32"){let r=rh.release().split(".");return Number(r[0])>=10&&Number(r[2])>=10586?Number(r[2])>=14931?3:2:1}if("CI"in U)return["TRAVIS","CIRCLECI","APPVEYOR","GITLAB_CI","GITHUB_ACTIONS","BUILDKITE"].some(r=>r in U)||U.CI_NAME==="codeship"?1:t;if("TEAMCITY_VERSION"in U)return/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(U.TEAMCITY_VERSION)?1:0;if(U.COLORTERM==="truecolor")return 3;if("TERM_PROGRAM"in U){let r=parseInt((U.TERM_PROGRAM_VERSION||"").split(".")[0],10);switch(U.TERM_PROGRAM){case"iTerm.app":return r>=3?3:2;case"Apple_Terminal":return 2}}return/-256(color)?$/i.test(U.TERM)?2:/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(U.TERM)||"COLORTERM"in U?1:t}function ih(e){let n=ct(e,e&&e.isTTY);return _t(n)}Ti.exports={supportsColor:ih,stdout:_t(ct(!0,Di.isatty(1))),stderr:_t(ct(!0,Di.isatty(2)))}});var Ei=f((ED,gi)=>{"use strict";var sh=(e,n,t)=>{let r=e.indexOf(n);if(r===-1)return e;let i=n.length,s=0,o="";do o+=e.substr(s,r-s)+n+t,s=r+i,r=e.indexOf(n,s);while(r!==-1);return o+=e.substr(s),o},oh=(e,n,t,r)=>{let i=0,s="";do{let o=e[r-1]==="\r";s+=e.substr(i,(o?r-1:r)-i)+n+(o?`\r
`:`
`)+t,i=r+1,r=e.indexOf(`
`,i)}while(r!==-1);return s+=e.substr(i),s};gi.exports={stringReplaceAll:sh,stringEncaseCRLFWithFirstIndex:oh}});var Ci=f((mD,Ii)=>{"use strict";var uh=/(?:\\(u(?:[a-f\d]{4}|\{[a-f\d]{1,6}\})|x[a-f\d]{2}|.))|(?:\{(~)?(\w+(?:\([^)]*\))?(?:\.\w+(?:\([^)]*\))?)*)(?:[ \t]|(?=\r?\n)))|(\})|((?:.|[\r\n\f])+?)/gi,mi=/(?:^|\.)(\w+)(?:\(([^)]*)\))?/g,lh=/^(['"])((?:\\.|(?!\1)[^\\])*)\1$/,ah=/\\(u(?:[a-f\d]{4}|{[a-f\d]{1,6}})|x[a-f\d]{2}|.)|([^\\])/gi,hh=new Map([["n",`
`],["r","\r"],["t","	"],["b","\b"],["f","\f"],["v","\v"],["0","\0"],["\\","\\"],["e","\x1B"],["a","\x07"]]);function Ai(e){let n=e[0]==="u",t=e[1]==="{";return n&&!t&&e.length===5||e[0]==="x"&&e.length===3?String.fromCharCode(parseInt(e.slice(1),16)):n&&t?String.fromCodePoint(parseInt(e.slice(2,-1),16)):hh.get(e)||e}function _h(e,n){let t=[],r=n.trim().split(/\s*,\s*/g),i;for(let s of r){let o=Number(s);if(!Number.isNaN(o))t.push(o);else if(i=s.match(lh))t.push(i[2].replace(ah,(u,a,h)=>a?Ai(a):h));else throw new Error(`Invalid Chalk template style argument: ${s} (in style '${e}')`)}return t}function ch(e){mi.lastIndex=0;let n=[],t;for(;(t=mi.exec(e))!==null;){let r=t[1];if(t[2]){let i=_h(r,t[2]);n.push([r].concat(i))}else n.push([r])}return n}function Li(e,n){let t={};for(let i of n)for(let s of i.styles)t[s[0]]=i.inverse?null:s.slice(1);let r=e;for(let[i,s]of Object.entries(t))if(Array.isArray(s)){if(!(i in r))throw new Error(`Unknown Chalk style: ${i}`);r=s.length>0?r[i](...s):r[i]}return r}Ii.exports=(e,n)=>{let t=[],r=[],i=[];if(n.replace(uh,(s,o,u,a,h,C)=>{if(o)i.push(Ai(o));else if(a){let y=i.join("");i=[],r.push(t.length===0?y:Li(e,t)(y)),t.push({inverse:u,styles:ch(a)})}else if(h){if(t.length===0)throw new Error("Found extraneous } in Chalk template literal");r.push(Li(e,t)(i.join(""))),i=[],t.pop()}else i.push(C)}),r.push(i.join("")),t.length>0){let s=`Chalk template literal is missing ${t.length} closing bracket${t.length===1?"":"s"} (\`}\`)`;throw new Error(s)}return r.join("")}});var oe=f((LD,vi)=>{"use strict";var se=ci(),{stdout:ft,stderr:Dt}=pi(),{stringReplaceAll:dh,stringEncaseCRLFWithFirstIndex:fh}=Ei(),{isArray:we}=Array,yi=["ansi","ansi","ansi256","ansi16m"],jn=Object.create(null),Dh=(e,n={})=>{if(n.level&&!(Number.isInteger(n.level)&&n.level>=0&&n.level<=3))throw new Error("The `level` option should be an integer from 0 to 3");let t=ft?ft.level:0;e.level=n.level===void 0?t:n.level},Tt=class{constructor(n){return wi(n)}},wi=e=>{let n={};return Dh(n,e),n.template=(...t)=>Si(n.template,...t),Object.setPrototypeOf(n,Re.prototype),Object.setPrototypeOf(n.template,n),n.template.constructor=()=>{throw new Error("`chalk.constructor()` is deprecated. Use `new chalk.Instance()` instead.")},n.template.Instance=Tt,n.template};function Re(e){return wi(e)}for(let[e,n]of Object.entries(se))jn[e]={get(){let t=Se(this,pt(n.open,n.close,this._styler),this._isEmpty);return Object.defineProperty(this,e,{value:t}),t}};jn.visible={get(){let e=Se(this,this._styler,!0);return Object.defineProperty(this,"visible",{value:e}),e}};var Ri=["rgb","hex","keyword","hsl","hsv","hwb","ansi","ansi256"];for(let e of Ri)jn[e]={get(){let{level:n}=this;return function(...t){let r=pt(se.color[yi[n]][e](...t),se.color.close,this._styler);return Se(this,r,this._isEmpty)}}};for(let e of Ri){let n="bg"+e[0].toUpperCase()+e.slice(1);jn[n]={get(){let{level:t}=this;return function(...r){let i=pt(se.bgColor[yi[t]][e](...r),se.bgColor.close,this._styler);return Se(this,i,this._isEmpty)}}}}var Th=Object.defineProperties(()=>{},{...jn,level:{enumerable:!0,get(){return this._generator.level},set(e){this._generator.level=e}}}),pt=(e,n,t)=>{let r,i;return t===void 0?(r=e,i=n):(r=t.openAll+e,i=n+t.closeAll),{open:e,close:n,openAll:r,closeAll:i,parent:t}},Se=(e,n,t)=>{let r=(...i)=>we(i[0])&&we(i[0].raw)?bi(r,Si(r,...i)):bi(r,i.length===1?""+i[0]:i.join(" "));return Object.setPrototypeOf(r,Th),r._generator=e,r._styler=n,r._isEmpty=t,r},bi=(e,n)=>{if(e.level<=0||!n)return e._isEmpty?"":n;let t=e._styler;if(t===void 0)return n;let{openAll:r,closeAll:i}=t;if(n.indexOf("\x1B")!==-1)for(;t!==void 0;)n=dh(n,t.close,t.open),t=t.parent;let s=n.indexOf(`
`);return s!==-1&&(n=fh(n,i,r,s)),r+n+i},dt,Si=(e,...n)=>{let[t]=n;if(!we(t)||!we(t.raw))return n.join(" ");let r=n.slice(1),i=[t.raw[0]];for(let s=1;s<t.length;s++)i.push(String(r[s-1]).replace(/[{}\\]/g,"\\$&"),String(t.raw[s]));return dt===void 0&&(dt=Ci()),dt(e,i.join(""))};Object.defineProperties(Re.prototype,jn);var ve=Re();ve.supportsColor=ft;ve.stderr=Re({level:Dt?Dt.level:0});ve.stderr.supportsColor=Dt;vi.exports=ve});var $i=f(Et=>{var ph={FULL_WIDTH:0,FITTING:1,SMUSHING:2,CONTROLLED_SMUSHING:3},gh=class{constructor(){this.comment="",this.numChars=0,this.options={}}},gt=["1Row","3-D","3D Diagonal","3D-ASCII","3x5","4Max","5 Line Oblique","AMC 3 Line","AMC 3 Liv1","AMC AAA01","AMC Neko","AMC Razor","AMC Razor2","AMC Slash","AMC Slider","AMC Thin","AMC Tubes","AMC Untitled","ANSI Compact","ANSI Regular","ANSI Shadow","ASCII 12","ASCII 9","ASCII New Roman","Acrobatic","Alligator","Alligator2","Alpha","Alphabet","Arrows","Avatar","B1FF","Babyface Lame","Babyface Leet","Banner","Banner3-D","Banner3","Banner4","Barbwire","Basic","Bear","Bell","Benjamin","Big ASCII 12","Big ASCII 9","Big Chief","Big Money-ne","Big Money-nw","Big Money-se","Big Money-sw","Big Mono 12","Big Mono 9","Big","Bigfig","Binary","Block","Blocks","Bloody","BlurVision ASCII","Bolger","Braced","Bright","Broadway KB","Broadway","Bubble","Bulbhead","Caligraphy","Caligraphy2","Calvin S","Cards","Catwalk","Chiseled","Chunky","Circle","Classy","Coder Mini","Coinstak","Cola","Colossal","Computer","Contessa","Contrast","Cosmike","Cosmike2","Crawford","Crawford2","Crazy","Cricket","Cursive","Cyberlarge","Cybermedium","Cybersmall","Cygnet","DANC4","DOS Rebel","DWhistled","Dancing Font","Decimal","Def Leppard","Delta Corps Priest 1","DiamFont","Diamond","Diet Cola","Digital","Doh","Doom","Dot Matrix","Double Shorts","Double","Dr Pepper","Efti Chess","Efti Font","Efti Italic","Efti Piti","Efti Robot","Efti Wall","Efti Water","Electronic","Elite","Emboss 2","Emboss","Epic","Fender","Filter","Fire Font-k","Fire Font-s","Flipped","Flower Power","Font Font","Four Tops","Fraktur","Fun Face","Fun Faces","Future Smooth","Future Thin","Future","Fuzzy","Georgi16","Georgia11","Ghost","Ghoulish","Glenyn","Goofy","Gothic","Graceful","Gradient","Graffiti","Greek","Heart Left","Heart Right","Henry 3D","Hex","Hieroglyphs","Hollywood","Horizontal Left","Horizontal Right","ICL-1900","Impossible","Invita","Isometric1","Isometric2","Isometric3","Isometric4","Italic","Ivrit","JS Block Letters","JS Bracket Letters","JS Capital Curves","JS Cursive","JS Stick Letters","Jacky","Jazmine","Jerusalem","Katakana","Kban","Keyboard","Knob","Konto Slant","Konto","LCD","Larry 3D 2","Larry 3D","Lean","Letter","Letters","Lil Devil","Line Blocks","Linux","Lockergnome","Madrid","Marquee","Maxfour","Merlin1","Merlin2","Mike","Mini","Mirror","Mnemonic","Modular","Mono 12","Mono 9","Morse","Morse2","Moscow","Mshebrew210","Muzzle","NScript","NT Greek","NV Script","Nancyj-Fancy","Nancyj-Improved","Nancyj-Underlined","Nancyj","Nipples","O8","OS2","Octal","Ogre","Old Banner","Pagga","Patorjk's Cheese","Patorjk-HeX","Pawp","Peaks Slant","Peaks","Pebbles","Pepper","Poison","Puffy","Puzzle","Pyramid","Rammstein","Rebel","Rectangles","Red Phoenix","Relief","Relief2","Reverse","Roman","Rot13","Rotated","Rounded","Rowan Cap","Rozzo","RubiFont","Runic","Runyc","S Blood","SL Script","Santa Clara","Script","Serifcap","Shaded Blocky","Shadow","Shimrod","Short","Slant Relief","Slant","Slide","Small ASCII 12","Small ASCII 9","Small Block","Small Braille","Small Caps","Small Isometric1","Small Keyboard","Small Mono 12","Small Mono 9","Small Poison","Small Script","Small Shadow","Small Slant","Small Tengwar","Small","Soft","Speed","Spliff","Stacey","Stampate","Stampatello","Standard","Star Strips","Star Wars","Stellar","Stforek","Stick Letters","Stop","Straight","Stronger Than All","Sub-Zero","Swamp Land","Swan","Sweet","THIS","Tanja","Tengwar","Term","Terrace","Test1","The Edge","Thick","Thin","Thorned","Three Point","Ticks Slant","Ticks","Tiles","Tinker-Toy","Tmplr","Tombstone","Train","Trek","Tsalagi","Tubular","Twisted","Two Point","USA Flag","Univers","Upside Down Text","Varsity","Wavescape","Wavy","Weird","Wet Letter","Whimsy","WideTerm","Wow","miniwi"],Fi={"ANSI-Compact":"ANSI Compact"},Gn=e=>Fi[e]?Fi[e]:e;function Eh(e){return/[.*+?^${}()|[\]\\]/.test(e)?"\\"+e:e}var mh=(()=>{let{FULL_WIDTH:e=0,FITTING:n,SMUSHING:t,CONTROLLED_SMUSHING:r}=ph,i={},s={font:"Standard",fontPath:"./fonts",fetchFontIfMissing:!0};function o(c,d,l){let _=Eh(c.trim().slice(-1))||"@",D=d===l-1?new RegExp(_+_+"?\\s*$"):new RegExp(_+"\\s*$");return c.replace(D,"")}function u(c=-1,d=null){let l={},_,D=[[16384,"vLayout",t],[8192,"vLayout",n],[4096,"vRule5",!0],[2048,"vRule4",!0],[1024,"vRule3",!0],[512,"vRule2",!0],[256,"vRule1",!0],[128,"hLayout",t],[64,"hLayout",n],[32,"hRule6",!0],[16,"hRule5",!0],[8,"hRule4",!0],[4,"hRule3",!0],[2,"hRule2",!0],[1,"hRule1",!0]];_=d!==null?d:c;for(let[T,g,p]of D)_>=T?(_-=T,l[g]===void 0&&(l[g]=p)):g!=="vLayout"&&g!=="hLayout"&&(l[g]=!1);return typeof l.hLayout>"u"?c===0?l.hLayout=n:c===-1?l.hLayout=e:l.hRule1||l.hRule2||l.hRule3||l.hRule4||l.hRule5||l.hRule6?l.hLayout=r:l.hLayout=t:l.hLayout===t&&(l.hRule1||l.hRule2||l.hRule3||l.hRule4||l.hRule5||l.hRule6)&&(l.hLayout=r),typeof l.vLayout>"u"?l.vRule1||l.vRule2||l.vRule3||l.vRule4||l.vRule5?l.vLayout=r:l.vLayout=e:l.vLayout===t&&(l.vRule1||l.vRule2||l.vRule3||l.vRule4||l.vRule5)&&(l.vLayout=r),l}function a(c,d,l=""){return c===d&&c!==l?c:!1}function h(c,d){let l="|/\\[]{}()<>";if(c==="_"){if(l.indexOf(d)!==-1)return d}else if(d==="_"&&l.indexOf(c)!==-1)return c;return!1}function C(c,d){let l="| /\\ [] {} () <>",_=l.indexOf(c),D=l.indexOf(d);if(_!==-1&&D!==-1&&_!==D&&Math.abs(_-D)!==1){let T=Math.max(_,D),g=T+1;return l.substring(T,g)}return!1}function y(c,d){let l="[] {} ()",_=l.indexOf(c),D=l.indexOf(d);return _!==-1&&D!==-1&&Math.abs(_-D)<=1?"|":!1}function v(c,d){return{"/\\":"|","\\/":"Y","><":"X"}[c+d]||!1}function L(c,d,l=""){return c===l&&d===l?l:!1}function m(c,d){return c===d?c:!1}function b(c,d){return h(c,d)}function w(c,d){return C(c,d)}function R(c,d){return c==="-"&&d==="_"||c==="_"&&d==="-"?"=":!1}function S(c,d){return c==="|"&&d==="|"?"|":!1}function P(c,d,l){return d===" "||d===""||d===l&&c!==" "?c:d}function G(c,d,l){if(l.fittingRules&&l.fittingRules.vLayout===e)return"invalid";let _,D=Math.min(c.length,d.length),T,g,p=!1,E;if(D===0)return"invalid";for(_=0;_<D;_++)if(T=c.substring(_,_+1),g=d.substring(_,_+1),T!==" "&&g!==" "){if(l.fittingRules&&l.fittingRules.vLayout===n)return"invalid";if(l.fittingRules&&l.fittingRules.vLayout===t)return"end";if(S(T,g)){p=p||!1;continue}if(E=!1,E=l.fittingRules&&l.fittingRules.vRule1?m(T,g):E,E=!E&&l.fittingRules&&l.fittingRules.vRule2?b(T,g):E,E=!E&&l.fittingRules&&l.fittingRules.vRule3?w(T,g):E,E=!E&&l.fittingRules&&l.fittingRules.vRule4?R(T,g):E,p=!0,!E)return"invalid"}return p?"end":"valid"}function xn(c,d,l){let _=c.length,D=c.length,T,g,p,E=1,A,$,F;for(;E<=_;){for(T=c.slice(Math.max(0,D-E),D),g=d.slice(0,Math.min(_,E)),p=g.length,F="",A=0;A<p;A++)if($=G(T[A],g[A],l),$==="end")F=$;else if($==="invalid"){F=$;break}else F===""&&(F="valid");if(F==="invalid"){E--;break}if(F==="end")break;F==="valid"&&E++}return Math.min(_,E)}function st(c,d,l){let _,D=Math.min(c.length,d.length),T,g,p="",E,A=l.fittingRules||{};for(_=0;_<D;_++)T=c.substring(_,_+1),g=d.substring(_,_+1),T!==" "&&g!==" "?A.vLayout===n||A.vLayout===t?p+=P(T,g):(E=!1,E=A.vRule5?S(T,g):E,E=!E&&A.vRule1?m(T,g):E,E=!E&&A.vRule2?b(T,g):E,E=!E&&A.vRule3?w(T,g):E,E=!E&&A.vRule4?R(T,g):E,p+=E):p+=P(T,g);return p}function ot(c,d,l,_){let D=c.length,T=d.length,g=c.slice(0,Math.max(0,D-l)),p=c.slice(Math.max(0,D-l),D),E=d.slice(0,Math.min(l,T)),A,$,F,N=[],O;for($=p.length,A=0;A<$;A++)A>=T?F=p[A]:F=st(p[A],E[A],_),N.push(F);return O=d.slice(Math.min(l,T),T),[...g,...N,...O]}function Ce(c,d){let l=" ".repeat(d);return c.map(_=>_+l)}function Wa(c,d,l){let _=c[0].length,D=d[0].length,T;return _>D?d=Ce(d,_-D):D>_&&(c=Ce(c,D-_)),T=xn(c,d,l),ot(c,d,T,l)}function ka(c,d,l){let _=l.fittingRules||{};if(_.hLayout===e)return 0;let D,T=c.length,g=d.length,p=T,E=1,A=!1,$,F,N,O;if(T===0)return 0;n:for(;E<=p;){let on=T-E;for($=c.substring(on,on+E),F=d.substring(0,Math.min(E,g)),D=0;D<Math.min(E,g);D++)if(N=$.substring(D,D+1),O=F.substring(D,D+1),N!==" "&&O!==" "){if(_.hLayout===n){E=E-1;break n}else if(_.hLayout===t){(N===l.hardBlank||O===l.hardBlank)&&(E=E-1);break n}else if(A=!0,!(_.hRule1&&a(N,O,l.hardBlank)||_.hRule2&&h(N,O)||_.hRule3&&C(N,O)||_.hRule4&&y(N,O)||_.hRule5&&v(N,O)||_.hRule6&&L(N,O,l.hardBlank))){E=E-1;break n}}if(A)break;E++}return Math.min(p,E)}function ut(c,d,l,_){let D,T,g=[],p,E,A,$,F,N,O,on,Q=_.fittingRules||{};if(typeof _.height!="number")throw new Error("height is not defined.");for(D=0;D<_.height;D++){O=c[D],on=d[D],F=O.length,N=on.length,p=F-l,E=O.slice(0,Math.max(0,p)),A="";let re=Math.max(0,F-l),un=O.substring(re,re+l),Mn=on.substring(0,Math.min(l,N));for(T=0;T<l;T++){let en=T<F?un.substring(T,T+1):" ",K=T<N?Mn.substring(T,T+1):" ";if(en!==" "&&K!==" ")if(Q.hLayout===n||Q.hLayout===t)A+=P(en,K,_.hardBlank);else{let Va=Q.hRule1&&a(en,K,_.hardBlank)||Q.hRule2&&h(en,K)||Q.hRule3&&C(en,K)||Q.hRule4&&y(en,K)||Q.hRule5&&v(en,K)||Q.hRule6&&L(en,K,_.hardBlank)||P(en,K,_.hardBlank);A+=Va}else A+=P(en,K,_.hardBlank)}l>=N?$="":$=on.substring(l,l+Math.max(0,N-l)),g[D]=E+A+$}return g}function Wn(c){return new Array(c).fill("")}let te=function(c){return Math.max(...c.map(d=>d.length))};function Nn(c,d,l){return c.reduce(function(_,D){return ut(_,D.fig,D.overlap||0,l)},Wn(d))}function qa(c,d,l){for(let _=c.length-1;_>0;_--){let D=Nn(c.slice(0,_),d,l);if(te(D)<=l.width)return{outputFigText:D,chars:c.slice(_)}}return c.length>0?{outputFigText:Nn([c[0]],d,l),chars:c.slice(1)}:{outputFigText:Wn(d),chars:c}}function Ua(c,d,l){let _,D,T=0,g,p,E,A=l.height,$=[],F,N={chars:[],overlap:T},O=[],on,Q,re,un,Mn;if(typeof A!="number")throw new Error("height is not defined.");p=Wn(A);let en=l.fittingRules||{};for(l.printDirection===1&&(c=c.split("").reverse().join("")),E=c.length,_=0;_<E;_++)if(on=c.substring(_,_+1),Q=on.match(/\s/),D=d[on.charCodeAt(0)],un=null,D){if(en.hLayout!==e){for(T=1e4,g=0;g<A;g++)T=Math.min(T,ka(p[g],D[g],l));T=T===1e4?0:T}if(l.width>0&&(l.whitespaceBreak?(re=Nn(N.chars.concat([{fig:D,overlap:T}]),A,l),un=Nn(O.concat([{fig:re,overlap:N.overlap}]),A,l),F=te(un)):(un=ut(p,D,T,l),F=te(un)),F>=l.width&&_>0&&(l.whitespaceBreak?(p=Nn(O.slice(0,-1),A,l),O.length>1&&($.push(p),p=Wn(A)),O=[]):($.push(p),p=Wn(A)))),l.width>0&&l.whitespaceBreak&&((!Q||_===E-1)&&N.chars.push({fig:D,overlap:T}),Q||_===E-1)){for(Mn=null;un=Nn(N.chars,A,l),F=te(un),F>=l.width;)Mn=qa(N.chars,A,l),N={chars:Mn.chars},$.push(Mn.outputFigText);F>0&&(Mn?O.push({fig:un,overlap:1}):O.push({fig:un,overlap:N.overlap})),Q&&(O.push({fig:D,overlap:T}),p=Wn(A)),_===E-1&&(p=Nn(O,A,l)),N={chars:[],overlap:T};continue}p=ut(p,D,T,l)}return te(p)>0&&$.push(p),l.showHardBlanks||$.forEach(function(K){for(E=K.length,g=0;g<E;g++)K[g]=K[g].replace(new RegExp("\\"+l.hardBlank,"g")," ")}),c===""&&$.length===0&&$.push(new Array(A).fill("")),$}let ja=function(c,d){let l,_=d.fittingRules||{};if(c==="default")l={hLayout:_.hLayout,hRule1:_.hRule1,hRule2:_.hRule2,hRule3:_.hRule3,hRule4:_.hRule4,hRule5:_.hRule5,hRule6:_.hRule6};else if(c==="full")l={hLayout:e,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else if(c==="fitted")l={hLayout:n,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else if(c==="controlled smushing")l={hLayout:r,hRule1:!0,hRule2:!0,hRule3:!0,hRule4:!0,hRule5:!0,hRule6:!0};else if(c==="universal smushing")l={hLayout:t,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else return;return l},Ga=function(c,d){let l={},_=d.fittingRules||{};if(c==="default")l={vLayout:_.vLayout,vRule1:_.vRule1,vRule2:_.vRule2,vRule3:_.vRule3,vRule4:_.vRule4,vRule5:_.vRule5};else if(c==="full")l={vLayout:e,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else if(c==="fitted")l={vLayout:n,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else if(c==="controlled smushing")l={vLayout:r,vRule1:!0,vRule2:!0,vRule3:!0,vRule4:!0,vRule5:!0};else if(c==="universal smushing")l={vLayout:t,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else return;return l},Jr=function(c,d,l){l=l.replace(/\r\n/g,`
`).replace(/\r/g,`
`);let _=Gn(c),D=l.split(`
`),T=[],g,p,E;for(p=D.length,g=0;g<p;g++)T=T.concat(Ua(D[g],i[_],d));for(p=T.length,E=T[0],g=1;g<p;g++)E=Wa(E,T[g],d);return E?E.join(`
`):""};function Zr(c,d){let l;if(typeof structuredClone<"u"?l=structuredClone(c):l=JSON.parse(JSON.stringify(c)),l.showHardBlanks=d.showHardBlanks||!1,l.width=d.width||-1,l.whitespaceBreak=d.whitespaceBreak||!1,d.horizontalLayout){let _=ja(d.horizontalLayout,c);_&&Object.assign(l.fittingRules,_)}if(d.verticalLayout){let _=Ga(d.verticalLayout,c);_&&Object.assign(l.fittingRules,_)}return l.printDirection=d.printDirection!==null&&d.printDirection!==void 0?d.printDirection:c.printDirection,l}let k=async function(c,d,l){return k.text(c,d,l)};return k.text=async function(c,d,l){c=c+"";let _,D;typeof d=="function"?(D=d,_={font:s.font}):typeof d=="string"?(_={font:d},D=l):d?(_=d,D=l):(_={font:s.font},D=l);let T=_.font||s.font;try{let g=await k.loadFont(T),p=g?Jr(T,Zr(g,_),c):"";return D&&D(null,p),p}catch(g){let p=g instanceof Error?g:new Error(String(g));if(D)return D(p),"";throw p}},k.textSync=function(c,d){c=c+"",typeof d=="string"?d={font:d}:d=d||{};let l=d.font||s.font,_=Zr(k.loadFontSync(l),d);return Jr(l,_,c)},k.metadata=async function(c,d){c=c+"";try{let l=await k.loadFont(c);if(!l)throw new Error("Error loading font.");let _=Gn(c),D=i[_]||{},T=[l,D.comment||""];return d&&d(null,l,D.comment),T}catch(l){let _=l instanceof Error?l:new Error(String(l));if(d)return d(_),null;throw _}},k.defaults=function(c){return c&&typeof c=="object"&&Object.assign(s,c),typeof structuredClone<"u"?structuredClone(s):JSON.parse(JSON.stringify(s))},k.parseFont=function(c,d,l=!0){if(i[c]&&!l)return i[c].options;d=d.replace(/\r\n/g,`
`).replace(/\r/g,`
`);let _=new gh,D=d.split(`
`),T=D.shift();if(!T)throw new Error("Invalid font file: missing header");let g=T.split(" "),p={hardBlank:g[0].substring(5,6),height:parseInt(g[1],10),baseline:parseInt(g[2],10),maxLength:parseInt(g[3],10),oldLayout:parseInt(g[4],10),numCommentLines:parseInt(g[5],10),printDirection:g[6]?parseInt(g[6],10):0,fullLayout:g[7]?parseInt(g[7],10):null,codeTagCount:g[8]?parseInt(g[8],10):null};if((p.hardBlank||"").length!==1||[p.height,p.baseline,p.maxLength,p.oldLayout,p.numCommentLines].some(A=>A==null||isNaN(A)))throw new Error("FIGlet header contains invalid values.");if(p.height==null||p.numCommentLines==null)throw new Error("FIGlet header contains invalid values.");if(p.height<1||p.baseline<0||p.maxLength<0||p.numCommentLines<0)throw new Error("FIGlet header contains invalid values.");p.fittingRules=u(p.oldLayout,p.fullLayout),_.options=p;let E=[];for(let A=32;A<=126;A++)E.push(A);if(E.push(196,214,220,228,246,252,223),D.length<p.numCommentLines+p.height*E.length)throw new Error(`FIGlet file is missing data. Line length: ${D.length}. Comment lines: ${p.numCommentLines}. Height: ${p.height}. Num chars: ${E.length}.`);for(_.comment=D.splice(0,p.numCommentLines).join(`
`),_.numChars=0;D.length>0&&_.numChars<E.length;){let A=E[_.numChars];_[A]=D.splice(0,p.height);for(let $=0;$<p.height;$++)typeof _[A][$]>"u"?_[A][$]="":_[A][$]=o(_[A][$],$,p.height);_.numChars++}for(;D.length>0;){let A=D.shift();if(!A||A.trim()==="")break;let $=A.split(" ")[0],F;if(/^-?0[xX][0-9a-fA-F]+$/.test($))F=parseInt($,16);else if(/^-?0[0-7]+$/.test($))F=parseInt($,8);else if(/^-?[0-9]+$/.test($))F=parseInt($,10);else throw new Error(`Error parsing data. Invalid data: ${$}`);if(F===-1||F<-2147483648||F>2147483647)throw new Error(`Error parsing data. ${F===-1?"The char code -1 is not permitted.":`The char code cannot be ${F<-2147483648?"less than -2147483648":"greater than 2147483647"}.`}`);_[F]=D.splice(0,p.height);for(let N=0;N<p.height;N++)typeof _[F][N]>"u"?_[F][N]="":_[F][N]=o(_[F][N],N,p.height);_.numChars++}return i[c]=_,p},k.loadedFonts=()=>Object.keys(i),k.clearLoadedFonts=()=>{Object.keys(i).forEach(c=>{delete i[c]})},k.loadFont=async function(c,d){let l=Gn(c);if(i[l]){let _=i[l].options;return d&&d(null,_),Promise.resolve(_)}try{if(!s.fetchFontIfMissing)throw new Error(`Font is not loaded: ${l}`);let _=await fetch(`${s.fontPath}/${l}.flf`);if(!_.ok)throw new Error(`Network response was not ok: ${_.status}`);let D=await _.text(),T=k.parseFont(l,D);return d&&d(null,T),T}catch(_){let D=_ instanceof Error?_:new Error(String(_));if(d)return d(D),null;throw D}},k.loadFontSync=function(c){let d=Gn(c);if(i[d])return i[d].options;throw new Error("Synchronous font loading is not implemented for the browser, it will only work for fonts already loaded.")},k.preloadFonts=async function(c,d){try{for(let l of c){let _=Gn(l),D=await fetch(`${s.fontPath}/${_}.flf`);if(!D.ok)throw new Error(`Failed to preload fonts. Error fetching font: ${_}, status code: ${D.statusText}`);let T=await D.text();k.parseFont(_,T)}d&&d()}catch(l){let _=l instanceof Error?l:new Error(String(l));if(d){d(_);return}throw l}},k.fonts=function(c){return new Promise(function(d,l){d(gt),c&&c(null,gt)})},k.fontsSync=function(){return gt},k.figFonts=i,k})();Object.defineProperty(Et,"figlet",{enumerable:!0,get:function(){return mh}});Object.defineProperty(Et,"getFontName",{enumerable:!0,get:function(){return Gn}})});var Lt=f((CD,Mi)=>{var Lh=Object.create,xi=Object.defineProperty,Ah=Object.getOwnPropertyDescriptor,Ih=Object.getOwnPropertyNames,Ch=Object.getPrototypeOf,bh=Object.prototype.hasOwnProperty,yh=(e,n,t,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(var i=Ih(n),s=0,o=i.length,u;s<o;s++)u=i[s],!bh.call(e,u)&&u!==t&&xi(e,u,{get:(a=>n[a]).bind(null,u),enumerable:!(r=Ah(n,u))||r.enumerable});return e},Ni=(e,n,t)=>(t=e!=null?Lh(Ch(e)):{},yh(n||!e||!e.__esModule?xi(t,"default",{value:e,enumerable:!0}):t,e)),mt=$i(),Vn=require("fs");Vn=Ni(Vn,1);var Yn=require("path");Yn=Ni(Yn,1);var wh=require("url"),Rh={}.url?Yn.dirname((0,wh.fileURLToPath)({}.url)):__dirname,Sh=Yn.join(Rh,"/../fonts/"),j=mt.figlet;j.defaults({fontPath:Sh});j.loadFont=function(e,n){let t=mt.getFontName(e);return new Promise((r,i)=>{if(j.figFonts[t]){n&&n(null,j.figFonts[t].options),r(j.figFonts[t].options);return}Vn.readFile(Yn.join(j.defaults().fontPath,t+".flf"),{encoding:"utf-8"},(s,o)=>{if(s){n&&n(s),i(s);return}o=o+"";try{let u=j.parseFont(t,o);n&&n(null,u),r(u)}catch(u){let a=u instanceof Error?u:new Error(String(u));n&&n(a),i(a)}})})};j.loadFontSync=function(e){let n=mt.getFontName(e);if(j.figFonts[n])return j.figFonts[n].options;let t=Vn.readFileSync(Yn.join(j.defaults().fontPath,n+".flf"),{encoding:"utf-8"})+"";return j.parseFont(n,t)};j.fonts=function(e){return new Promise((n,t)=>{let r=[];Vn.readdir(j.defaults().fontPath,(i,s)=>{if(i){e&&e(i),t(i);return}s.forEach(o=>{/\.flf$/.test(o)&&r.push(o.replace(/\.flf$/,""))}),e&&e(null,r),n(r)})})};j.fontsSync=function(){let e=[];return Vn.readdirSync(j.defaults().fontPath).forEach(n=>{/\.flf$/.test(n)&&e.push(n.replace(/\.flf$/,""))}),e};Mi.exports=j});var Bi=f((bD,Oi)=>{Oi.exports={"ANSI Shadow":`flf2a$ 7 7 13 0 7 0 64 0
Font Author: ?

More Info:

https://web.archive.org/web/20120819044459/http://www.roysac.com/thedrawfonts-tdf.asp

FIGFont created with: http://patorjk.com/figfont-editor
$  $@
$  $@
$  $@
$  $@
$  $@
$  $@
$  $@@
\u2588\u2588\u2557@
\u2588\u2588\u2551@
\u2588\u2588\u2551@
\u255A\u2550\u255D@
\u2588\u2588\u2557@
\u255A\u2550\u255D@
   @@
@
@
@
@
@
@
@@
 \u2588\u2588\u2557 \u2588\u2588\u2557 @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2588\u2588\u2554\u2550\u2588\u2588\u2554\u255D@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2588\u2588\u2554\u2550\u2588\u2588\u2554\u255D@
 \u255A\u2550\u255D \u255A\u2550\u255D @
         @@
\u2584\u2584\u2588\u2588\u2588\u2584\u2584\xB7@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
\u255A\u2550\u2580\u2580\u2580\u2550\u2550\u255D@
        @@
\u2588\u2588\u2557 \u2588\u2588\u2557@
\u255A\u2550\u255D\u2588\u2588\u2554\u255D@
  \u2588\u2588\u2554\u255D @
 \u2588\u2588\u2554\u255D  @
\u2588\u2588\u2554\u255D\u2588\u2588\u2557@
\u255A\u2550\u255D \u255A\u2550\u255D@
       @@
   \u2588\u2588\u2557   @
   \u2588\u2588\u2551   @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2588\u2588\u2554\u2550\u255D@
\u2588\u2588\u2588\u2588\u2588\u2588\u2551  @
\u255A\u2550\u2550\u2550\u2550\u2550\u255D  @
         @@
@
@
@
@
@
@
@@
 \u2588\u2588\u2557@
\u2588\u2588\u2554\u255D@
\u2588\u2588\u2551 @
\u2588\u2588\u2551 @
\u255A\u2588\u2588\u2557@
 \u255A\u2550\u255D@
    @@
\u2588\u2588\u2557 @
\u255A\u2588\u2588\u2557@
 \u2588\u2588\u2551@
 \u2588\u2588\u2551@
\u2588\u2588\u2554\u255D@
\u255A\u2550\u255D @
    @@
      @
\u2584 \u2588\u2588\u2557\u2584@
 \u2588\u2588\u2588\u2588\u2557@
\u2580\u255A\u2588\u2588\u2554\u2580@
  \u255A\u2550\u255D @
      @
      @@
@
@
@
@
@
@
@@
   @
   @
   @
   @
\u2584\u2588\u2557@
\u255A\u2550\u255D@
   @@
      @
      @
\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u255D@
      @
      @
      @@
   @
   @
   @
   @
\u2588\u2588\u2557@
\u255A\u2550\u255D@
   @@
    \u2588\u2588\u2557@
   \u2588\u2588\u2554\u255D@
  \u2588\u2588\u2554\u255D @
 \u2588\u2588\u2554\u255D  @
\u2588\u2588\u2554\u255D   @
\u255A\u2550\u255D    @
       @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2551\u2588\u2588\u2554\u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2554\u255D\u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D @
         @@
 \u2588\u2588\u2557@
\u2588\u2588\u2588\u2551@
\u255A\u2588\u2588\u2551@
 \u2588\u2588\u2551@
 \u2588\u2588\u2551@
 \u255A\u2550\u255D@
    @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u255A\u2550\u2550\u2550\u2550\u2588\u2588\u2557@
 \u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u2550\u2550\u2550\u255D @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u255A\u2550\u2550\u2550\u2550\u2588\u2588\u2557@
 \u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u255A\u2550\u2550\u2550\u2550\u2550\u255D @
        @@
\u2588\u2588\u2557  \u2588\u2588\u2557@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
\u255A\u2550\u2550\u2550\u2550\u2588\u2588\u2551@
     \u2588\u2588\u2551@
     \u255A\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2550\u2588\u2588\u2557@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D @
         @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2588\u2588\u2551@
    \u2588\u2588\u2554\u255D@
   \u2588\u2588\u2554\u255D @
   \u2588\u2588\u2551  @
   \u255A\u2550\u255D  @
        @@
 \u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u255A\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u255A\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u255D @
        @@
 \u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
 \u255A\u2550\u2550\u2550\u2588\u2588\u2551@
 \u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u255D @
        @@
   @
\u2588\u2588\u2557@
\u255A\u2550\u255D@
\u2588\u2588\u2557@
\u255A\u2550\u255D@
   @
   @@
   @
\u2588\u2588\u2557@
\u255A\u2550\u255D@
\u2584\u2588\u2557@
\u2580\u2550\u255D@
   @
   @@
  \u2588\u2588\u2557@
 \u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u255D @
\u255A\u2588\u2588\u2557 @
 \u255A\u2588\u2588\u2557@
  \u255A\u2550\u255D@
     @@
@
@
@
@
@
@
@@
\u2588\u2588\u2557  @
\u255A\u2588\u2588\u2557 @
 \u255A\u2588\u2588\u2557@
 \u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u255D @
\u255A\u2550\u255D  @
     @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u255A\u2550\u2550\u2550\u2550\u2588\u2588\u2557@
  \u2584\u2588\u2588\u2588\u2554\u255D@
  \u2580\u2580\u2550\u2550\u255D @
  \u2588\u2588\u2557   @
  \u255A\u2550\u255D   @
        @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2551\u2588\u2588\u2557\u2588\u2588\u2551@
\u2588\u2588\u2551\u2588\u2588\u2551\u2588\u2588\u2551@
\u255A\u2588\u2551\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u255D\u255A\u2550\u2550\u2550\u255D @
         @@
 \u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u255A\u2550\u2550\u2550\u2550\u2550\u255D @
        @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2551     @
\u2588\u2588\u2551     @
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u255A\u2550\u2550\u2550\u2550\u2550\u255D @
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2588\u2588\u2588\u2557  @
\u2588\u2588\u2554\u2550\u2550\u255D  @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2588\u2588\u2588\u2557  @
\u2588\u2588\u2554\u2550\u2550\u255D  @
\u2588\u2588\u2551     @
\u255A\u2550\u255D     @
        @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D @
\u2588\u2588\u2551  \u2588\u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D @
         @@
\u2588\u2588\u2557  \u2588\u2588\u2557@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2557@
\u2588\u2588\u2551@
\u2588\u2588\u2551@
\u2588\u2588\u2551@
\u2588\u2588\u2551@
\u255A\u2550\u255D@
   @@
     \u2588\u2588\u2557@
     \u2588\u2588\u2551@
     \u2588\u2588\u2551@
\u2588\u2588   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u255D @
        @@
\u2588\u2588\u2557  \u2588\u2588\u2557@
\u2588\u2588\u2551 \u2588\u2588\u2554\u255D@
\u2588\u2588\u2588\u2588\u2588\u2554\u255D @
\u2588\u2588\u2554\u2550\u2588\u2588\u2557 @
\u2588\u2588\u2551  \u2588\u2588\u2557@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2557     @
\u2588\u2588\u2551     @
\u2588\u2588\u2551     @
\u2588\u2588\u2551     @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2557   \u2588\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2551@
\u2588\u2588\u2554\u2588\u2588\u2588\u2588\u2554\u2588\u2588\u2551@
\u2588\u2588\u2551\u255A\u2588\u2588\u2554\u255D\u2588\u2588\u2551@
\u2588\u2588\u2551 \u255A\u2550\u255D \u2588\u2588\u2551@
\u255A\u2550\u255D     \u255A\u2550\u255D@
           @@
\u2588\u2588\u2588\u2557   \u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2557  \u2588\u2588\u2551@
\u2588\u2588\u2554\u2588\u2588\u2557 \u2588\u2588\u2551@
\u2588\u2588\u2551\u255A\u2588\u2588\u2557\u2588\u2588\u2551@
\u2588\u2588\u2551 \u255A\u2588\u2588\u2588\u2588\u2551@
\u255A\u2550\u255D  \u255A\u2550\u2550\u2550\u255D@
          @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D @
         @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u2550\u2550\u2550\u255D @
\u2588\u2588\u2551     @
\u255A\u2550\u255D     @
        @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551\u2584\u2584 \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2580\u2580\u2550\u255D @
         @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2588\u2588\u2554\u2550\u2550\u255D@
   \u2588\u2588\u2551   @
   \u2588\u2588\u2551   @
   \u2588\u2588\u2551   @
   \u255A\u2550\u255D   @
         @@
\u2588\u2588\u2557   \u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D @
         @@
\u2588\u2588\u2557   \u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2557 \u2588\u2588\u2554\u255D@
 \u255A\u2588\u2588\u2588\u2588\u2554\u255D @
  \u255A\u2550\u2550\u2550\u255D  @
         @@
\u2588\u2588\u2557    \u2588\u2588\u2557@
\u2588\u2588\u2551    \u2588\u2588\u2551@
\u2588\u2588\u2551 \u2588\u2557 \u2588\u2588\u2551@
\u2588\u2588\u2551\u2588\u2588\u2588\u2557\u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2554\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u255D\u255A\u2550\u2550\u255D @
          @@
\u2588\u2588\u2557  \u2588\u2588\u2557@
\u255A\u2588\u2588\u2557\u2588\u2588\u2554\u255D@
 \u255A\u2588\u2588\u2588\u2554\u255D @
 \u2588\u2588\u2554\u2588\u2588\u2557 @
\u2588\u2588\u2554\u255D \u2588\u2588\u2557@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2557   \u2588\u2588\u2557@
\u255A\u2588\u2588\u2557 \u2588\u2588\u2554\u255D@
 \u255A\u2588\u2588\u2588\u2588\u2554\u255D @
  \u255A\u2588\u2588\u2554\u255D  @
   \u2588\u2588\u2551   @
   \u255A\u2550\u255D   @
         @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2588\u2588\u2588\u2554\u255D@
  \u2588\u2588\u2588\u2554\u255D @
 \u2588\u2588\u2588\u2554\u255D  @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u255D@
\u2588\u2588\u2551 @
\u2588\u2588\u2551 @
\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u255D@
    @@
@
@
@
@
@
@
@@
\u2588\u2588\u2588\u2557@
\u255A\u2588\u2588\u2551@
 \u2588\u2588\u2551@
 \u2588\u2588\u2551@
\u2588\u2588\u2588\u2551@
\u255A\u2550\u2550\u255D@
    @@
 \u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2588\u2588\u2557@
\u255A\u2550\u255D\u255A\u2550\u255D@
      @
      @
      @
      @@
        @
        @
        @
        @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
@
@
@
@
@
@
@@
 \u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u255A\u2550\u2550\u2550\u2550\u2550\u255D @
        @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2551     @
\u2588\u2588\u2551     @
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u255A\u2550\u2550\u2550\u2550\u2550\u255D @
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2588\u2588\u2588\u2557  @
\u2588\u2588\u2554\u2550\u2550\u255D  @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2588\u2588\u2588\u2557  @
\u2588\u2588\u2554\u2550\u2550\u255D  @
\u2588\u2588\u2551     @
\u255A\u2550\u255D     @
        @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D @
\u2588\u2588\u2551  \u2588\u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D @
         @@
\u2588\u2588\u2557  \u2588\u2588\u2557@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2557@
\u2588\u2588\u2551@
\u2588\u2588\u2551@
\u2588\u2588\u2551@
\u2588\u2588\u2551@
\u255A\u2550\u255D@
   @@
     \u2588\u2588\u2557@
     \u2588\u2588\u2551@
     \u2588\u2588\u2551@
\u2588\u2588   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u255D @
        @@
\u2588\u2588\u2557  \u2588\u2588\u2557@
\u2588\u2588\u2551 \u2588\u2588\u2554\u255D@
\u2588\u2588\u2588\u2588\u2588\u2554\u255D @
\u2588\u2588\u2554\u2550\u2588\u2588\u2557 @
\u2588\u2588\u2551  \u2588\u2588\u2557@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2557     @
\u2588\u2588\u2551     @
\u2588\u2588\u2551     @
\u2588\u2588\u2551     @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2557   \u2588\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2551@
\u2588\u2588\u2554\u2588\u2588\u2588\u2588\u2554\u2588\u2588\u2551@
\u2588\u2588\u2551\u255A\u2588\u2588\u2554\u255D\u2588\u2588\u2551@
\u2588\u2588\u2551 \u255A\u2550\u255D \u2588\u2588\u2551@
\u255A\u2550\u255D     \u255A\u2550\u255D@
           @@
\u2588\u2588\u2588\u2557   \u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2557  \u2588\u2588\u2551@
\u2588\u2588\u2554\u2588\u2588\u2557 \u2588\u2588\u2551@
\u2588\u2588\u2551\u255A\u2588\u2588\u2557\u2588\u2588\u2551@
\u2588\u2588\u2551 \u255A\u2588\u2588\u2588\u2588\u2551@
\u255A\u2550\u255D  \u255A\u2550\u2550\u2550\u255D@
          @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D @
         @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u2550\u2550\u2550\u255D @
\u2588\u2588\u2551     @
\u255A\u2550\u255D     @
        @@
 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551\u2584\u2584 \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2580\u2580\u2550\u255D @
         @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2557 @
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557@
\u2588\u2588\u2551  \u2588\u2588\u2551@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2588\u2588\u2551@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2588\u2588\u2554\u2550\u2550\u255D@
   \u2588\u2588\u2551   @
   \u2588\u2588\u2551   @
   \u2588\u2588\u2551   @
   \u255A\u2550\u255D   @
         @@
\u2588\u2588\u2557   \u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u2550\u2550\u2550\u255D @
         @@
\u2588\u2588\u2557   \u2588\u2588\u2557@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u2588\u2588\u2551   \u2588\u2588\u2551@
\u255A\u2588\u2588\u2557 \u2588\u2588\u2554\u255D@
 \u255A\u2588\u2588\u2588\u2588\u2554\u255D @
  \u255A\u2550\u2550\u2550\u255D  @
         @@
\u2588\u2588\u2557    \u2588\u2588\u2557@
\u2588\u2588\u2551    \u2588\u2588\u2551@
\u2588\u2588\u2551 \u2588\u2557 \u2588\u2588\u2551@
\u2588\u2588\u2551\u2588\u2588\u2588\u2557\u2588\u2588\u2551@
\u255A\u2588\u2588\u2588\u2554\u2588\u2588\u2588\u2554\u255D@
 \u255A\u2550\u2550\u255D\u255A\u2550\u2550\u255D @
          @@
\u2588\u2588\u2557  \u2588\u2588\u2557@
\u255A\u2588\u2588\u2557\u2588\u2588\u2554\u255D@
 \u255A\u2588\u2588\u2588\u2554\u255D @
 \u2588\u2588\u2554\u2588\u2588\u2557 @
\u2588\u2588\u2554\u255D \u2588\u2588\u2557@
\u255A\u2550\u255D  \u255A\u2550\u255D@
        @@
\u2588\u2588\u2557   \u2588\u2588\u2557@
\u255A\u2588\u2588\u2557 \u2588\u2588\u2554\u255D@
 \u255A\u2588\u2588\u2588\u2588\u2554\u255D @
  \u255A\u2588\u2588\u2554\u255D  @
   \u2588\u2588\u2551   @
   \u255A\u2550\u255D   @
         @@
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2588\u2588\u2588\u2554\u255D@
  \u2588\u2588\u2588\u2554\u255D @
 \u2588\u2588\u2588\u2554\u255D  @
\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557@
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D@
        @@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@@`,Standard:`flf2a$ 6 5 16 15 13 0 24463 229\r
Standard by Glenn Chappell & Ian Chai 3/93 -- based on Frank's .sig\r
Includes ISO Latin-1\r
figlet release 2.1 -- 12 Aug 1994\r
Modified for figlet 2.2 by John Cowan <cowan@ccil.org>\r
  to add Latin-{2,3,4,5} support (Unicode U+0100-017F).\r
Permission is hereby given to modify this font, as long as the\r
modifier's name is placed on a comment line.\r
\r
Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter\r
supported by FIGlet and FIGWin.  May also be slightly modified for better use\r
of new full-width/kern/smush alternatives, but default output is NOT changed.\r
\r
Font modified May 20, 2012 by patorjk to add the 0xCA0 character\r
 $@\r
 $@\r
 $@\r
 $@\r
 $@\r
 $@@\r
  _ @\r
 | |@\r
 | |@\r
 |_|@\r
 (_)@\r
    @@\r
  _ _ @\r
 ( | )@\r
  V V @\r
   $  @\r
   $  @\r
      @@\r
    _  _   @\r
  _| || |_ @\r
 |_  ..  _|@\r
 |_      _|@\r
   |_||_|  @\r
           @@\r
   _  @\r
  | | @\r
 / __)@\r
 \\__ \\@\r
 (   /@\r
  |_| @@\r
  _  __@\r
 (_)/ /@\r
   / / @\r
  / /_ @\r
 /_/(_)@\r
       @@\r
   ___   @\r
  ( _ )  @\r
  / _ \\/\\@\r
 | (_>  <@\r
  \\___/\\/@\r
         @@\r
  _ @\r
 ( )@\r
 |/ @\r
  $ @\r
  $ @\r
    @@\r
   __@\r
  / /@\r
 | | @\r
 | | @\r
 | | @\r
  \\_\\@@\r
 __  @\r
 \\ \\ @\r
  | |@\r
  | |@\r
  | |@\r
 /_/ @@\r
       @\r
 __/\\__@\r
 \\    /@\r
 /_  _\\@\r
   \\/  @\r
       @@\r
        @\r
    _   @\r
  _| |_ @\r
 |_   _|@\r
   |_|  @\r
        @@\r
    @\r
    @\r
    @\r
  _ @\r
 ( )@\r
 |/ @@\r
        @\r
        @\r
  _____ @\r
 |_____|@\r
    $   @\r
        @@\r
    @\r
    @\r
    @\r
  _ @\r
 (_)@\r
    @@\r
     __@\r
    / /@\r
   / / @\r
  / /  @\r
 /_/   @\r
       @@\r
   ___  @\r
  / _ \\ @\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
  _ @\r
 / |@\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
  ____  @\r
 |___ \\ @\r
   __) |@\r
  / __/ @\r
 |_____|@\r
        @@\r
  _____ @\r
 |___ / @\r
   |_ \\ @\r
  ___) |@\r
 |____/ @\r
        @@\r
  _  _   @\r
 | || |  @\r
 | || |_ @\r
 |__   _|@\r
    |_|  @\r
         @@\r
  ____  @\r
 | ___| @\r
 |___ \\ @\r
  ___) |@\r
 |____/ @\r
        @@\r
   __   @\r
  / /_  @\r
 | '_ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
  _____ @\r
 |___  |@\r
    / / @\r
   / /  @\r
  /_/   @\r
        @@\r
   ___  @\r
  ( _ ) @\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
   ___  @\r
  / _ \\ @\r
 | (_) |@\r
  \\__, |@\r
    /_/ @\r
        @@\r
    @\r
  _ @\r
 (_)@\r
  _ @\r
 (_)@\r
    @@\r
    @\r
  _ @\r
 (_)@\r
  _ @\r
 ( )@\r
 |/ @@\r
   __@\r
  / /@\r
 / / @\r
 \\ \\ @\r
  \\_\\@\r
     @@\r
        @\r
  _____ @\r
 |_____|@\r
 |_____|@\r
    $   @\r
        @@\r
 __  @\r
 \\ \\ @\r
  \\ \\@\r
  / /@\r
 /_/ @\r
     @@\r
  ___ @\r
 |__ \\@\r
   / /@\r
  |_| @\r
  (_) @\r
      @@\r
    ____  @\r
   / __ \\ @\r
  / / _\` |@\r
 | | (_| |@\r
  \\ \\__,_|@\r
   \\____/ @@\r
     _    @\r
    / \\   @\r
   / _ \\  @\r
  / ___ \\ @\r
 /_/   \\_\\@\r
          @@\r
  ____  @\r
 | __ ) @\r
 |  _ \\ @\r
 | |_) |@\r
 |____/ @\r
        @@\r
   ____ @\r
  / ___|@\r
 | |    @\r
 | |___ @\r
  \\____|@\r
        @@\r
  ____  @\r
 |  _ \\ @\r
 | | | |@\r
 | |_| |@\r
 |____/ @\r
        @@\r
  _____ @\r
 | ____|@\r
 |  _|  @\r
 | |___ @\r
 |_____|@\r
        @@\r
  _____ @\r
 |  ___|@\r
 | |_   @\r
 |  _|  @\r
 |_|    @\r
        @@\r
   ____ @\r
  / ___|@\r
 | |  _ @\r
 | |_| |@\r
  \\____|@\r
        @@\r
  _   _ @\r
 | | | |@\r
 | |_| |@\r
 |  _  |@\r
 |_| |_|@\r
        @@\r
  ___ @\r
 |_ _|@\r
  | | @\r
  | | @\r
 |___|@\r
      @@\r
      _ @\r
     | |@\r
  _  | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
  _  __@\r
 | |/ /@\r
 | ' / @\r
 | . \\ @\r
 |_|\\_\\@\r
       @@\r
  _     @\r
 | |    @\r
 | |    @\r
 | |___ @\r
 |_____|@\r
        @@\r
  __  __ @\r
 |  \\/  |@\r
 | |\\/| |@\r
 | |  | |@\r
 |_|  |_|@\r
         @@\r
  _   _ @\r
 | \\ | |@\r
 |  \\| |@\r
 | |\\  |@\r
 |_| \\_|@\r
        @@\r
   ___  @\r
  / _ \\ @\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
  ____  @\r
 |  _ \\ @\r
 | |_) |@\r
 |  __/ @\r
 |_|    @\r
        @@\r
   ___  @\r
  / _ \\ @\r
 | | | |@\r
 | |_| |@\r
  \\__\\_\\@\r
        @@\r
  ____  @\r
 |  _ \\ @\r
 | |_) |@\r
 |  _ < @\r
 |_| \\_\\@\r
        @@\r
  ____  @\r
 / ___| @\r
 \\___ \\ @\r
  ___) |@\r
 |____/ @\r
        @@\r
  _____ @\r
 |_   _|@\r
   | |  @\r
   | |  @\r
   |_|  @\r
        @@\r
  _   _ @\r
 | | | |@\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
 __     __@\r
 \\ \\   / /@\r
  \\ \\ / / @\r
   \\ V /  @\r
    \\_/   @\r
          @@\r
 __        __@\r
 \\ \\      / /@\r
  \\ \\ /\\ / / @\r
   \\ V  V /  @\r
    \\_/\\_/   @\r
             @@\r
 __  __@\r
 \\ \\/ /@\r
  \\  / @\r
  /  \\ @\r
 /_/\\_\\@\r
       @@\r
 __   __@\r
 \\ \\ / /@\r
  \\ V / @\r
   | |  @\r
   |_|  @\r
        @@\r
  _____@\r
 |__  /@\r
   / / @\r
  / /_ @\r
 /____|@\r
       @@\r
  __ @\r
 | _|@\r
 | | @\r
 | | @\r
 | | @\r
 |__|@@\r
 __    @\r
 \\ \\   @\r
  \\ \\  @\r
   \\ \\ @\r
    \\_\\@\r
       @@\r
  __ @\r
 |_ |@\r
  | |@\r
  | |@\r
  | |@\r
 |__|@@\r
  /\\ @\r
 |/\\|@\r
   $ @\r
   $ @\r
   $ @\r
     @@\r
        @\r
        @\r
        @\r
        @\r
  _____ @\r
 |_____|@@\r
  _ @\r
 ( )@\r
  \\|@\r
  $ @\r
  $ @\r
    @@\r
        @\r
   __ _ @\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
  _     @\r
 | |__  @\r
 | '_ \\ @\r
 | |_) |@\r
 |_.__/ @\r
        @@\r
       @\r
   ___ @\r
  / __|@\r
 | (__ @\r
  \\___|@\r
       @@\r
      _ @\r
   __| |@\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
       @\r
   ___ @\r
  / _ \\@\r
 |  __/@\r
  \\___|@\r
       @@\r
   __ @\r
  / _|@\r
 | |_ @\r
 |  _|@\r
 |_|  @\r
      @@\r
        @\r
   __ _ @\r
  / _\` |@\r
 | (_| |@\r
  \\__, |@\r
  |___/ @@\r
  _     @\r
 | |__  @\r
 | '_ \\ @\r
 | | | |@\r
 |_| |_|@\r
        @@\r
  _ @\r
 (_)@\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
    _ @\r
   (_)@\r
   | |@\r
   | |@\r
  _/ |@\r
 |__/ @@\r
  _    @\r
 | | __@\r
 | |/ /@\r
 |   < @\r
 |_|\\_\\@\r
       @@\r
  _ @\r
 | |@\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
            @\r
  _ __ ___  @\r
 | '_ \` _ \\ @\r
 | | | | | |@\r
 |_| |_| |_|@\r
            @@\r
        @\r
  _ __  @\r
 | '_ \\ @\r
 | | | |@\r
 |_| |_|@\r
        @@\r
        @\r
   ___  @\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
        @\r
  _ __  @\r
 | '_ \\ @\r
 | |_) |@\r
 | .__/ @\r
 |_|    @@\r
        @\r
   __ _ @\r
  / _\` |@\r
 | (_| |@\r
  \\__, |@\r
     |_|@@\r
       @\r
  _ __ @\r
 | '__|@\r
 | |   @\r
 |_|   @\r
       @@\r
      @\r
  ___ @\r
 / __|@\r
 \\__ \\@\r
 |___/@\r
      @@\r
  _   @\r
 | |_ @\r
 | __|@\r
 | |_ @\r
  \\__|@\r
      @@\r
        @\r
  _   _ @\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
        @\r
 __   __@\r
 \\ \\ / /@\r
  \\ V / @\r
   \\_/  @\r
        @@\r
           @\r
 __      __@\r
 \\ \\ /\\ / /@\r
  \\ V  V / @\r
   \\_/\\_/  @\r
           @@\r
       @\r
 __  __@\r
 \\ \\/ /@\r
  >  < @\r
 /_/\\_\\@\r
       @@\r
        @\r
  _   _ @\r
 | | | |@\r
 | |_| |@\r
  \\__, |@\r
  |___/ @@\r
      @\r
  ____@\r
 |_  /@\r
  / / @\r
 /___|@\r
      @@\r
    __@\r
   / /@\r
  | | @\r
 < <  @\r
  | | @\r
   \\_\\@@\r
  _ @\r
 | |@\r
 | |@\r
 | |@\r
 | |@\r
 |_|@@\r
 __   @\r
 \\ \\  @\r
  | | @\r
   > >@\r
  | | @\r
 /_/  @@\r
  /\\/|@\r
 |/\\/ @\r
   $  @\r
   $  @\r
   $  @\r
      @@\r
  _   _ @\r
 (_)_(_)@\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
        @@\r
  _   _ @\r
 (_)_(_)@\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
  _   _ @\r
 (_) (_)@\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
  _   _ @\r
 (_)_(_)@\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
  _   _ @\r
 (_)_(_)@\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
  _   _ @\r
 (_) (_)@\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
   ___ @\r
  / _ \\@\r
 | |/ /@\r
 | |\\ \\@\r
 | ||_/@\r
 |_|   @@\r
160  NO-BREAK SPACE\r
 $@\r
 $@\r
 $@\r
 $@\r
 $@\r
 $@@\r
161  INVERTED EXCLAMATION MARK\r
  _ @\r
 (_)@\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
162  CENT SIGN\r
    _  @\r
   | | @\r
  / __)@\r
 | (__ @\r
  \\   )@\r
   |_| @@\r
163  POUND SIGN\r
    ___  @\r
   / ,_\\ @\r
 _| |_   @\r
  | |___ @\r
 (_,____|@\r
         @@\r
164  CURRENCY SIGN\r
 /\\___/\\@\r
 \\  _  /@\r
 | (_) |@\r
 / ___ \\@\r
 \\/   \\/@\r
        @@\r
165  YEN SIGN\r
  __ __ @\r
  \\ V / @\r
 |__ __|@\r
 |__ __|@\r
   |_|  @\r
        @@\r
166  BROKEN BAR\r
  _ @\r
 | |@\r
 |_|@\r
  _ @\r
 | |@\r
 |_|@@\r
167  SECTION SIGN\r
    __ @\r
  _/ _)@\r
 / \\ \\ @\r
 \\ \\\\ \\@\r
  \\ \\_/@\r
 (__/  @@\r
168  DIAERESIS\r
  _   _ @\r
 (_) (_)@\r
  $   $ @\r
  $   $ @\r
  $   $ @\r
        @@\r
169  COPYRIGHT SIGN\r
    _____   @\r
   / ___ \\  @\r
  / / __| \\ @\r
 | | (__   |@\r
  \\ \\___| / @\r
   \\_____/  @@\r
170  FEMININE ORDINAL INDICATOR\r
  __ _ @\r
 / _\` |@\r
 \\__,_|@\r
 |____|@\r
    $  @\r
       @@\r
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK\r
   ____@\r
  / / /@\r
 / / / @\r
 \\ \\ \\ @\r
  \\_\\_\\@\r
       @@\r
172  NOT SIGN\r
        @\r
  _____ @\r
 |___  |@\r
     |_|@\r
    $   @\r
        @@\r
173  SOFT HYPHEN\r
       @\r
       @\r
  ____ @\r
 |____|@\r
    $  @\r
       @@\r
174  REGISTERED SIGN\r
    _____   @\r
   / ___ \\  @\r
  / | _ \\ \\ @\r
 |  |   /  |@\r
  \\ |_|_\\ / @\r
   \\_____/  @@\r
175  MACRON\r
  _____ @\r
 |_____|@\r
    $   @\r
    $   @\r
    $   @\r
        @@\r
176  DEGREE SIGN\r
   __  @\r
  /  \\ @\r
 | () |@\r
  \\__/ @\r
    $  @\r
       @@\r
177  PLUS-MINUS SIGN\r
    _   @\r
  _| |_ @\r
 |_   _|@\r
  _|_|_ @\r
 |_____|@\r
        @@\r
178  SUPERSCRIPT TWO\r
  ___ @\r
 |_  )@\r
  / / @\r
 /___|@\r
   $  @\r
      @@\r
179  SUPERSCRIPT THREE\r
  ____@\r
 |__ /@\r
  |_ \\@\r
 |___/@\r
   $  @\r
      @@\r
180  ACUTE ACCENT\r
  __@\r
 /_/@\r
  $ @\r
  $ @\r
  $ @\r
    @@\r
181  MICRO SIGN\r
        @\r
  _   _ @\r
 | | | |@\r
 | |_| |@\r
 | ._,_|@\r
 |_|    @@\r
182  PILCROW SIGN\r
   _____ @\r
  /     |@\r
 | (| | |@\r
  \\__ | |@\r
    |_|_|@\r
         @@\r
183  MIDDLE DOT\r
    @\r
  _ @\r
 (_)@\r
  $ @\r
  $ @\r
    @@\r
184  CEDILLA\r
    @\r
    @\r
    @\r
    @\r
  _ @\r
 )_)@@\r
185  SUPERSCRIPT ONE\r
  _ @\r
 / |@\r
 | |@\r
 |_|@\r
  $ @\r
    @@\r
186  MASCULINE ORDINAL INDICATOR\r
  ___ @\r
 / _ \\@\r
 \\___/@\r
 |___|@\r
   $  @\r
      @@\r
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK\r
 ____  @\r
 \\ \\ \\ @\r
  \\ \\ \\@\r
  / / /@\r
 /_/_/ @\r
       @@\r
188  VULGAR FRACTION ONE QUARTER\r
  _   __    @\r
 / | / / _  @\r
 | |/ / | | @\r
 |_/ /|_  _|@\r
  /_/   |_| @\r
            @@\r
189  VULGAR FRACTION ONE HALF\r
  _   __   @\r
 / | / /__ @\r
 | |/ /_  )@\r
 |_/ / / / @\r
  /_/ /___|@\r
           @@\r
190  VULGAR FRACTION THREE QUARTERS\r
  ____  __    @\r
 |__ / / / _  @\r
  |_ \\/ / | | @\r
 |___/ /|_  _|@\r
    /_/   |_| @\r
              @@\r
191  INVERTED QUESTION MARK\r
   _  @\r
  (_) @\r
  | | @\r
 / /_ @\r
 \\___|@\r
      @@\r
192  LATIN CAPITAL LETTER A WITH GRAVE\r
   __   @\r
   \\_\\  @\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
        @@\r
193  LATIN CAPITAL LETTER A WITH ACUTE\r
    __  @\r
   /_/  @\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
        @@\r
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX\r
   //\\  @\r
  |/_\\| @\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
        @@\r
195  LATIN CAPITAL LETTER A WITH TILDE\r
   /\\/| @\r
  |/\\/  @\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
        @@\r
196  LATIN CAPITAL LETTER A WITH DIAERESIS\r
  _   _ @\r
 (_)_(_)@\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
        @@\r
197  LATIN CAPITAL LETTER A WITH RING ABOVE\r
    _   @\r
   (o)  @\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
        @@\r
198  LATIN CAPITAL LETTER AE\r
     ______ @\r
    /  ____|@\r
   / _  _|  @\r
  / __ |___ @\r
 /_/ |_____|@\r
            @@\r
199  LATIN CAPITAL LETTER C WITH CEDILLA\r
   ____ @\r
  / ___|@\r
 | |    @\r
 | |___ @\r
  \\____|@\r
    )_) @@\r
200  LATIN CAPITAL LETTER E WITH GRAVE\r
   __   @\r
  _\\_\\_ @\r
 | ____|@\r
 |  _|_ @\r
 |_____|@\r
        @@\r
201  LATIN CAPITAL LETTER E WITH ACUTE\r
    __  @\r
  _/_/_ @\r
 | ____|@\r
 |  _|_ @\r
 |_____|@\r
        @@\r
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX\r
   //\\  @\r
  |/_\\| @\r
 | ____|@\r
 |  _|_ @\r
 |_____|@\r
        @@\r
203  LATIN CAPITAL LETTER E WITH DIAERESIS\r
  _   _ @\r
 (_)_(_)@\r
 | ____|@\r
 |  _|_ @\r
 |_____|@\r
        @@\r
204  LATIN CAPITAL LETTER I WITH GRAVE\r
  __  @\r
  \\_\\ @\r
 |_ _|@\r
  | | @\r
 |___|@\r
      @@\r
205  LATIN CAPITAL LETTER I WITH ACUTE\r
   __ @\r
  /_/ @\r
 |_ _|@\r
  | | @\r
 |___|@\r
      @@\r
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX\r
  //\\ @\r
 |/_\\|@\r
 |_ _|@\r
  | | @\r
 |___|@\r
      @@\r
207  LATIN CAPITAL LETTER I WITH DIAERESIS\r
  _   _ @\r
 (_)_(_)@\r
  |_ _| @\r
   | |  @\r
  |___| @\r
        @@\r
208  LATIN CAPITAL LETTER ETH\r
    ____  @\r
   |  _ \\ @\r
  _| |_| |@\r
 |__ __| |@\r
   |____/ @\r
          @@\r
209  LATIN CAPITAL LETTER N WITH TILDE\r
   /\\/|@\r
  |/\\/ @\r
 | \\| |@\r
 | .\` |@\r
 |_|\\_|@\r
       @@\r
210  LATIN CAPITAL LETTER O WITH GRAVE\r
   __   @\r
   \\_\\  @\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
211  LATIN CAPITAL LETTER O WITH ACUTE\r
    __  @\r
   /_/  @\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX\r
   //\\  @\r
  |/_\\| @\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
213  LATIN CAPITAL LETTER O WITH TILDE\r
   /\\/| @\r
  |/\\/  @\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
214  LATIN CAPITAL LETTER O WITH DIAERESIS\r
  _   _ @\r
 (_)_(_)@\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
215  MULTIPLICATION SIGN\r
     @\r
     @\r
 /\\/\\@\r
 >  <@\r
 \\/\\/@\r
     @@\r
216  LATIN CAPITAL LETTER O WITH STROKE\r
   ____ @\r
  / _// @\r
 | |// |@\r
 | //| |@\r
  //__/ @\r
        @@\r
217  LATIN CAPITAL LETTER U WITH GRAVE\r
   __   @\r
  _\\_\\_ @\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
218  LATIN CAPITAL LETTER U WITH ACUTE\r
    __  @\r
  _/_/_ @\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX\r
   //\\  @\r
  |/ \\| @\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
220  LATIN CAPITAL LETTER U WITH DIAERESIS\r
  _   _ @\r
 (_) (_)@\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
221  LATIN CAPITAL LETTER Y WITH ACUTE\r
    __  @\r
 __/_/__@\r
 \\ \\ / /@\r
  \\ V / @\r
   |_|  @\r
        @@\r
222  LATIN CAPITAL LETTER THORN\r
  _     @\r
 | |___ @\r
 |  __ \\@\r
 |  ___/@\r
 |_|    @\r
        @@\r
223  LATIN SMALL LETTER SHARP S\r
   ___ @\r
  / _ \\@\r
 | |/ /@\r
 | |\\ \\@\r
 | ||_/@\r
 |_|   @@\r
224  LATIN SMALL LETTER A WITH GRAVE\r
   __   @\r
   \\_\\_ @\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
225  LATIN SMALL LETTER A WITH ACUTE\r
    __  @\r
   /_/_ @\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
226  LATIN SMALL LETTER A WITH CIRCUMFLEX\r
   //\\  @\r
  |/_\\| @\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
227  LATIN SMALL LETTER A WITH TILDE\r
   /\\/| @\r
  |/\\/_ @\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
228  LATIN SMALL LETTER A WITH DIAERESIS\r
  _   _ @\r
 (_)_(_)@\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
229  LATIN SMALL LETTER A WITH RING ABOVE\r
    __  @\r
   (()) @\r
  / _ '|@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
230  LATIN SMALL LETTER AE\r
           @\r
   __ ____ @\r
  / _\`  _ \\@\r
 | (_|  __/@\r
  \\__,____|@\r
           @@\r
231  LATIN SMALL LETTER C WITH CEDILLA\r
       @\r
   ___ @\r
  / __|@\r
 | (__ @\r
  \\___|@\r
   )_) @@\r
232  LATIN SMALL LETTER E WITH GRAVE\r
   __  @\r
   \\_\\ @\r
  / _ \\@\r
 |  __/@\r
  \\___|@\r
       @@\r
233  LATIN SMALL LETTER E WITH ACUTE\r
    __ @\r
   /_/ @\r
  / _ \\@\r
 |  __/@\r
  \\___|@\r
       @@\r
234  LATIN SMALL LETTER E WITH CIRCUMFLEX\r
   //\\ @\r
  |/_\\|@\r
  / _ \\@\r
 |  __/@\r
  \\___|@\r
       @@\r
235  LATIN SMALL LETTER E WITH DIAERESIS\r
  _   _ @\r
 (_)_(_)@\r
  / _ \\ @\r
 |  __/ @\r
  \\___| @\r
        @@\r
236  LATIN SMALL LETTER I WITH GRAVE\r
 __ @\r
 \\_\\@\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
237  LATIN SMALL LETTER I WITH ACUTE\r
  __@\r
 /_/@\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
238  LATIN SMALL LETTER I WITH CIRCUMFLEX\r
  //\\ @\r
 |/_\\|@\r
  | | @\r
  | | @\r
  |_| @\r
      @@\r
239  LATIN SMALL LETTER I WITH DIAERESIS\r
  _   _ @\r
 (_)_(_)@\r
   | |  @\r
   | |  @\r
   |_|  @\r
        @@\r
240  LATIN SMALL LETTER ETH\r
   /\\/\\ @\r
   >  < @\r
  _\\/\\ |@\r
 / __\` |@\r
 \\____/ @\r
        @@\r
241  LATIN SMALL LETTER N WITH TILDE\r
   /\\/| @\r
  |/\\/  @\r
 | '_ \\ @\r
 | | | |@\r
 |_| |_|@\r
        @@\r
242  LATIN SMALL LETTER O WITH GRAVE\r
   __   @\r
   \\_\\  @\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
243  LATIN SMALL LETTER O WITH ACUTE\r
    __  @\r
   /_/  @\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
244  LATIN SMALL LETTER O WITH CIRCUMFLEX\r
   //\\  @\r
  |/_\\| @\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
245  LATIN SMALL LETTER O WITH TILDE\r
   /\\/| @\r
  |/\\/  @\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
246  LATIN SMALL LETTER O WITH DIAERESIS\r
  _   _ @\r
 (_)_(_)@\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
247  DIVISION SIGN\r
        @\r
    _   @\r
  _(_)_ @\r
 |_____|@\r
   (_)  @\r
        @@\r
248  LATIN SMALL LETTER O WITH STROKE\r
         @\r
   ____  @\r
  / _//\\ @\r
 | (//) |@\r
  \\//__/ @\r
         @@\r
249  LATIN SMALL LETTER U WITH GRAVE\r
   __   @\r
  _\\_\\_ @\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
250  LATIN SMALL LETTER U WITH ACUTE\r
    __  @\r
  _/_/_ @\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
251  LATIN SMALL LETTER U WITH CIRCUMFLEX\r
   //\\  @\r
  |/ \\| @\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
252  LATIN SMALL LETTER U WITH DIAERESIS\r
  _   _ @\r
 (_) (_)@\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
253  LATIN SMALL LETTER Y WITH ACUTE\r
    __  @\r
  _/_/_ @\r
 | | | |@\r
 | |_| |@\r
  \\__, |@\r
  |___/ @@\r
254  LATIN SMALL LETTER THORN\r
  _     @\r
 | |__  @\r
 | '_ \\ @\r
 | |_) |@\r
 | .__/ @\r
 |_|    @@\r
255  LATIN SMALL LETTER Y WITH DIAERESIS\r
  _   _ @\r
 (_) (_)@\r
 | | | |@\r
 | |_| |@\r
  \\__, |@\r
  |___/ @@\r
0x0100  LATIN CAPITAL LETTER A WITH MACRON\r
   ____ @\r
  /___/ @\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
        @@\r
0x0101  LATIN SMALL LETTER A WITH MACRON\r
    ___ @\r
   /_ _/@\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
0x0102  LATIN CAPITAL LETTER A WITH BREVE\r
  _   _ @\r
  \\\\_// @\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
        @@\r
0x0103  LATIN SMALL LETTER A WITH BREVE\r
   \\_/  @\r
   ___  @\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
0x0104  LATIN CAPITAL LETTER A WITH OGONEK\r
        @\r
    _   @\r
   /_\\  @\r
  / _ \\ @\r
 /_/ \\_\\@\r
     (_(@@\r
0x0105  LATIN SMALL LETTER A WITH OGONEK\r
        @\r
   __ _ @\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
     (_(@@\r
0x0106  LATIN CAPITAL LETTER C WITH ACUTE\r
     __ @\r
   _/_/ @\r
  / ___|@\r
 | |___ @\r
  \\____|@\r
        @@\r
0x0107  LATIN SMALL LETTER C WITH ACUTE\r
    __ @\r
   /__/@\r
  / __|@\r
 | (__ @\r
  \\___|@\r
       @@\r
0x0108  LATIN CAPITAL LETTER C WITH CIRCUMFLEX\r
     /\\ @\r
   _//\\\\@\r
  / ___|@\r
 | |___ @\r
  \\____|@\r
        @@\r
0x0109  LATIN SMALL LETTER C WITH CIRCUMFLEX\r
    /\\ @\r
   /_\\ @\r
  / __|@\r
 | (__ @\r
  \\___|@\r
       @@\r
0x010A  LATIN CAPITAL LETTER C WITH DOT ABOVE\r
    []  @\r
   ____ @\r
  / ___|@\r
 | |___ @\r
  \\____|@\r
        @@\r
0x010B  LATIN SMALL LETTER C WITH DOT ABOVE\r
   []  @\r
   ___ @\r
  / __|@\r
 | (__ @\r
  \\___|@\r
       @@\r
0x010C  LATIN CAPITAL LETTER C WITH CARON\r
   \\\\// @\r
   _\\/_ @\r
  / ___|@\r
 | |___ @\r
  \\____|@\r
        @@\r
0x010D  LATIN SMALL LETTER C WITH CARON\r
   \\\\//@\r
   _\\/ @\r
  / __|@\r
 | (__ @\r
  \\___|@\r
       @@\r
0x010E  LATIN CAPITAL LETTER D WITH CARON\r
   \\\\// @\r
  __\\/  @\r
 |  _ \\ @\r
 | |_| |@\r
 |____/ @\r
        @@\r
0x010F  LATIN SMALL LETTER D WITH CARON\r
  \\/  _ @\r
   __| |@\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
0x0110  LATIN CAPITAL LETTER D WITH STROKE\r
   ____   @\r
  |_ __ \\ @\r
 /| |/ | |@\r
 /|_|/_| |@\r
  |_____/ @\r
          @@\r
0x0111  LATIN SMALL LETTER D WITH STROKE\r
    ---|@\r
   __| |@\r
  / _\` |@\r
 | (_| |@\r
  \\__,_|@\r
        @@\r
0x0112  LATIN CAPITAL LETTER E WITH MACRON\r
   ____ @\r
  /___/ @\r
 | ____|@\r
 |  _|_ @\r
 |_____|@\r
        @@\r
0x0113  LATIN SMALL LETTER E WITH MACRON\r
    ____@\r
   /_ _/@\r
  / _ \\ @\r
 |  __/ @\r
  \\___| @\r
        @@\r
0x0114  LATIN CAPITAL LETTER E WITH BREVE\r
  _   _ @\r
  \\\\_// @\r
 | ____|@\r
 |  _|_ @\r
 |_____|@\r
        @@\r
0x0115  LATIN SMALL LETTER E WITH BREVE\r
  \\\\  //@\r
    --  @\r
  / _ \\ @\r
 |  __/ @\r
  \\___| @\r
        @@\r
0x0116  LATIN CAPITAL LETTER E WITH DOT ABOVE\r
    []  @\r
  _____ @\r
 | ____|@\r
 |  _|_ @\r
 |_____|@\r
        @@\r
0x0117  LATIN SMALL LETTER E WITH DOT ABOVE\r
    [] @\r
    __ @\r
  / _ \\@\r
 |  __/@\r
  \\___|@\r
       @@\r
0x0118  LATIN CAPITAL LETTER E WITH OGONEK\r
        @\r
  _____ @\r
 | ____|@\r
 |  _|_ @\r
 |_____|@\r
    (__(@@\r
0x0119  LATIN SMALL LETTER E WITH OGONEK\r
       @\r
   ___ @\r
  / _ \\@\r
 |  __/@\r
  \\___|@\r
    (_(@@\r
0x011A  LATIN CAPITAL LETTER E WITH CARON\r
   \\\\// @\r
  __\\/_ @\r
 | ____|@\r
 |  _|_ @\r
 |_____|@\r
        @@\r
0x011B  LATIN SMALL LETTER E WITH CARON\r
   \\\\//@\r
    \\/ @\r
  / _ \\@\r
 |  __/@\r
  \\___|@\r
       @@\r
0x011C  LATIN CAPITAL LETTER G WITH CIRCUMFLEX\r
   _/\\_ @\r
  / ___|@\r
 | |  _ @\r
 | |_| |@\r
  \\____|@\r
        @@\r
0x011D  LATIN SMALL LETTER G WITH CIRCUMFLEX\r
     /\\ @\r
   _/_ \\@\r
  / _\` |@\r
 | (_| |@\r
  \\__, |@\r
  |___/ @@\r
0x011E  LATIN CAPITAL LETTER G WITH BREVE\r
   _\\/_ @\r
  / ___|@\r
 | |  _ @\r
 | |_| |@\r
  \\____|@\r
        @@\r
0x011F  LATIN SMALL LETTER G WITH BREVE\r
  \\___/ @\r
   __ _ @\r
  / _\` |@\r
 | (_| |@\r
  \\__, |@\r
  |___/ @@\r
0x0120  LATIN CAPITAL LETTER G WITH DOT ABOVE\r
   _[]_ @\r
  / ___|@\r
 | |  _ @\r
 | |_| |@\r
  \\____|@\r
        @@\r
0x0121  LATIN SMALL LETTER G WITH DOT ABOVE\r
   []   @\r
   __ _ @\r
  / _\` |@\r
 | (_| |@\r
  \\__, |@\r
  |___/ @@\r
0x0122  LATIN CAPITAL LETTER G WITH CEDILLA\r
   ____ @\r
  / ___|@\r
 | |  _ @\r
 | |_| |@\r
  \\____|@\r
   )__) @@\r
0x0123  LATIN SMALL LETTER G WITH CEDILLA\r
        @\r
   __ _ @\r
  / _\` |@\r
 | (_| |@\r
  \\__, |@\r
  |_))))@@\r
0x0124  LATIN CAPITAL LETTER H WITH CIRCUMFLEX\r
  _/ \\_ @\r
 | / \\ |@\r
 | |_| |@\r
 |  _  |@\r
 |_| |_|@\r
        @@\r
0x0125  LATIN SMALL LETTER H WITH CIRCUMFLEX\r
  _  /\\ @\r
 | |//\\ @\r
 | '_ \\ @\r
 | | | |@\r
 |_| |_|@\r
        @@\r
0x0126  LATIN CAPITAL LETTER H WITH STROKE\r
  _   _ @\r
 | |=| |@\r
 | |_| |@\r
 |  _  |@\r
 |_| |_|@\r
        @@\r
0x0127  LATIN SMALL LETTER H WITH STROKE\r
  _     @\r
 |=|__  @\r
 | '_ \\ @\r
 | | | |@\r
 |_| |_|@\r
        @@\r
0x0128  LATIN CAPITAL LETTER I WITH TILDE\r
  /\\//@\r
 |_ _|@\r
  | | @\r
  | | @\r
 |___|@\r
      @@\r
0x0129  LATIN SMALL LETTER I WITH TILDE\r
    @\r
 /\\/@\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
0x012A  LATIN CAPITAL LETTER I WITH MACRON\r
 /___/@\r
 |_ _|@\r
  | | @\r
  | | @\r
 |___|@\r
      @@\r
0x012B  LATIN SMALL LETTER I WITH MACRON\r
  ____@\r
 /___/@\r
  | | @\r
  | | @\r
  |_| @\r
      @@\r
0x012C  LATIN CAPITAL LETTER I WITH BREVE\r
  \\__/@\r
 |_ _|@\r
  | | @\r
  | | @\r
 |___|@\r
      @@\r
0x012D  LATIN SMALL LETTER I WITH BREVE\r
    @\r
 \\_/@\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
0x012E  LATIN CAPITAL LETTER I WITH OGONEK\r
  ___ @\r
 |_ _|@\r
  | | @\r
  | | @\r
 |___|@\r
  (__(@@\r
0x012F  LATIN SMALL LETTER I WITH OGONEK\r
  _  @\r
 (_) @\r
 | | @\r
 | | @\r
 |_|_@\r
  (_(@@\r
0x0130  LATIN CAPITAL LETTER I WITH DOT ABOVE\r
  _[] @\r
 |_ _|@\r
  | | @\r
  | | @\r
 |___|@\r
      @@\r
0x0131  LATIN SMALL LETTER DOTLESS I\r
    @\r
  _ @\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
0x0132  LATIN CAPITAL LIGATURE IJ\r
  ___  _ @\r
 |_ _|| |@\r
  | | | |@\r
  | |_| |@\r
 |__|__/ @\r
         @@\r
0x0133  LATIN SMALL LIGATURE IJ\r
  _   _ @\r
 (_) (_)@\r
 | | | |@\r
 | | | |@\r
 |_|_/ |@\r
   |__/ @@\r
0x0134  LATIN CAPITAL LETTER J WITH CIRCUMFLEX\r
      /\\ @\r
     /_\\|@\r
  _  | | @\r
 | |_| | @\r
  \\___/  @\r
         @@\r
0x0135  LATIN SMALL LETTER J WITH CIRCUMFLEX\r
    /\\@\r
   /_\\@\r
   | |@\r
   | |@\r
  _/ |@\r
 |__/ @@\r
0x0136  LATIN CAPITAL LETTER K WITH CEDILLA\r
  _  _  @\r
 | |/ / @\r
 | ' /  @\r
 | . \\  @\r
 |_|\\_\\ @\r
    )__)@@\r
0x0137  LATIN SMALL LETTER K WITH CEDILLA\r
  _    @\r
 | | __@\r
 | |/ /@\r
 |   < @\r
 |_|\\_\\@\r
    )_)@@\r
0x0138  LATIN SMALL LETTER KRA\r
       @\r
  _ __ @\r
 | |/ \\@\r
 |   < @\r
 |_|\\_\\@\r
       @@\r
0x0139  LATIN CAPITAL LETTER L WITH ACUTE\r
  _   //@\r
 | | // @\r
 | |    @\r
 | |___ @\r
 |_____|@\r
        @@\r
0x013A  LATIN SMALL LETTER L WITH ACUTE\r
  //@\r
 | |@\r
 | |@\r
 | |@\r
 |_|@\r
    @@\r
0x013B  LATIN CAPITAL LETTER L WITH CEDILLA\r
  _     @\r
 | |    @\r
 | |    @\r
 | |___ @\r
 |_____|@\r
    )__)@@\r
0x013C  LATIN SMALL LETTER L WITH CEDILLA\r
  _   @\r
 | |  @\r
 | |  @\r
 | |  @\r
 |_|  @\r
   )_)@@\r
0x013D  LATIN CAPITAL LETTER L WITH CARON\r
  _ \\\\//@\r
 | | \\/ @\r
 | |    @\r
 | |___ @\r
 |_____|@\r
        @@\r
0x013E  LATIN SMALL LETTER L WITH CARON\r
  _ \\\\//@\r
 | | \\/ @\r
 | |    @\r
 | |    @\r
 |_|    @\r
        @@\r
0x013F  LATIN CAPITAL LETTER L WITH MIDDLE DOT\r
  _     @\r
 | |    @\r
 | | [] @\r
 | |___ @\r
 |_____|@\r
        @@\r
0x0140  LATIN SMALL LETTER L WITH MIDDLE DOT\r
  _    @\r
 | |   @\r
 | | []@\r
 | |   @\r
 |_|   @\r
       @@\r
0x0141  LATIN CAPITAL LETTER L WITH STROKE\r
  __    @\r
 | //   @\r
 |//|   @\r
 // |__ @\r
 |_____|@\r
        @@\r
0x0142  LATIN SMALL LETTER L WITH STROKE\r
  _ @\r
 | |@\r
 |//@\r
 //|@\r
 |_|@\r
    @@\r
0x0143  LATIN CAPITAL LETTER N WITH ACUTE\r
  _/ /_ @\r
 | \\ | |@\r
 |  \\| |@\r
 | |\\  |@\r
 |_| \\_|@\r
        @@\r
0x0144  LATIN SMALL LETTER N WITH ACUTE\r
     _  @\r
  _ /_/ @\r
 | '_ \\ @\r
 | | | |@\r
 |_| |_|@\r
        @@\r
0x0145  LATIN CAPITAL LETTER N WITH CEDILLA\r
  _   _ @\r
 | \\ | |@\r
 |  \\| |@\r
 | |\\  |@\r
 |_| \\_|@\r
 )_)    @@\r
0x0146  LATIN SMALL LETTER N WITH CEDILLA\r
        @\r
  _ __  @\r
 | '_ \\ @\r
 | | | |@\r
 |_| |_|@\r
 )_)    @@\r
0x0147  LATIN CAPITAL LETTER N WITH CARON\r
  _\\/ _ @\r
 | \\ | |@\r
 |  \\| |@\r
 | |\\  |@\r
 |_| \\_|@\r
        @@\r
0x0148  LATIN SMALL LETTER N WITH CARON\r
  \\\\//  @\r
  _\\/_  @\r
 | '_ \\ @\r
 | | | |@\r
 |_| |_|@\r
        @@\r
0x0149  LATIN SMALL LETTER N PRECEDED BY APOSTROPHE\r
          @\r
  _  __   @\r
 ( )| '_\\ @\r
 |/| | | |@\r
   |_| |_|@\r
          @@\r
0x014A  LATIN CAPITAL LETTER ENG\r
  _   _ @\r
 | \\ | |@\r
 |  \\| |@\r
 | |\\  |@\r
 |_| \\ |@\r
     )_)@@\r
0x014B  LATIN SMALL LETTER ENG\r
  _ __  @\r
 | '_ \\ @\r
 | | | |@\r
 |_| | |@\r
     | |@\r
    |__ @@\r
0x014C  LATIN CAPITAL LETTER O WITH MACRON\r
   ____ @\r
  /_ _/ @\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
0x014D  LATIN SMALL LETTER O WITH MACRON\r
   ____ @\r
  /_ _/ @\r
  / _ \\ @\r
 | (_) |@\r
  \\___/ @\r
        @@\r
0x014E  LATIN CAPITAL LETTER O WITH BREVE\r
  \\   / @\r
   _-_  @\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
0x014F  LATIN SMALL LETTER O WITH BREVE\r
  \\   / @\r
   _-_  @\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
0x0150  LATIN CAPITAL LETTER O WITH DOUBLE ACUTE\r
    ___ @\r
   /_/_/@\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
0x0151  LATIN SMALL LETTER O WITH DOUBLE ACUTE\r
    ___ @\r
   /_/_/@\r
  / _ \\ @\r
 | |_| |@\r
  \\___/ @\r
        @@\r
0x0152  LATIN CAPITAL LIGATURE OE\r
   ___  ___ @\r
  / _ \\| __|@\r
 | | | |  | @\r
 | |_| | |__@\r
  \\___/|____@\r
            @@\r
0x0153  LATIN SMALL LIGATURE OE\r
             @\r
   ___   ___ @\r
  / _ \\ / _ \\@\r
 | (_) |  __/@\r
  \\___/ \\___|@\r
             @@\r
0x0154  LATIN CAPITAL LETTER R WITH ACUTE\r
  _/_/  @\r
 |  _ \\ @\r
 | |_) |@\r
 |  _ < @\r
 |_| \\_\\@\r
        @@\r
0x0155  LATIN SMALL LETTER R WITH ACUTE\r
     __@\r
  _ /_/@\r
 | '__|@\r
 | |   @\r
 |_|   @\r
       @@\r
0x0156  LATIN CAPITAL LETTER R WITH CEDILLA\r
  ____  @\r
 |  _ \\ @\r
 | |_) |@\r
 |  _ < @\r
 |_| \\_\\@\r
 )_)    @@\r
0x0157  LATIN SMALL LETTER R WITH CEDILLA\r
       @\r
  _ __ @\r
 | '__|@\r
 | |   @\r
 |_|   @\r
   )_) @@\r
0x0158  LATIN CAPITAL LETTER R WITH CARON\r
  _\\_/  @\r
 |  _ \\ @\r
 | |_) |@\r
 |  _ < @\r
 |_| \\_\\@\r
        @@\r
0x0159  LATIN SMALL LETTER R WITH CARON\r
  \\\\// @\r
  _\\/_ @\r
 | '__|@\r
 | |   @\r
 |_|   @\r
       @@\r
0x015A  LATIN CAPITAL LETTER S WITH ACUTE\r
  _/_/  @\r
 / ___| @\r
 \\___ \\ @\r
  ___) |@\r
 |____/ @\r
        @@\r
0x015B  LATIN SMALL LETTER S WITH ACUTE\r
    __@\r
  _/_/@\r
 / __|@\r
 \\__ \\@\r
 |___/@\r
      @@\r
0x015C  LATIN CAPITAL LETTER S WITH CIRCUMFLEX\r
  _/\\_  @\r
 / ___| @\r
 \\___ \\ @\r
  ___) |@\r
 |____/ @\r
        @@\r
0x015D  LATIN SMALL LETTER S WITH CIRCUMFLEX\r
      @\r
  /_\\_@\r
 / __|@\r
 \\__ \\@\r
 |___/@\r
      @@\r
0x015E  LATIN CAPITAL LETTER S WITH CEDILLA\r
  ____  @\r
 / ___| @\r
 \\___ \\ @\r
  ___) |@\r
 |____/ @\r
    )__)@@\r
0x015F  LATIN SMALL LETTER S WITH CEDILLA\r
      @\r
  ___ @\r
 / __|@\r
 \\__ \\@\r
 |___/@\r
   )_)@@\r
0x0160  LATIN CAPITAL LETTER S WITH CARON\r
  _\\_/  @\r
 / ___| @\r
 \\___ \\ @\r
  ___) |@\r
 |____/ @\r
        @@\r
0x0161  LATIN SMALL LETTER S WITH CARON\r
  \\\\//@\r
  _\\/ @\r
 / __|@\r
 \\__ \\@\r
 |___/@\r
      @@\r
0x0162  LATIN CAPITAL LETTER T WITH CEDILLA\r
  _____ @\r
 |_   _|@\r
   | |  @\r
   | |  @\r
   |_|  @\r
    )__)@@\r
0x0163  LATIN SMALL LETTER T WITH CEDILLA\r
  _   @\r
 | |_ @\r
 | __|@\r
 | |_ @\r
  \\__|@\r
   )_)@@\r
0x0164  LATIN CAPITAL LETTER T WITH CARON\r
  _____ @\r
 |_   _|@\r
   | |  @\r
   | |  @\r
   |_|  @\r
        @@\r
0x0165  LATIN SMALL LETTER T WITH CARON\r
  \\/  @\r
 | |_ @\r
 | __|@\r
 | |_ @\r
  \\__|@\r
      @@\r
0x0166  LATIN CAPITAL LETTER T WITH STROKE\r
  _____ @\r
 |_   _|@\r
   | |  @\r
  -|-|- @\r
   |_|  @\r
        @@\r
0x0167  LATIN SMALL LETTER T WITH STROKE\r
  _   @\r
 | |_ @\r
 | __|@\r
 |-|_ @\r
  \\__|@\r
      @@\r
0x0168  LATIN CAPITAL LETTER U WITH TILDE\r
        @\r
  _/\\/_ @\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
0x0169  LATIN SMALL LETTER U WITH TILDE\r
        @\r
  _/\\/_ @\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
0x016A  LATIN CAPITAL LETTER U WITH MACRON\r
   ____ @\r
  /__ _/@\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
0x016B  LATIN SMALL LETTER U WITH MACRON\r
   ____ @\r
  / _  /@\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
0x016C  LATIN CAPITAL LETTER U WITH BREVE\r
        @\r
   \\_/_ @\r
 | | | |@\r
 | |_| |@\r
  \\____|@\r
        @@\r
0x016D  LATIN SMALL LETTER U WITH BREVE\r
        @\r
   \\_/_ @\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
0x016E  LATIN CAPITAL LETTER U WITH RING ABOVE\r
    O   @\r
  __  _ @\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
0x016F  LATIN SMALL LETTER U WITH RING ABOVE\r
    O   @\r
  __ __ @\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
0x0170  LATIN CAPITAL LETTER U WITH DOUBLE ACUTE\r
   -- --@\r
  /_//_/@\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
        @@\r
0x0171  LATIN SMALL LETTER U WITH DOUBLE ACUTE\r
    ____@\r
  _/_/_/@\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
        @@\r
0x0172  LATIN CAPITAL LETTER U WITH OGONEK\r
  _   _ @\r
 | | | |@\r
 | | | |@\r
 | |_| |@\r
  \\___/ @\r
    (__(@@\r
0x0173  LATIN SMALL LETTER U WITH OGONEK\r
        @\r
  _   _ @\r
 | | | |@\r
 | |_| |@\r
  \\__,_|@\r
     (_(@@\r
0x0174  LATIN CAPITAL LETTER W WITH CIRCUMFLEX\r
 __    /\\  __@\r
 \\ \\  //\\\\/ /@\r
  \\ \\ /\\ / / @\r
   \\ V  V /  @\r
    \\_/\\_/   @\r
             @@\r
0x0175  LATIN SMALL LETTER W WITH CIRCUMFLEX\r
      /\\   @\r
 __  //\\\\__@\r
 \\ \\ /\\ / /@\r
  \\ V  V / @\r
   \\_/\\_/  @\r
           @@\r
0x0176  LATIN CAPITAL LETTER Y WITH CIRCUMFLEX\r
    /\\  @\r
 __//\\\\ @\r
 \\ \\ / /@\r
  \\ V / @\r
   |_|  @\r
        @@\r
0x0177  LATIN SMALL LETTER Y WITH CIRCUMFLEX\r
    /\\  @\r
   //\\\\ @\r
 | | | |@\r
 | |_| |@\r
  \\__, |@\r
  |___/ @@\r
0x0178  LATIN CAPITAL LETTER Y WITH DIAERESIS\r
  []  []@\r
 __    _@\r
 \\ \\ / /@\r
  \\ V / @\r
   |_|  @\r
        @@\r
0x0179  LATIN CAPITAL LETTER Z WITH ACUTE\r
  __/_/@\r
 |__  /@\r
   / / @\r
  / /_ @\r
 /____|@\r
       @@\r
0x017A  LATIN SMALL LETTER Z WITH ACUTE\r
    _ @\r
  _/_/@\r
 |_  /@\r
  / / @\r
 /___|@\r
      @@\r
0x017B  LATIN CAPITAL LETTER Z WITH DOT ABOVE\r
  __[]_@\r
 |__  /@\r
   / / @\r
  / /_ @\r
 /____|@\r
       @@\r
0x017C  LATIN SMALL LETTER Z WITH DOT ABOVE\r
   [] @\r
  ____@\r
 |_  /@\r
  / / @\r
 /___|@\r
      @@\r
0x017D  LATIN CAPITAL LETTER Z WITH CARON\r
  _\\_/_@\r
 |__  /@\r
   / / @\r
  / /_ @\r
 /____|@\r
       @@\r
0x017E  LATIN SMALL LETTER Z WITH CARON\r
  \\\\//@\r
  _\\/_@\r
 |_  /@\r
  / / @\r
 /___|@\r
      @@\r
0x017F  LATIN SMALL LETTER LONG S\r
     __ @\r
    / _|@\r
 |-| |  @\r
 |-| |  @\r
   |_|  @\r
        @@\r
0x02C7  CARON\r
 \\\\//@\r
  \\/ @\r
    $@\r
    $@\r
    $@\r
    $@@\r
0x02D8  BREVE\r
 \\\\_//@\r
  \\_/ @\r
     $@\r
     $@\r
     $@\r
     $@@\r
0x02D9  DOT ABOVE\r
 []@\r
  $@\r
  $@\r
  $@\r
  $@\r
  $@@\r
0x02DB  OGONEK\r
    $@\r
    $@\r
    $@\r
    $@\r
    $@\r
 )_) @@\r
0x02DD  DOUBLE ACUTE ACCENT\r
  _ _ @\r
 /_/_/@\r
     $@\r
     $@\r
     $@\r
     $@@\r
0xCA0  KANNADA LETTER TTHA\r
   _____)@\r
  /_ ___/@\r
  / _ \\  @\r
 | (_) | @\r
 $\\___/$ @\r
         @@\r
         `,Small:`flf2a$ 5 4 13 15 10 0 22415
Small by Glenn Chappell 4/93 -- based on Standard
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

 $@
 $@
 $@
 $@
 $@@
  _ @
 | |@
 |_|@
 (_)@
    @@
  _ _ @
 ( | )@
  V V @
   $  @
      @@
    _ _   @
  _| | |_ @
 |_  .  _|@
 |_     _|@
   |_|_|  @@
     @
  ||_@
 (_-<@
 / _/@
  || @@
  _  __ @
 (_)/ / @
   / /_ @
  /_/(_)@
        @@
  __     @
 / _|___ @
 > _|_ _|@
 \\_____| @
         @@
  _ @
 ( )@
 |/ @
  $ @
    @@
   __@
  / /@
 | | @
 | | @
  \\_\\@@
 __  @
 \\ \\ @
  | |@
  | |@
 /_/ @@
     @
 _/\\_@
 >  <@
  \\/ @
     @@
    _   @
  _| |_ @
 |_   _|@
   |_|  @
        @@
    @
    @
  _ @
 ( )@
 |/ @@
      @
  ___ @
 |___|@
   $  @
      @@
    @
    @
  _ @
 (_)@
    @@
    __@
   / /@
  / / @
 /_/  @
      @@
   __  @
  /  \\ @
 | () |@
  \\__/ @
       @@
  _ @
 / |@
 | |@
 |_|@
    @@
  ___ @
 |_  )@
  / / @
 /___|@
      @@
  ____@
 |__ /@
  |_ \\@
 |___/@
      @@
  _ _  @
 | | | @
 |_  _|@
   |_| @
       @@
  ___ @
 | __|@
 |__ \\@
 |___/@
      @@
   __ @
  / / @
 / _ \\@
 \\___/@
      @@
  ____ @
 |__  |@
   / / @
  /_/  @
       @@
  ___ @
 ( _ )@
 / _ \\@
 \\___/@
      @@
  ___ @
 / _ \\@
 \\_, /@
  /_/ @
      @@
  _ @
 (_)@
  _ @
 (_)@
    @@
  _ @
 (_)@
  _ @
 ( )@
 |/ @@
   __@
  / /@
 < < @
  \\_\\@
     @@
      @
  ___ @
 |___|@
 |___|@
      @@
 __  @
 \\ \\ @
  > >@
 /_/ @
     @@
  ___ @
 |__ \\@
   /_/@
  (_) @
      @@
   ____  @
  / __ \\ @
 / / _\` |@
 \\ \\__,_|@
  \\____/ @@
    _   @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
  ___ @
 | _ )@
 | _ \\@
 |___/@
      @@
   ___ @
  / __|@
 | (__ @
  \\___|@
       @@
  ___  @
 |   \\ @
 | |) |@
 |___/ @
       @@
  ___ @
 | __|@
 | _| @
 |___|@
      @@
  ___ @
 | __|@
 | _| @
 |_|  @
      @@
   ___ @
  / __|@
 | (_ |@
  \\___|@
       @@
  _  _ @
 | || |@
 | __ |@
 |_||_|@
       @@
  ___ @
 |_ _|@
  | | @
 |___|@
      @@
     _ @
  _ | |@
 | || |@
  \\__/ @
       @@
  _  __@
 | |/ /@
 | ' < @
 |_|\\_\\@
       @@
  _    @
 | |   @
 | |__ @
 |____|@
       @@
  __  __ @
 |  \\/  |@
 | |\\/| |@
 |_|  |_|@
         @@
  _  _ @
 | \\| |@
 | .\` |@
 |_|\\_|@
       @@
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
  ___ @
 | _ \\@
 |  _/@
 |_|  @
      @@
   ___  @
  / _ \\ @
 | (_) |@
  \\__\\_\\@
        @@
  ___ @
 | _ \\@
 |   /@
 |_|_\\@
      @@
  ___ @
 / __|@
 \\__ \\@
 |___/@
      @@
  _____ @
 |_   _|@
   | |  @
   |_|  @
        @@
  _   _ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
 __   __@
 \\ \\ / /@
  \\ V / @
   \\_/  @
        @@
 __      __@
 \\ \\    / /@
  \\ \\/\\/ / @
   \\_/\\_/  @
           @@
 __  __@
 \\ \\/ /@
  >  < @
 /_/\\_\\@
       @@
 __   __@
 \\ \\ / /@
  \\ V / @
   |_|  @
        @@
  ____@
 |_  /@
  / / @
 /___|@
      @@
  __ @
 | _|@
 | | @
 | | @
 |__|@@
 __   @
 \\ \\  @
  \\ \\ @
   \\_\\@
      @@
  __ @
 |_ |@
  | |@
  | |@
 |__|@@
  /\\ @
 |/\\|@
   $ @
   $ @
     @@
      @
      @
      @
  ___ @
 |___|@@
  _ @
 ( )@
  \\|@
  $ @
    @@
       @
  __ _ @
 / _\` |@
 \\__,_|@
       @@
  _    @
 | |__ @
 | '_ \\@
 |_.__/@
       @@
     @
  __ @
 / _|@
 \\__|@
     @@
     _ @
  __| |@
 / _\` |@
 \\__,_|@
       @@
      @
  ___ @
 / -_)@
 \\___|@
      @@
   __ @
  / _|@
 |  _|@
 |_|  @
      @@
       @
  __ _ @
 / _\` |@
 \\__, |@
 |___/ @@
  _    @
 | |_  @
 | ' \\ @
 |_||_|@
       @@
  _ @
 (_)@
 | |@
 |_|@
    @@
    _ @
   (_)@
   | |@
  _/ |@
 |__/ @@
  _   @
 | |__@
 | / /@
 |_\\_\\@
      @@
  _ @
 | |@
 | |@
 |_|@
    @@
        @
  _ __  @
 | '  \\ @
 |_|_|_|@
        @@
       @
  _ _  @
 | ' \\ @
 |_||_|@
       @@
      @
  ___ @
 / _ \\@
 \\___/@
      @@
       @
  _ __ @
 | '_ \\@
 | .__/@
 |_|   @@
       @
  __ _ @
 / _\` |@
 \\__, |@
    |_|@@
      @
  _ _ @
 | '_|@
 |_|  @
      @@
     @
  ___@
 (_-<@
 /__/@
     @@
  _   @
 | |_ @
 |  _|@
  \\__|@
      @@
       @
  _  _ @
 | || |@
  \\_,_|@
       @@
      @
 __ __@
 \\ V /@
  \\_/ @
      @@
         @
 __ __ __@
 \\ V  V /@
  \\_/\\_/ @
         @@
      @
 __ __@
 \\ \\ /@
 /_\\_\\@
      @@
       @
  _  _ @
 | || |@
  \\_, |@
  |__/ @@
     @
  ___@
 |_ /@
 /__|@
     @@
    __@
   / /@
 _| | @
  | | @
   \\_\\@@
  _ @
 | |@
 | |@
 | |@
 |_|@@
 __   @
 \\ \\  @
  | |_@
  | | @
 /_/  @@
  /\\/|@
 |/\\/ @
   $  @
   $  @
      @@
  _  _ @
 (_)(_)@
  /--\\ @
 /_/\\_\\@
       @@
  _  _ @
 (_)(_)@
 / __ \\@
 \\____/@
       @@
  _   _ @
 (_) (_)@
 | |_| |@
  \\___/ @
        @@
  _  _ @
 (_)(_)@
 / _\` |@
 \\__,_|@
       @@
  _   _ @
 (_)_(_)@
  / _ \\ @
  \\___/ @
        @@
  _  _ @
 (_)(_)@
 | || |@
  \\_,_|@
       @@
   ___ @
  / _ \\@
 | |< <@
 | ||_/@
 |_|   @@
160  NO-BREAK SPACE
 $@
 $@
 $@
 $@
 $@@
161  INVERTED EXCLAMATION MARK
  _ @
 (_)@
 | |@
 |_|@
    @@
162  CENT SIGN
     @
  || @
 / _)@
 \\ _)@
  || @@
163  POUND SIGN
    __  @
  _/ _\\ @
 |_ _|_ @
 (_,___|@
        @@
164  CURRENCY SIGN
 /\\_/\\@
 \\ . /@
 / _ \\@
 \\/ \\/@
      @@
165  YEN SIGN
  __ __ @
  \\ V / @
 |__ __|@
 |__ __|@
   |_|  @@
166  BROKEN BAR
  _ @
 | |@
 |_|@
 | |@
 |_|@@
167  SECTION SIGN
    __ @
   / _)@
  /\\ \\ @
  \\ \\/ @
 (__/  @@
168  DIAERESIS
  _  _ @
 (_)(_)@
  $  $ @
  $  $ @
       @@
169  COPYRIGHT SIGN
   ____  @
  / __ \\ @
 / / _| \\@
 \\ \\__| /@
  \\____/ @@
170  FEMININE ORDINAL INDICATOR
  __ _ @
 / _\` |@
 \\__,_|@
 |____|@
       @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
   ____@
  / / /@
 < < < @
  \\_\\_\\@
       @@
172  NOT SIGN
  ____ @
 |__  |@
    |_|@
   $   @
       @@
173  SOFT HYPHEN
     @
  __ @
 |__|@
   $ @
     @@
174  REGISTERED SIGN
   ____  @
  / __ \\ @
 / | -) \\@
 \\ ||\\\\ /@
  \\____/ @@
175  MACRON
  ___ @
 |___|@
   $  @
   $  @
      @@
176  DEGREE SIGN
  _ @
 /.\\@
 \\_/@
  $ @
    @@
177  PLUS-MINUS SIGN
    _   @
  _| |_ @
 |_   _|@
  _|_|_ @
 |_____|@@
178  SUPERSCRIPT TWO
  __ @
 |_ )@
 /__|@
   $ @
     @@
179  SUPERSCRIPT THREE
  ___@
 |_ /@
 |__)@
   $ @
     @@
180  ACUTE ACCENT
  __@
 /_/@
  $ @
  $ @
    @@
181  MICRO SIGN
       @
  _  _ @
 | || |@
 | .,_|@
 |_|   @@
182  PILCROW SIGN
  ____ @
 /    |@
 \\_ | |@
  |_|_|@
       @@
183  MIDDLE DOT
    @
  _ @
 (_)@
  $ @
    @@
184  CEDILLA
    @
    @
    @
  _ @
 )_)@@
185  SUPERSCRIPT ONE
  _ @
 / |@
 |_|@
  $ @
    @@
186  MASCULINE ORDINAL INDICATOR
  ___ @
 / _ \\@
 \\___/@
 |___|@
      @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
 ____  @
 \\ \\ \\ @
  > > >@
 /_/_/ @
       @@
188  VULGAR FRACTION ONE QUARTER
  _  __   @
 / |/ /__ @
 |_/ /_' |@
  /_/  |_|@
          @@
189  VULGAR FRACTION ONE HALF
  _  __  @
 / |/ /_ @
 |_/ /_ )@
  /_//__|@
         @@
190  VULGAR FRACTION THREE QUARTERS
  ___ __   @
 |_ // /__ @
 |__) /_' |@
   /_/  |_|@
           @@
191  INVERTED QUESTION MARK
   _  @
  (_) @
 / /_ @
 \\___|@
      @@
192  LATIN CAPITAL LETTER A WITH GRAVE
  __   @
  \\_\\  @
  /--\\ @
 /_/\\_\\@
       @@
193  LATIN CAPITAL LETTER A WITH ACUTE
    __ @
   /_/ @
  /--\\ @
 /_/\\_\\@
       @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
   /\\  @
  |/\\| @
  /--\\ @
 /_/\\_\\@
       @@
195  LATIN CAPITAL LETTER A WITH TILDE
   /\\/|@
  |/\\/ @
  /--\\ @
 /_/\\_\\@
       @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
  _  _ @
 (_)(_)@
  /--\\ @
 /_/\\_\\@
       @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
   __  @
  (()) @
  /--\\ @
 /_/\\_\\@
       @@
198  LATIN CAPITAL LETTER AE
    ____ @
   /, __|@
  / _ _| @
 /_/|___|@
         @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   ___ @
  / __|@
 | (__ @
  \\___|@
   )_) @@
200  LATIN CAPITAL LETTER E WITH GRAVE
  __ @
  \\_\\@
 | -<@
 |__<@
     @@
201  LATIN CAPITAL LETTER E WITH ACUTE
   __@
  /_/@
 | -<@
 |__<@
     @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
  /\\ @
 |/\\|@
 | -<@
 |__<@
     @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
  _  _ @
 (_)(_)@
  | -< @
  |__< @
       @@
204  LATIN CAPITAL LETTER I WITH GRAVE
  __  @
  \\_\\ @
 |_ _|@
 |___|@
      @@
205  LATIN CAPITAL LETTER I WITH ACUTE
   __ @
  /_/ @
 |_ _|@
 |___|@
      @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 |_ _|@
 |___|@
      @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
  |_ _| @
  |___| @
        @@
208  LATIN CAPITAL LETTER ETH
   ____  @
  | __ \\ @
 |_ _|) |@
  |____/ @
         @@
209  LATIN CAPITAL LETTER N WITH TILDE
   /\\/|@
  |/\\/ @
 | \\| |@
 |_|\\_|@
       @@
210  LATIN CAPITAL LETTER O WITH GRAVE
  __   @
  \\_\\_ @
 / __ \\@
 \\____/@
       @@
211  LATIN CAPITAL LETTER O WITH ACUTE
    __ @
  _/_/ @
 / __ \\@
 \\____/@
       @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   /\\  @
  |/\\| @
 / __ \\@
 \\____/@
       @@
213  LATIN CAPITAL LETTER O WITH TILDE
   /\\/|@
  |/\\/ @
 / __ \\@
 \\____/@
       @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
  _  _ @
 (_)(_)@
 / __ \\@
 \\____/@
       @@
215  MULTIPLICATION SIGN
     @
 /\\/\\@
 >  <@
 \\/\\/@
     @@
216  LATIN CAPITAL LETTER O WITH STROKE
   ____  @
  / _//\\ @
 | (//) |@
  \\//__/ @
         @@
217  LATIN CAPITAL LETTER U WITH GRAVE
   __   @
  _\\_\\_ @
 | |_| |@
  \\___/ @
        @@
218  LATIN CAPITAL LETTER U WITH ACUTE
    __  @
  _/_/_ @
 | |_| |@
  \\___/ @
        @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
 | |_| |@
  \\___/ @
        @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
  _   _ @
 (_) (_)@
 | |_| |@
  \\___/ @
        @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
   __ @
 _/_/_@
 \\ V /@
  |_| @
      @@
222  LATIN CAPITAL LETTER THORN
  _   @
 | |_ @
 | -_)@
 |_|  @
      @@
223  LATIN SMALL LETTER SHARP S
   ___ @
  / _ \\@
 | |< <@
 | ||_/@
 |_|   @@
224  LATIN SMALL LETTER A WITH GRAVE
  __   @
  \\_\\_ @
 / _\` |@
 \\__,_|@
       @@
225  LATIN SMALL LETTER A WITH ACUTE
    __ @
  _/_/ @
 / _\` |@
 \\__,_|@
       @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
   /\\  @
  |/\\| @
 / _\` |@
 \\__,_|@
       @@
227  LATIN SMALL LETTER A WITH TILDE
   /\\/|@
  |/\\/ @
 / _\` |@
 \\__,_|@
       @@
228  LATIN SMALL LETTER A WITH DIAERESIS
  _  _ @
 (_)(_)@
 / _\` |@
 \\__,_|@
       @@
229  LATIN SMALL LETTER A WITH RING ABOVE
   __  @
  (()) @
 / _\` |@
 \\__,_|@
       @@
230  LATIN SMALL LETTER AE
         @
  __ ___ @
 / _\` -_)@
 \\__,___|@
         @@
231  LATIN SMALL LETTER C WITH CEDILLA
     @
  __ @
 / _|@
 \\__|@
  )_)@@
232  LATIN SMALL LETTER E WITH GRAVE
  __  @
  \\_\\ @
 / -_)@
 \\___|@
      @@
233  LATIN SMALL LETTER E WITH ACUTE
   __ @
  /_/ @
 / -_)@
 \\___|@
      @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 / -_)@
 \\___|@
      @@
235  LATIN SMALL LETTER E WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / -_) @
  \\___| @
        @@
236  LATIN SMALL LETTER I WITH GRAVE
 __ @
 \\_\\@
 | |@
 |_|@
    @@
237  LATIN SMALL LETTER I WITH ACUTE
  __@
 /_/@
 | |@
 |_|@
    @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
  | | @
  |_| @
      @@
239  LATIN SMALL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
   | |  @
   |_|  @
        @@
240  LATIN SMALL LETTER ETH
  \\\\/\\ @
  \\/\\\\ @
 / _\` |@
 \\___/ @
       @@
241  LATIN SMALL LETTER N WITH TILDE
  /\\/| @
 |/\\/  @
 | ' \\ @
 |_||_|@
       @@
242  LATIN SMALL LETTER O WITH GRAVE
  __  @
  \\_\\ @
 / _ \\@
 \\___/@
      @@
243  LATIN SMALL LETTER O WITH ACUTE
   __ @
  /_/ @
 / _ \\@
 \\___/@
      @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 / _ \\@
 \\___/@
      @@
245  LATIN SMALL LETTER O WITH TILDE
  /\\/|@
 |/\\/ @
 / _ \\@
 \\___/@
      @@
246  LATIN SMALL LETTER O WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
  \\___/ @
        @@
247  DIVISION SIGN
   _  @
  (_) @
 |___|@
  (_) @
      @@
248  LATIN SMALL LETTER O WITH STROKE
      @
  ___ @
 / //\\@
 \\//_/@
      @@
249  LATIN SMALL LETTER U WITH GRAVE
  __   @
  \\_\\_ @
 | || |@
  \\_,_|@
       @@
250  LATIN SMALL LETTER U WITH ACUTE
    __ @
  _/_/ @
 | || |@
  \\_,_|@
       @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   /\\  @
  |/\\| @
 | || |@
  \\_,_|@
       @@
252  LATIN SMALL LETTER U WITH DIAERESIS
  _  _ @
 (_)(_)@
 | || |@
  \\_,_|@
       @@
253  LATIN SMALL LETTER Y WITH ACUTE
    __ @
  _/_/ @
 | || |@
  \\_, |@
  |__/ @@
254  LATIN SMALL LETTER THORN
  _    @
 | |__ @
 | '_ \\@
 | .__/@
 |_|   @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
  _  _ @
 (_)(_)@
 | || |@
  \\_, |@
  |__/ @@
`,Mini:`flf2a$ 4 3 10 0 10 0 1920
Mini by Glenn Chappell 4/93
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

$$@
$$@
$$@
$$@@
   @
 |$@
 o$@
   @@
    @
 ||$@
    @
    @@
       @
 -|-|-$@
 -|-|-$@
       @@
   _$@
 (|$ @
 _|)$@
     @@
    @
 O/$@
 /O$@
    @@
     @
 ()$ @
 (_X$@
     @@
   @
 /$@
   @
   @@
    @
  /$@
 |$ @
  \\$@@
    @
 \\$ @
  |$@
 /$ @@
     @
 \\|/$@
 /|\\$@
     @@
     @
 _|_$@
  |$ @
     @@
   @
   @
 o$@
 /$@@
    @
 __$@
    @
    @@
   @
   @
 o$@
   @@
    @
  /$@
 /$ @
    @@
  _$ @
 / \\$@
 \\_/$@
     @@
    @
 /|$@
  |$@
    @@
 _$ @
  )$@
 /_$@
    @@
 _$ @
 _)$@
 _)$@
    @@
      @
 |_|_$@
   |$ @
      @@
  _$ @
 |_$ @
  _)$@
     @@
  _$ @
 |_$ @
 |_)$@
     @@
 __$@
  /$@
 /$ @
    @@
  _$ @
 (_)$@
 (_)$@
     @@
  _$ @
 (_|$@
   |$@
     @@
   @
 o$@
 o$@
   @@
   @
 o$@
 o$@
 /$@@
   @
 /$@
 \\$@
   @@
    @
 --$@
 --$@
    @@
   @
 \\$@
 /$@
   @@
 _$ @
  )$@
 o$ @
    @@
   __$ @
  /  \\$@
 | (|/$@
  \\__$ @@
      @
  /\\$ @
 /--\\$@
      @@
  _$ @
 |_)$@
 |_)$@
     @@
  _$@
 /$ @
 \\_$@
    @@
  _$ @
 | \\$@
 |_/$@
     @@
  _$@
 |_$@
 |_$@
    @@
  _$@
 |_$@
 |$ @
    @@
  __$@
 /__$@
 \\_|$@
     @@
     @
 |_|$@
 | |$@
     @@
 ___$@
  |$ @
 _|_$@
     @@
     @
   |$@
 \\_|$@
     @@
    @
 |/$@
 |\\$@
    @@
    @
 |$ @
 |_$@
    @@
      @
 |\\/|$@
 |  |$@
      @@
      @
 |\\ |$@
 | \\|$@
      @@
  _$ @
 / \\$@
 \\_/$@
     @@
  _$ @
 |_)$@
 |$  @
     @@
  _$ @
 / \\$@
 \\_X$@
     @@
  _$ @
 |_)$@
 | \\$@
     @@
  __$@
 (_$ @
 __)$@
     @@
 ___$@
  |$ @
  |$ @
     @@
     @
 | |$@
 |_|$@
     @@
      @
 \\  /$@
  \\/$ @
      @@
        @
 \\    /$@
  \\/\\/$ @
        @@
    @
 \\/$@
 /\\$@
    @@
     @
 \\_/$@
  |$ @
     @@
 __$@
  /$@
 /_$@
    @@
  _$@
 |$ @
 |_$@
    @@
    @
 \\$ @
  \\$@
    @@
 _$ @
  |$@
 _|$@
    @@
 /\\$@
    @
    @
    @@
    @
    @
    @
 __$@@
   @
 \\$@
   @
   @@
     @
  _.$@
 (_|$@
     @@
     @
 |_$ @
 |_)$@
     @@
    @
  _$@
 (_$@
    @@
     @
  _|$@
 (_|$@
     @@
     @
  _$ @
 (/_$@
     @@
   _$@
 _|_$@
  |$ @
     @@
     @
  _$ @
 (_|$@
  _|$@@
     @
 |_$ @
 | |$@
     @@
   @
 o$@
 |$@
   @@
    @
  o$@
  |$@
 _|$@@
    @
 |$ @
 |<$@
    @@
   @
 |$@
 |$@
   @@
       @
 ._ _$ @
 | | |$@
       @@
     @
 ._$ @
 | |$@
     @@
     @
  _$ @
 (_)$@
     @@
     @
 ._$ @
 |_)$@
 |$  @@
     @
  _.$@
 (_|$@
   |$@@
    @
 ._$@
 |$ @
    @@
    @
  _$@
 _>$@
    @@
     @
 _|_$@
  |_$@
     @@
     @
     @
 |_|$@
     @@
    @
    @
 \\/$@
    @@
      @
      @
 \\/\\/$@
      @@
    @
    @
 ><$@
    @@
    @
    @
 \\/$@
 /$ @@
    @
 _$ @
 /_$@
    @@
  ,-$@
 _|$ @
  |$ @
  \`-$@@
 |$@
 |$@
 |$@
 |$@@
 -.$ @
  |_$@
  |$ @
 -'$ @@
 /\\/$@
     @
     @
     @@
 o  o$@
  /\\$ @
 /--\\$@
      @@
 o_o$@
 / \\$@
 \\_/$@
     @@
 o o$@
 | |$@
 |_|$@
     @@
 o o$@
  _.$@
 (_|$@
     @@
 o o$@
  _$ @
 (_)$@
     @@
 o o$@
     @
 |_|$@
     @@
  _$ @
 | )$@
 | )$@
 |$  @@
160  NO-BREAK SPACE
 $$@
 $$@
 $$@
 $$@@
161  INVERTED EXCLAMATION MARK
   @
 o$@
 |$@
   @@
162  CENT SIGN
     @
  |_$@
 (__$@
  |$ @@
163  POUND SIGN
    _$  @
  _/_\`$ @
   |___$@
        @@
164  CURRENCY SIGN
     @
 \`o'$@
 ' \`$@
     @@
165  YEN SIGN
       @
 _\\_/_$@
 --|--$@
       @@
166  BROKEN BAR
 |$@
 |$@
 |$@
 |$@@
167  SECTION SIGN
  _$@
 ($ @
 ()$@
 _)$@@
168  DIAERESIS
 o o$@
     @
     @
     @@
169  COPYRIGHT SIGN
  _$ @
 |C|$@
 \`-'$@
     @@
170  FEMININE ORDINAL INDICATOR
  _.$@
 (_|$@
 ---$@
     @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
    @
 //$@
 \\\\$@
    @@
172  NOT SIGN
     @
 __$ @
   |$@
     @@
173  SOFT HYPHEN
   @
 _$@
   @
   @@
174  REGISTERED SIGN
  _$ @
 |R|$@
 \`-'$@
     @@
175  MACRON
 __$@
    @
    @
    @@
176  DEGREE SIGN
 O$@
   @
   @
   @@
177  PLUS-MINUS SIGN
     @
 _|_$@
 _|_$@
     @@
178  SUPERSCRIPT TWO
 2$@
   @
   @
   @@
179  SUPERSCRIPT THREE
 3$@
   @
   @
   @@
180  ACUTE ACCENT
 /$@
   @
   @
   @@
181  MICRO SIGN
     @
     @
 |_|$@
 |$  @@
182  PILCROW SIGN
  __$ @
 (| |$@
  | |$@
      @@
183  MIDDLE DOT
   @
 o$@
   @
   @@
184  CEDILLA
   @
   @
   @
 S$@@
185  SUPERSCRIPT ONE
 1$@
   @
   @
   @@
186  MASCULINE ORDINAL INDICATOR
  _$ @
 (_)$@
 ---$@
     @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
    @
 \\\\$@
 //$@
    @@
188  VULGAR FRACTION ONE QUARTER
    @
 1/$@
 /4$@
    @@
189  VULGAR FRACTION ONE HALF
    @
 1/$@
 /2$@
    @@
190  VULGAR FRACTION THREE QUARTERS
    @
 3/$@
 /4$@
    @@
191  INVERTED QUESTION MARK
    @
  o$@
 (_$@
    @@
192  LATIN CAPITAL LETTER A WITH GRAVE
   \\$ @
  /\\$ @
 /--\\$@
      @@
193  LATIN CAPITAL LETTER A WITH ACUTE
  /$  @
  /\\$ @
 /--\\$@
      @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
  /\\$ @
  /\\$ @
 /--\\$@
      @@
195  LATIN CAPITAL LETTER A WITH TILDE
  /\\/$@
  /\\$ @
 /--\\$@
      @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
 o  o$@
  /\\$ @
 /--\\$@
      @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
   O$  @
  / \\$ @
 /---\\$@
       @@
198  LATIN CAPITAL LETTER AE
    _$@
  /|_$@
 /-|_$@
      @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
  _$@
 /$ @
 \\_$@
  S$@@
200  LATIN CAPITAL LETTER E WITH GRAVE
 \\_$@
 |_$@
 |_$@
    @@
201  LATIN CAPITAL LETTER E WITH ACUTE
  _/$@
 |_$ @
 |_$ @
     @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
  /\\$@
 |_$ @
 |_$ @
     @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
 o_o$@
 |_$ @
 |_$ @
     @@
204  LATIN CAPITAL LETTER I WITH GRAVE
 \\__$@
  |$ @
 _|_$@
     @@
205  LATIN CAPITAL LETTER I WITH ACUTE
 __/$@
  |$ @
 _|_$@
     @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
  /\\$@
 ___$@
 _|_$@
     @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
 o_o$@
  |$ @
 _|_$@
     @@
208  LATIN CAPITAL LETTER ETH
   _$ @
 _|_\\$@
  |_/$@
      @@
209  LATIN CAPITAL LETTER N WITH TILDE
  /\\/$@
 |\\ |$@
 | \\|$@
      @@
210  LATIN CAPITAL LETTER O WITH GRAVE
  \\$ @
 / \\$@
 \\_/$@
     @@
211  LATIN CAPITAL LETTER O WITH ACUTE
  /$ @
 / \\$@
 \\_/$@
     @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
  /\\$@
 / \\$@
 \\_/$@
     @@
213  LATIN CAPITAL LETTER O WITH TILDE
 /\\/$@
 / \\$@
 \\_/$@
     @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
 o_o$@
 / \\$@
 \\_/$@
     @@
215  MULTIPLICATION SIGN
   @
   @
 X$@
   @@
216  LATIN CAPITAL LETTER O WITH STROKE
  __$ @
 / /\\$@
 \\/_/$@
      @@
217  LATIN CAPITAL LETTER U WITH GRAVE
  \\$ @
 | |$@
 |_|$@
     @@
218  LATIN CAPITAL LETTER U WITH ACUTE
  /$ @
 | |$@
 |_|$@
     @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
  /\\$@
 | |$@
 |_|$@
     @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
 o o$@
 | |$@
 |_|$@
     @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
  /$ @
 \\_/$@
  |$ @
     @@
222  LATIN CAPITAL LETTER THORN
 |_$ @
 |_)$@
 |$  @
     @@
223  LATIN SMALL LETTER SHARP S
  _$ @
 | )$@
 | )$@
 |$  @@
224  LATIN SMALL LETTER A WITH GRAVE
  \\$ @
  _.$@
 (_|$@
     @@
225  LATIN SMALL LETTER A WITH ACUTE
  /$ @
  _.$@
 (_|$@
     @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
  /\\$@
  _.$@
 (_|$@
     @@
227  LATIN SMALL LETTER A WITH TILDE
 /\\/$@
  _.$@
 (_|$@
     @@
228  LATIN SMALL LETTER A WITH DIAERESIS
 o o$@
  _.$@
 (_|$@
     @@
229  LATIN SMALL LETTER A WITH RING ABOVE
  O$ @
  _.$@
 (_|$@
     @@
230  LATIN SMALL LETTER AE
       @
  ___$ @
 (_|/_$@
       @@
231  LATIN SMALL LETTER C WITH CEDILLA
    @
  _$@
 (_$@
  S$@@
232  LATIN SMALL LETTER E WITH GRAVE
  \\$ @
  _$ @
 (/_$@
     @@
233  LATIN SMALL LETTER E WITH ACUTE
  /$ @
  _$ @
 (/_$@
     @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
  /\\$@
  _$ @
 (/_$@
     @@
235  LATIN SMALL LETTER E WITH DIAERESIS
 o o$@
  _$ @
 (/_$@
     @@
236  LATIN SMALL LETTER I WITH GRAVE
 \\$@
   @
 |$@
   @@
237  LATIN SMALL LETTER I WITH ACUTE
 /$@
   @
 |$@
   @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
 /\\$@
    @
 |$ @
    @@
239  LATIN SMALL LETTER I WITH DIAERESIS
 o o$@
     @
  |$ @
     @@
240  LATIN SMALL LETTER ETH
 X$  @
  \\$ @
 (_|$@
     @@
241  LATIN SMALL LETTER N WITH TILDE
 /\\/$@
 ._$ @
 | |$@
     @@
242  LATIN SMALL LETTER O WITH GRAVE
  \\$ @
  _$ @
 (_)$@
     @@
243  LATIN SMALL LETTER O WITH ACUTE
  /$ @
  _$ @
 (_)$@
     @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
  /\\$@
  _$ @
 (_)$@
     @@
245  LATIN SMALL LETTER O WITH TILDE
 /\\/$@
  _$ @
 (_)$@
     @@
246  LATIN SMALL LETTER O WITH DIAERESIS
 o o$@
  _$ @
 (_)$@
     @@
247  DIVISION SIGN
  o$ @
 ---$@
  o$ @
     @@
248  LATIN SMALL LETTER O WITH STROKE
     @
  _$ @
 (/)$@
     @@
249  LATIN SMALL LETTER U WITH GRAVE
  \\$ @
     @
 |_|$@
     @@
250  LATIN SMALL LETTER U WITH ACUTE
  /$ @
     @
 |_|$@
     @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
  /\\$@
     @
 |_|$@
     @@
252  LATIN SMALL LETTER U WITH DIAERESIS
 o o$@
     @
 |_|$@
     @@
253  LATIN SMALL LETTER Y WITH ACUTE
  /$@
    @
 \\/$@
 /$ @@
254  LATIN SMALL LETTER THORN
     @
 |_$ @
 |_)$@
 |$  @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
 oo$@
    @
 \\/$@
 /$ @@
`}});var Pi=f(()=>{var vh=Lt(),Fh=Bi();for(let[e,n]of Object.entries(Fh))vh.parseFont(e,n)});var H=f((RD,Wi)=>{"use strict";var{FORCE_COLOR:$h,NODE_DISABLE_COLORS:xh,TERM:Nh}=process.env,M={enabled:!xh&&Nh!=="dumb"&&$h!=="0",reset:B(0,0),bold:B(1,22),dim:B(2,22),italic:B(3,23),underline:B(4,24),inverse:B(7,27),hidden:B(8,28),strikethrough:B(9,29),black:B(30,39),red:B(31,39),green:B(32,39),yellow:B(33,39),blue:B(34,39),magenta:B(35,39),cyan:B(36,39),white:B(37,39),gray:B(90,39),grey:B(90,39),bgBlack:B(40,49),bgRed:B(41,49),bgGreen:B(42,49),bgYellow:B(43,49),bgBlue:B(44,49),bgMagenta:B(45,49),bgCyan:B(46,49),bgWhite:B(47,49)};function Hi(e,n){let t=0,r,i="",s="";for(;t<e.length;t++)r=e[t],i+=r.open,s+=r.close,n.includes(r.close)&&(n=n.replace(r.rgx,r.close+r.open));return i+n+s}function Mh(e,n){let t={has:e,keys:n};return t.reset=M.reset.bind(t),t.bold=M.bold.bind(t),t.dim=M.dim.bind(t),t.italic=M.italic.bind(t),t.underline=M.underline.bind(t),t.inverse=M.inverse.bind(t),t.hidden=M.hidden.bind(t),t.strikethrough=M.strikethrough.bind(t),t.black=M.black.bind(t),t.red=M.red.bind(t),t.green=M.green.bind(t),t.yellow=M.yellow.bind(t),t.blue=M.blue.bind(t),t.magenta=M.magenta.bind(t),t.cyan=M.cyan.bind(t),t.white=M.white.bind(t),t.gray=M.gray.bind(t),t.grey=M.grey.bind(t),t.bgBlack=M.bgBlack.bind(t),t.bgRed=M.bgRed.bind(t),t.bgGreen=M.bgGreen.bind(t),t.bgYellow=M.bgYellow.bind(t),t.bgBlue=M.bgBlue.bind(t),t.bgMagenta=M.bgMagenta.bind(t),t.bgCyan=M.bgCyan.bind(t),t.bgWhite=M.bgWhite.bind(t),t}function B(e,n){let t={open:`\x1B[${e}m`,close:`\x1B[${n}m`,rgx:new RegExp(`\\x1b\\[${n}m`,"g")};return function(r){return this!==void 0&&this.has!==void 0?(this.has.includes(e)||(this.has.push(e),this.keys.push(t)),r===void 0?this:M.enabled?Hi(this.keys,r+""):r+""):r===void 0?Mh([e],[t]):M.enabled?Hi([t],r+""):r+""}}Wi.exports=M});var qi=f((SD,ki)=>{"use strict";ki.exports=(e,n)=>{if(!(e.meta&&e.name!=="escape")){if(e.ctrl){if(e.name==="a")return"first";if(e.name==="c"||e.name==="d")return"abort";if(e.name==="e")return"last";if(e.name==="g")return"reset"}if(n){if(e.name==="j")return"down";if(e.name==="k")return"up"}return e.name==="return"||e.name==="enter"?"submit":e.name==="backspace"?"delete":e.name==="delete"?"deleteForward":e.name==="abort"?"abort":e.name==="escape"?"exit":e.name==="tab"?"next":e.name==="pagedown"?"nextPage":e.name==="pageup"?"prevPage":e.name==="home"?"home":e.name==="end"?"end":e.name==="up"?"up":e.name==="down"?"down":e.name==="right"?"right":e.name==="left"?"left":!1}}});var Fe=f((vD,Ui)=>{"use strict";Ui.exports=e=>{let n=["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)","(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PRZcf-ntqry=><~]))"].join("|"),t=new RegExp(n,"g");return typeof e=="string"?e.replace(t,""):e}});var W=f((FD,ji)=>{"use strict";var At={to(e,n){return n?`\x1B[${n+1};${e+1}H`:`\x1B[${e+1}G`},move(e,n){let t="";return e<0?t+=`\x1B[${-e}D`:e>0&&(t+=`\x1B[${e}C`),n<0?t+=`\x1B[${-n}A`:n>0&&(t+=`\x1B[${n}B`),t},up:(e=1)=>`\x1B[${e}A`,down:(e=1)=>`\x1B[${e}B`,forward:(e=1)=>`\x1B[${e}C`,backward:(e=1)=>`\x1B[${e}D`,nextLine:(e=1)=>"\x1B[E".repeat(e),prevLine:(e=1)=>"\x1B[F".repeat(e),left:"\x1B[G",hide:"\x1B[?25l",show:"\x1B[?25h",save:"\x1B7",restore:"\x1B8"},Oh={up:(e=1)=>"\x1B[S".repeat(e),down:(e=1)=>"\x1B[T".repeat(e)},Bh={screen:"\x1B[2J",up:(e=1)=>"\x1B[1J".repeat(e),down:(e=1)=>"\x1B[J".repeat(e),line:"\x1B[2K",lineEnd:"\x1B[K",lineStart:"\x1B[1K",lines(e){let n="";for(let t=0;t<e;t++)n+=this.line+(t<e-1?At.up():"");return e&&(n+=At.left),n}};ji.exports={cursor:At,scroll:Oh,erase:Bh,beep:"\x07"}});var Xi=f(($D,Ki)=>{"use strict";function Ph(e,n){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=Hh(e))||n&&e&&typeof e.length=="number"){t&&(e=t);var r=0,i=function(){};return{s:i,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(h){throw h},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var s=!0,o=!1,u;return{s:function(){t=t.call(e)},n:function(){var h=t.next();return s=h.done,h},e:function(h){o=!0,u=h},f:function(){try{!s&&t.return!=null&&t.return()}finally{if(o)throw u}}}}function Hh(e,n){if(e){if(typeof e=="string")return Gi(e,n);var t=Object.prototype.toString.call(e).slice(8,-1);if(t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set")return Array.from(e);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Gi(e,n)}}function Gi(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=new Array(n);t<n;t++)r[t]=e[t];return r}var Wh=Fe(),Yi=W(),Vi=Yi.erase,kh=Yi.cursor,qh=e=>[...Wh(e)].length;Ki.exports=function(e,n){if(!n)return Vi.line+kh.to(0);let t=0,r=e.split(/\r?\n/);var i=Ph(r),s;try{for(i.s();!(s=i.n()).done;){let o=s.value;t+=1+Math.floor(Math.max(qh(o)-1,0)/n)}}catch(o){i.e(o)}finally{i.f()}return Vi.lines(t)}});var It=f((xD,zi)=>{"use strict";var ue={arrowUp:"\u2191",arrowDown:"\u2193",arrowLeft:"\u2190",arrowRight:"\u2192",radioOn:"\u25C9",radioOff:"\u25EF",tick:"\u2714",cross:"\u2716",ellipsis:"\u2026",pointerSmall:"\u203A",line:"\u2500",pointer:"\u276F"},Uh={arrowUp:ue.arrowUp,arrowDown:ue.arrowDown,arrowLeft:ue.arrowLeft,arrowRight:ue.arrowRight,radioOn:"(*)",radioOff:"( )",tick:"\u221A",cross:"\xD7",ellipsis:"...",pointerSmall:"\xBB",line:"\u2500",pointer:">"},jh=process.platform==="win32"?Uh:ue;zi.exports=jh});var Zi=f((ND,Ji)=>{"use strict";var Kn=H(),On=It(),Ct=Object.freeze({password:{scale:1,render:e=>"*".repeat(e.length)},emoji:{scale:2,render:e=>"\u{1F603}".repeat(e.length)},invisible:{scale:0,render:e=>""},default:{scale:1,render:e=>`${e}`}}),Gh=e=>Ct[e]||Ct.default,le=Object.freeze({aborted:Kn.red(On.cross),done:Kn.green(On.tick),exited:Kn.yellow(On.cross),default:Kn.cyan("?")}),Vh=(e,n,t)=>n?le.aborted:t?le.exited:e?le.done:le.default,Yh=e=>Kn.gray(e?On.ellipsis:On.pointerSmall),Kh=(e,n)=>Kn.gray(e?n?On.pointerSmall:"+":On.line);Ji.exports={styles:Ct,render:Gh,symbols:le,symbol:Vh,delimiter:Yh,item:Kh}});var ns=f((MD,Qi)=>{"use strict";var Xh=Fe();Qi.exports=function(e,n){let t=String(Xh(e)||"").split(/\r?\n/);return n?t.map(r=>Math.ceil(r.length/n)).reduce((r,i)=>r+i):t.length}});var ts=f((OD,es)=>{"use strict";es.exports=(e,n={})=>{let t=Number.isSafeInteger(parseInt(n.margin))?new Array(parseInt(n.margin)).fill(" ").join(""):n.margin||"",r=n.width;return(e||"").split(/\r?\n/g).map(i=>i.split(/\s+/g).reduce((s,o)=>(o.length+t.length>=r||s[s.length-1].length+o.length+1<r?s[s.length-1]+=` ${o}`:s.push(`${t}${o}`),s),[t]).join(`
`)).join(`
`)}});var is=f((BD,rs)=>{"use strict";rs.exports=(e,n,t)=>{t=t||n;let r=Math.min(n-t,e-Math.floor(t/2));r<0&&(r=0);let i=Math.min(r+t,n);return{startIndex:r,endIndex:i}}});var ln=f((PD,ss)=>{"use strict";ss.exports={action:qi(),clear:Xi(),style:Zi(),strip:Fe(),figures:It(),lines:ns(),wrap:ts(),entriesToDisplay:is()}});var gn=f((HD,ls)=>{"use strict";var os=require("readline"),zh=ln(),Jh=zh.action,Zh=require("events"),us=W(),Qh=us.beep,n_=us.cursor,e_=H(),bt=class extends Zh{constructor(n={}){super(),this.firstRender=!0,this.in=n.stdin||process.stdin,this.out=n.stdout||process.stdout,this.onRender=(n.onRender||(()=>{})).bind(this);let t=os.createInterface({input:this.in,escapeCodeTimeout:50});os.emitKeypressEvents(this.in,t),this.in.isTTY&&this.in.setRawMode(!0);let r=["SelectPrompt","MultiselectPrompt"].indexOf(this.constructor.name)>-1,i=(s,o)=>{let u=Jh(o,r);u===!1?this._&&this._(s,o):typeof this[u]=="function"?this[u](o):this.bell()};this.close=()=>{this.out.write(n_.show),this.in.removeListener("keypress",i),this.in.isTTY&&this.in.setRawMode(!1),t.close(),this.emit(this.aborted?"abort":this.exited?"exit":"submit",this.value),this.closed=!0},this.in.on("keypress",i)}fire(){this.emit("state",{value:this.value,aborted:!!this.aborted,exited:!!this.exited})}bell(){this.out.write(Qh)}render(){this.onRender(e_),this.firstRender&&(this.firstRender=!1)}};ls.exports=bt});var ds=f((WD,cs)=>{"use strict";function as(e,n,t,r,i,s,o){try{var u=e[s](o),a=u.value}catch(h){t(h);return}u.done?n(a):Promise.resolve(a).then(r,i)}function hs(e){return function(){var n=this,t=arguments;return new Promise(function(r,i){var s=e.apply(n,t);function o(a){as(s,r,i,o,u,"next",a)}function u(a){as(s,r,i,o,u,"throw",a)}o(void 0)})}}var $e=H(),t_=gn(),_s=W(),r_=_s.erase,ae=_s.cursor,xe=ln(),yt=xe.style,wt=xe.clear,i_=xe.lines,s_=xe.figures,Rt=class extends t_{constructor(n={}){super(n),this.transform=yt.render(n.style),this.scale=this.transform.scale,this.msg=n.message,this.initial=n.initial||"",this.validator=n.validate||(()=>!0),this.value="",this.errorMsg=n.error||"Please Enter A Valid Value",this.cursor=+!!this.initial,this.cursorOffset=0,this.clear=wt("",this.out.columns),this.render()}set value(n){!n&&this.initial?(this.placeholder=!0,this.rendered=$e.gray(this.transform.render(this.initial))):(this.placeholder=!1,this.rendered=this.transform.render(n)),this._value=n,this.fire()}get value(){return this._value}reset(){this.value="",this.cursor=+!!this.initial,this.cursorOffset=0,this.fire(),this.render()}exit(){this.abort()}abort(){this.value=this.value||this.initial,this.done=this.aborted=!0,this.error=!1,this.red=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}validate(){var n=this;return hs(function*(){let t=yield n.validator(n.value);typeof t=="string"&&(n.errorMsg=t,t=!1),n.error=!t})()}submit(){var n=this;return hs(function*(){if(n.value=n.value||n.initial,n.cursorOffset=0,n.cursor=n.rendered.length,yield n.validate(),n.error){n.red=!0,n.fire(),n.render();return}n.done=!0,n.aborted=!1,n.fire(),n.render(),n.out.write(`
`),n.close()})()}next(){if(!this.placeholder)return this.bell();this.value=this.initial,this.cursor=this.rendered.length,this.fire(),this.render()}moveCursor(n){this.placeholder||(this.cursor=this.cursor+n,this.cursorOffset+=n)}_(n,t){let r=this.value.slice(0,this.cursor),i=this.value.slice(this.cursor);this.value=`${r}${n}${i}`,this.red=!1,this.cursor=this.placeholder?0:r.length+1,this.render()}delete(){if(this.isCursorAtStart())return this.bell();let n=this.value.slice(0,this.cursor-1),t=this.value.slice(this.cursor);this.value=`${n}${t}`,this.red=!1,this.isCursorAtStart()?this.cursorOffset=0:(this.cursorOffset++,this.moveCursor(-1)),this.render()}deleteForward(){if(this.cursor*this.scale>=this.rendered.length||this.placeholder)return this.bell();let n=this.value.slice(0,this.cursor),t=this.value.slice(this.cursor+1);this.value=`${n}${t}`,this.red=!1,this.isCursorAtEnd()?this.cursorOffset=0:this.cursorOffset++,this.render()}first(){this.cursor=0,this.render()}last(){this.cursor=this.value.length,this.render()}left(){if(this.cursor<=0||this.placeholder)return this.bell();this.moveCursor(-1),this.render()}right(){if(this.cursor*this.scale>=this.rendered.length||this.placeholder)return this.bell();this.moveCursor(1),this.render()}isCursorAtStart(){return this.cursor===0||this.placeholder&&this.cursor===1}isCursorAtEnd(){return this.cursor===this.rendered.length||this.placeholder&&this.cursor===this.rendered.length+1}render(){this.closed||(this.firstRender||(this.outputError&&this.out.write(ae.down(i_(this.outputError,this.out.columns)-1)+wt(this.outputError,this.out.columns)),this.out.write(wt(this.outputText,this.out.columns))),super.render(),this.outputError="",this.outputText=[yt.symbol(this.done,this.aborted),$e.bold(this.msg),yt.delimiter(this.done),this.red?$e.red(this.rendered):this.rendered].join(" "),this.error&&(this.outputError+=this.errorMsg.split(`
`).reduce((n,t,r)=>n+`
${r?" ":s_.pointerSmall} ${$e.red().italic(t)}`,"")),this.out.write(r_.line+ae.to(0)+this.outputText+ae.save+this.outputError+ae.restore+ae.move(this.cursorOffset,0)))}};cs.exports=Rt});var ps=f((kD,Ts)=>{"use strict";var En=H(),o_=gn(),he=ln(),fs=he.style,Ds=he.clear,Ne=he.figures,u_=he.wrap,l_=he.entriesToDisplay,a_=W(),h_=a_.cursor,St=class extends o_{constructor(n={}){super(n),this.msg=n.message,this.hint=n.hint||"- Use arrow-keys. Return to submit.",this.warn=n.warn||"- This option is disabled",this.cursor=n.initial||0,this.choices=n.choices.map((t,r)=>(typeof t=="string"&&(t={title:t,value:r}),{title:t&&(t.title||t.value||t),value:t&&(t.value===void 0?r:t.value),description:t&&t.description,selected:t&&t.selected,disabled:t&&t.disabled})),this.optionsPerPage=n.optionsPerPage||10,this.value=(this.choices[this.cursor]||{}).value,this.clear=Ds("",this.out.columns),this.render()}moveCursor(n){this.cursor=n,this.value=this.choices[n].value,this.fire()}reset(){this.moveCursor(0),this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.selection.disabled?this.bell():(this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}first(){this.moveCursor(0),this.render()}last(){this.moveCursor(this.choices.length-1),this.render()}up(){this.cursor===0?this.moveCursor(this.choices.length-1):this.moveCursor(this.cursor-1),this.render()}down(){this.cursor===this.choices.length-1?this.moveCursor(0):this.moveCursor(this.cursor+1),this.render()}next(){this.moveCursor((this.cursor+1)%this.choices.length),this.render()}_(n,t){if(n===" ")return this.submit()}get selection(){return this.choices[this.cursor]}render(){if(this.closed)return;this.firstRender?this.out.write(h_.hide):this.out.write(Ds(this.outputText,this.out.columns)),super.render();let n=l_(this.cursor,this.choices.length,this.optionsPerPage),t=n.startIndex,r=n.endIndex;if(this.outputText=[fs.symbol(this.done,this.aborted),En.bold(this.msg),fs.delimiter(!1),this.done?this.selection.title:this.selection.disabled?En.yellow(this.warn):En.gray(this.hint)].join(" "),!this.done){this.outputText+=`
`;for(let i=t;i<r;i++){let s,o,u="",a=this.choices[i];i===t&&t>0?o=Ne.arrowUp:i===r-1&&r<this.choices.length?o=Ne.arrowDown:o=" ",a.disabled?(s=this.cursor===i?En.gray().underline(a.title):En.strikethrough().gray(a.title),o=(this.cursor===i?En.bold().gray(Ne.pointer)+" ":"  ")+o):(s=this.cursor===i?En.cyan().underline(a.title):a.title,o=(this.cursor===i?En.cyan(Ne.pointer)+" ":"  ")+o,a.description&&this.cursor===i&&(u=` - ${a.description}`,(o.length+s.length+u.length>=this.out.columns||a.description.split(/\r?\n/).length>1)&&(u=`
`+u_(a.description,{margin:3,width:this.out.columns})))),this.outputText+=`${o} ${s}${En.gray(u)}
`}}this.out.write(this.outputText)}};Ts.exports=St});var Is=f((qD,As)=>{"use strict";var Me=H(),__=gn(),ms=ln(),gs=ms.style,c_=ms.clear,Ls=W(),Es=Ls.cursor,d_=Ls.erase,vt=class extends __{constructor(n={}){super(n),this.msg=n.message,this.value=!!n.initial,this.active=n.active||"on",this.inactive=n.inactive||"off",this.initialValue=this.value,this.render()}reset(){this.value=this.initialValue,this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}deactivate(){if(this.value===!1)return this.bell();this.value=!1,this.render()}activate(){if(this.value===!0)return this.bell();this.value=!0,this.render()}delete(){this.deactivate()}left(){this.deactivate()}right(){this.activate()}down(){this.deactivate()}up(){this.activate()}next(){this.value=!this.value,this.fire(),this.render()}_(n,t){if(n===" ")this.value=!this.value;else if(n==="1")this.value=!0;else if(n==="0")this.value=!1;else return this.bell();this.render()}render(){this.closed||(this.firstRender?this.out.write(Es.hide):this.out.write(c_(this.outputText,this.out.columns)),super.render(),this.outputText=[gs.symbol(this.done,this.aborted),Me.bold(this.msg),gs.delimiter(this.done),this.value?this.inactive:Me.cyan().underline(this.inactive),Me.gray("/"),this.value?Me.cyan().underline(this.active):this.active].join(" "),this.out.write(d_.line+Es.to(0)+this.outputText))}};As.exports=vt});var _n=f((UD,Cs)=>{"use strict";var Ft=class e{constructor({token:n,date:t,parts:r,locales:i}){this.token=n,this.date=t||new Date,this.parts=r||[this],this.locales=i||{}}up(){}down(){}next(){let n=this.parts.indexOf(this);return this.parts.find((t,r)=>r>n&&t instanceof e)}setTo(n){}prev(){let n=[].concat(this.parts).reverse(),t=n.indexOf(this);return n.find((r,i)=>i>t&&r instanceof e)}toString(){return String(this.date)}};Cs.exports=Ft});var ys=f((jD,bs)=>{"use strict";var f_=_n(),$t=class extends f_{constructor(n={}){super(n)}up(){this.date.setHours((this.date.getHours()+12)%24)}down(){this.up()}toString(){let n=this.date.getHours()>12?"pm":"am";return/\A/.test(this.token)?n.toUpperCase():n}};bs.exports=$t});var Rs=f((GD,ws)=>{"use strict";var D_=_n(),T_=e=>(e=e%10,e===1?"st":e===2?"nd":e===3?"rd":"th"),xt=class extends D_{constructor(n={}){super(n)}up(){this.date.setDate(this.date.getDate()+1)}down(){this.date.setDate(this.date.getDate()-1)}setTo(n){this.date.setDate(parseInt(n.substr(-2)))}toString(){let n=this.date.getDate(),t=this.date.getDay();return this.token==="DD"?String(n).padStart(2,"0"):this.token==="Do"?n+T_(n):this.token==="d"?t+1:this.token==="ddd"?this.locales.weekdaysShort[t]:this.token==="dddd"?this.locales.weekdays[t]:n}};ws.exports=xt});var vs=f((VD,Ss)=>{"use strict";var p_=_n(),Nt=class extends p_{constructor(n={}){super(n)}up(){this.date.setHours(this.date.getHours()+1)}down(){this.date.setHours(this.date.getHours()-1)}setTo(n){this.date.setHours(parseInt(n.substr(-2)))}toString(){let n=this.date.getHours();return/h/.test(this.token)&&(n=n%12||12),this.token.length>1?String(n).padStart(2,"0"):n}};Ss.exports=Nt});var $s=f((YD,Fs)=>{"use strict";var g_=_n(),Mt=class extends g_{constructor(n={}){super(n)}up(){this.date.setMilliseconds(this.date.getMilliseconds()+1)}down(){this.date.setMilliseconds(this.date.getMilliseconds()-1)}setTo(n){this.date.setMilliseconds(parseInt(n.substr(-this.token.length)))}toString(){return String(this.date.getMilliseconds()).padStart(4,"0").substr(0,this.token.length)}};Fs.exports=Mt});var Ns=f((KD,xs)=>{"use strict";var E_=_n(),Ot=class extends E_{constructor(n={}){super(n)}up(){this.date.setMinutes(this.date.getMinutes()+1)}down(){this.date.setMinutes(this.date.getMinutes()-1)}setTo(n){this.date.setMinutes(parseInt(n.substr(-2)))}toString(){let n=this.date.getMinutes();return this.token.length>1?String(n).padStart(2,"0"):n}};xs.exports=Ot});var Os=f((XD,Ms)=>{"use strict";var m_=_n(),Bt=class extends m_{constructor(n={}){super(n)}up(){this.date.setMonth(this.date.getMonth()+1)}down(){this.date.setMonth(this.date.getMonth()-1)}setTo(n){n=parseInt(n.substr(-2))-1,this.date.setMonth(n<0?0:n)}toString(){let n=this.date.getMonth(),t=this.token.length;return t===2?String(n+1).padStart(2,"0"):t===3?this.locales.monthsShort[n]:t===4?this.locales.months[n]:String(n+1)}};Ms.exports=Bt});var Ps=f((zD,Bs)=>{"use strict";var L_=_n(),Pt=class extends L_{constructor(n={}){super(n)}up(){this.date.setSeconds(this.date.getSeconds()+1)}down(){this.date.setSeconds(this.date.getSeconds()-1)}setTo(n){this.date.setSeconds(parseInt(n.substr(-2)))}toString(){let n=this.date.getSeconds();return this.token.length>1?String(n).padStart(2,"0"):n}};Bs.exports=Pt});var Ws=f((JD,Hs)=>{"use strict";var A_=_n(),Ht=class extends A_{constructor(n={}){super(n)}up(){this.date.setFullYear(this.date.getFullYear()+1)}down(){this.date.setFullYear(this.date.getFullYear()-1)}setTo(n){this.date.setFullYear(n.substr(-4))}toString(){let n=String(this.date.getFullYear()).padStart(4,"0");return this.token.length===2?n.substr(-2):n}};Hs.exports=Ht});var qs=f((ZD,ks)=>{"use strict";ks.exports={DatePart:_n(),Meridiem:ys(),Day:Rs(),Hours:vs(),Milliseconds:$s(),Minutes:Ns(),Month:Os(),Seconds:Ps(),Year:Ws()}});var Zs=f((QD,Js)=>{"use strict";function Us(e,n,t,r,i,s,o){try{var u=e[s](o),a=u.value}catch(h){t(h);return}u.done?n(a):Promise.resolve(a).then(r,i)}function js(e){return function(){var n=this,t=arguments;return new Promise(function(r,i){var s=e.apply(n,t);function o(a){Us(s,r,i,o,u,"next",a)}function u(a){Us(s,r,i,o,u,"throw",a)}o(void 0)})}}var Wt=H(),I_=gn(),qt=ln(),Gs=qt.style,Vs=qt.clear,C_=qt.figures,zs=W(),b_=zs.erase,Ys=zs.cursor,mn=qs(),Ks=mn.DatePart,y_=mn.Meridiem,w_=mn.Day,R_=mn.Hours,S_=mn.Milliseconds,v_=mn.Minutes,F_=mn.Month,$_=mn.Seconds,x_=mn.Year,N_=/\\(.)|"((?:\\["\\]|[^"])+)"|(D[Do]?|d{3,4}|d)|(M{1,4})|(YY(?:YY)?)|([aA])|([Hh]{1,2})|(m{1,2})|(s{1,2})|(S{1,4})|./g,Xs={1:({token:e})=>e.replace(/\\(.)/g,"$1"),2:e=>new w_(e),3:e=>new F_(e),4:e=>new x_(e),5:e=>new y_(e),6:e=>new R_(e),7:e=>new v_(e),8:e=>new $_(e),9:e=>new S_(e)},M_={months:"January,February,March,April,May,June,July,August,September,October,November,December".split(","),monthsShort:"Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec".split(","),weekdays:"Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday".split(","),weekdaysShort:"Sun,Mon,Tue,Wed,Thu,Fri,Sat".split(",")},kt=class extends I_{constructor(n={}){super(n),this.msg=n.message,this.cursor=0,this.typed="",this.locales=Object.assign(M_,n.locales),this._date=n.initial||new Date,this.errorMsg=n.error||"Please Enter A Valid Value",this.validator=n.validate||(()=>!0),this.mask=n.mask||"YYYY-MM-DD HH:mm:ss",this.clear=Vs("",this.out.columns),this.render()}get value(){return this.date}get date(){return this._date}set date(n){n&&this._date.setTime(n.getTime())}set mask(n){let t;for(this.parts=[];t=N_.exec(n);){let i=t.shift(),s=t.findIndex(o=>o!=null);this.parts.push(s in Xs?Xs[s]({token:t[s]||i,date:this.date,parts:this.parts,locales:this.locales}):t[s]||i)}let r=this.parts.reduce((i,s)=>(typeof s=="string"&&typeof i[i.length-1]=="string"?i[i.length-1]+=s:i.push(s),i),[]);this.parts.splice(0),this.parts.push(...r),this.reset()}moveCursor(n){this.typed="",this.cursor=n,this.fire()}reset(){this.moveCursor(this.parts.findIndex(n=>n instanceof Ks)),this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}validate(){var n=this;return js(function*(){let t=yield n.validator(n.value);typeof t=="string"&&(n.errorMsg=t,t=!1),n.error=!t})()}submit(){var n=this;return js(function*(){if(yield n.validate(),n.error){n.color="red",n.fire(),n.render();return}n.done=!0,n.aborted=!1,n.fire(),n.render(),n.out.write(`
`),n.close()})()}up(){this.typed="",this.parts[this.cursor].up(),this.render()}down(){this.typed="",this.parts[this.cursor].down(),this.render()}left(){let n=this.parts[this.cursor].prev();if(n==null)return this.bell();this.moveCursor(this.parts.indexOf(n)),this.render()}right(){let n=this.parts[this.cursor].next();if(n==null)return this.bell();this.moveCursor(this.parts.indexOf(n)),this.render()}next(){let n=this.parts[this.cursor].next();this.moveCursor(n?this.parts.indexOf(n):this.parts.findIndex(t=>t instanceof Ks)),this.render()}_(n){/\d/.test(n)&&(this.typed+=n,this.parts[this.cursor].setTo(this.typed),this.render())}render(){this.closed||(this.firstRender?this.out.write(Ys.hide):this.out.write(Vs(this.outputText,this.out.columns)),super.render(),this.outputText=[Gs.symbol(this.done,this.aborted),Wt.bold(this.msg),Gs.delimiter(!1),this.parts.reduce((n,t,r)=>n.concat(r===this.cursor&&!this.done?Wt.cyan().underline(t.toString()):t),[]).join("")].join(" "),this.error&&(this.outputText+=this.errorMsg.split(`
`).reduce((n,t,r)=>n+`
${r?" ":C_.pointerSmall} ${Wt.red().italic(t)}`,"")),this.out.write(b_.line+Ys.to(0)+this.outputText))}};Js.exports=kt});var so=f((n0,io)=>{"use strict";function Qs(e,n,t,r,i,s,o){try{var u=e[s](o),a=u.value}catch(h){t(h);return}u.done?n(a):Promise.resolve(a).then(r,i)}function no(e){return function(){var n=this,t=arguments;return new Promise(function(r,i){var s=e.apply(n,t);function o(a){Qs(s,r,i,o,u,"next",a)}function u(a){Qs(s,r,i,o,u,"throw",a)}o(void 0)})}}var Oe=H(),O_=gn(),ro=W(),Be=ro.cursor,B_=ro.erase,Pe=ln(),Ut=Pe.style,P_=Pe.figures,eo=Pe.clear,H_=Pe.lines,W_=/[0-9]/,jt=e=>e!==void 0,to=(e,n)=>{let t=Math.pow(10,n);return Math.round(e*t)/t},Gt=class extends O_{constructor(n={}){super(n),this.transform=Ut.render(n.style),this.msg=n.message,this.initial=jt(n.initial)?n.initial:"",this.float=!!n.float,this.round=n.round||2,this.inc=n.increment||1,this.min=jt(n.min)?n.min:-1/0,this.max=jt(n.max)?n.max:1/0,this.errorMsg=n.error||"Please Enter A Valid Value",this.validator=n.validate||(()=>!0),this.color="cyan",this.value="",this.typed="",this.lastHit=0,this.render()}set value(n){!n&&n!==0?(this.placeholder=!0,this.rendered=Oe.gray(this.transform.render(`${this.initial}`)),this._value=""):(this.placeholder=!1,this.rendered=this.transform.render(`${to(n,this.round)}`),this._value=to(n,this.round)),this.fire()}get value(){return this._value}parse(n){return this.float?parseFloat(n):parseInt(n)}valid(n){return n==="-"||n==="."&&this.float||W_.test(n)}reset(){this.typed="",this.value="",this.fire(),this.render()}exit(){this.abort()}abort(){let n=this.value;this.value=n!==""?n:this.initial,this.done=this.aborted=!0,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}validate(){var n=this;return no(function*(){let t=yield n.validator(n.value);typeof t=="string"&&(n.errorMsg=t,t=!1),n.error=!t})()}submit(){var n=this;return no(function*(){if(yield n.validate(),n.error){n.color="red",n.fire(),n.render();return}let t=n.value;n.value=t!==""?t:n.initial,n.done=!0,n.aborted=!1,n.error=!1,n.fire(),n.render(),n.out.write(`
`),n.close()})()}up(){if(this.typed="",this.value===""&&(this.value=this.min-this.inc),this.value>=this.max)return this.bell();this.value+=this.inc,this.color="cyan",this.fire(),this.render()}down(){if(this.typed="",this.value===""&&(this.value=this.min+this.inc),this.value<=this.min)return this.bell();this.value-=this.inc,this.color="cyan",this.fire(),this.render()}delete(){let n=this.value.toString();if(n.length===0)return this.bell();this.value=this.parse(n=n.slice(0,-1))||"",this.value!==""&&this.value<this.min&&(this.value=this.min),this.color="cyan",this.fire(),this.render()}next(){this.value=this.initial,this.fire(),this.render()}_(n,t){if(!this.valid(n))return this.bell();let r=Date.now();if(r-this.lastHit>1e3&&(this.typed=""),this.typed+=n,this.lastHit=r,this.color="cyan",n===".")return this.fire();this.value=Math.min(this.parse(this.typed),this.max),this.value>this.max&&(this.value=this.max),this.value<this.min&&(this.value=this.min),this.fire(),this.render()}render(){this.closed||(this.firstRender||(this.outputError&&this.out.write(Be.down(H_(this.outputError,this.out.columns)-1)+eo(this.outputError,this.out.columns)),this.out.write(eo(this.outputText,this.out.columns))),super.render(),this.outputError="",this.outputText=[Ut.symbol(this.done,this.aborted),Oe.bold(this.msg),Ut.delimiter(this.done),!this.done||!this.done&&!this.placeholder?Oe[this.color]().underline(this.rendered):this.rendered].join(" "),this.error&&(this.outputError+=this.errorMsg.split(`
`).reduce((n,t,r)=>n+`
${r?" ":P_.pointerSmall} ${Oe.red().italic(t)}`,"")),this.out.write(B_.line+Be.to(0)+this.outputText+Be.save+this.outputError+Be.restore))}};io.exports=Gt});var Yt=f((e0,lo)=>{"use strict";var cn=H(),k_=W(),q_=k_.cursor,U_=gn(),_e=ln(),oo=_e.clear,wn=_e.figures,uo=_e.style,j_=_e.wrap,G_=_e.entriesToDisplay,Vt=class extends U_{constructor(n={}){super(n),this.msg=n.message,this.cursor=n.cursor||0,this.scrollIndex=n.cursor||0,this.hint=n.hint||"",this.warn=n.warn||"- This option is disabled -",this.minSelected=n.min,this.showMinError=!1,this.maxChoices=n.max,this.instructions=n.instructions,this.optionsPerPage=n.optionsPerPage||10,this.value=n.choices.map((t,r)=>(typeof t=="string"&&(t={title:t,value:r}),{title:t&&(t.title||t.value||t),description:t&&t.description,value:t&&(t.value===void 0?r:t.value),selected:t&&t.selected,disabled:t&&t.disabled})),this.clear=oo("",this.out.columns),n.overrideRender||this.render()}reset(){this.value.map(n=>!n.selected),this.cursor=0,this.fire(),this.render()}selected(){return this.value.filter(n=>n.selected)}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){let n=this.value.filter(t=>t.selected);this.minSelected&&n.length<this.minSelected?(this.showMinError=!0,this.render()):(this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}first(){this.cursor=0,this.render()}last(){this.cursor=this.value.length-1,this.render()}next(){this.cursor=(this.cursor+1)%this.value.length,this.render()}up(){this.cursor===0?this.cursor=this.value.length-1:this.cursor--,this.render()}down(){this.cursor===this.value.length-1?this.cursor=0:this.cursor++,this.render()}left(){this.value[this.cursor].selected=!1,this.render()}right(){if(this.value.filter(n=>n.selected).length>=this.maxChoices)return this.bell();this.value[this.cursor].selected=!0,this.render()}handleSpaceToggle(){let n=this.value[this.cursor];if(n.selected)n.selected=!1,this.render();else{if(n.disabled||this.value.filter(t=>t.selected).length>=this.maxChoices)return this.bell();n.selected=!0,this.render()}}toggleAll(){if(this.maxChoices!==void 0||this.value[this.cursor].disabled)return this.bell();let n=!this.value[this.cursor].selected;this.value.filter(t=>!t.disabled).forEach(t=>t.selected=n),this.render()}_(n,t){if(n===" ")this.handleSpaceToggle();else if(n==="a")this.toggleAll();else return this.bell()}renderInstructions(){return this.instructions===void 0||this.instructions?typeof this.instructions=="string"?this.instructions:`
Instructions:
    ${wn.arrowUp}/${wn.arrowDown}: Highlight option
    ${wn.arrowLeft}/${wn.arrowRight}/[space]: Toggle selection
`+(this.maxChoices===void 0?`    a: Toggle all
`:"")+"    enter/return: Complete answer":""}renderOption(n,t,r,i){let s=(t.selected?cn.green(wn.radioOn):wn.radioOff)+" "+i+" ",o,u;return t.disabled?o=n===r?cn.gray().underline(t.title):cn.strikethrough().gray(t.title):(o=n===r?cn.cyan().underline(t.title):t.title,n===r&&t.description&&(u=` - ${t.description}`,(s.length+o.length+u.length>=this.out.columns||t.description.split(/\r?\n/).length>1)&&(u=`
`+j_(t.description,{margin:s.length,width:this.out.columns})))),s+o+cn.gray(u||"")}paginateOptions(n){if(n.length===0)return cn.red("No matches for this query.");let t=G_(this.cursor,n.length,this.optionsPerPage),r=t.startIndex,i=t.endIndex,s,o=[];for(let u=r;u<i;u++)u===r&&r>0?s=wn.arrowUp:u===i-1&&i<n.length?s=wn.arrowDown:s=" ",o.push(this.renderOption(this.cursor,n[u],u,s));return`
`+o.join(`
`)}renderOptions(n){return this.done?"":this.paginateOptions(n)}renderDoneOrInstructions(){if(this.done)return this.value.filter(t=>t.selected).map(t=>t.title).join(", ");let n=[cn.gray(this.hint),this.renderInstructions()];return this.value[this.cursor].disabled&&n.push(cn.yellow(this.warn)),n.join(" ")}render(){if(this.closed)return;this.firstRender&&this.out.write(q_.hide),super.render();let n=[uo.symbol(this.done,this.aborted),cn.bold(this.msg),uo.delimiter(!1),this.renderDoneOrInstructions()].join(" ");this.showMinError&&(n+=cn.red(`You must select a minimum of ${this.minSelected} choices.`),this.showMinError=!1),n+=this.renderOptions(this.value),this.out.write(this.clear+n),this.clear=oo(n,this.out.columns)}};lo.exports=Vt});var To=f((t0,Do)=>{"use strict";function ao(e,n,t,r,i,s,o){try{var u=e[s](o),a=u.value}catch(h){t(h);return}u.done?n(a):Promise.resolve(a).then(r,i)}function V_(e){return function(){var n=this,t=arguments;return new Promise(function(r,i){var s=e.apply(n,t);function o(a){ao(s,r,i,o,u,"next",a)}function u(a){ao(s,r,i,o,u,"throw",a)}o(void 0)})}}var ce=H(),Y_=gn(),fo=W(),K_=fo.erase,ho=fo.cursor,de=ln(),Kt=de.style,_o=de.clear,Xt=de.figures,X_=de.wrap,z_=de.entriesToDisplay,co=(e,n)=>e[n]&&(e[n].value||e[n].title||e[n]),J_=(e,n)=>e[n]&&(e[n].title||e[n].value||e[n]),Z_=(e,n)=>{let t=e.findIndex(r=>r.value===n||r.title===n);return t>-1?t:void 0},zt=class extends Y_{constructor(n={}){super(n),this.msg=n.message,this.suggest=n.suggest,this.choices=n.choices,this.initial=typeof n.initial=="number"?n.initial:Z_(n.choices,n.initial),this.select=this.initial||n.cursor||0,this.i18n={noMatches:n.noMatches||"no matches found"},this.fallback=n.fallback||this.initial,this.clearFirst=n.clearFirst||!1,this.suggestions=[],this.input="",this.limit=n.limit||10,this.cursor=0,this.transform=Kt.render(n.style),this.scale=this.transform.scale,this.render=this.render.bind(this),this.complete=this.complete.bind(this),this.clear=_o("",this.out.columns),this.complete(this.render),this.render()}set fallback(n){this._fb=Number.isSafeInteger(parseInt(n))?parseInt(n):n}get fallback(){let n;return typeof this._fb=="number"?n=this.choices[this._fb]:typeof this._fb=="string"&&(n={title:this._fb}),n||this._fb||{title:this.i18n.noMatches}}moveSelect(n){this.select=n,this.suggestions.length>0?this.value=co(this.suggestions,n):this.value=this.fallback.value,this.fire()}complete(n){var t=this;return V_(function*(){let r=t.completing=t.suggest(t.input,t.choices),i=yield r;if(t.completing!==r)return;t.suggestions=i.map((o,u,a)=>({title:J_(a,u),value:co(a,u),description:o.description})),t.completing=!1;let s=Math.max(i.length-1,0);t.moveSelect(Math.min(s,t.select)),n&&n()})()}reset(){this.input="",this.complete(()=>{this.moveSelect(this.initial!==void 0?this.initial:0),this.render()}),this.render()}exit(){this.clearFirst&&this.input.length>0?this.reset():(this.done=this.exited=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}abort(){this.done=this.aborted=!0,this.exited=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.done=!0,this.aborted=this.exited=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}_(n,t){let r=this.input.slice(0,this.cursor),i=this.input.slice(this.cursor);this.input=`${r}${n}${i}`,this.cursor=r.length+1,this.complete(this.render),this.render()}delete(){if(this.cursor===0)return this.bell();let n=this.input.slice(0,this.cursor-1),t=this.input.slice(this.cursor);this.input=`${n}${t}`,this.complete(this.render),this.cursor=this.cursor-1,this.render()}deleteForward(){if(this.cursor*this.scale>=this.rendered.length)return this.bell();let n=this.input.slice(0,this.cursor),t=this.input.slice(this.cursor+1);this.input=`${n}${t}`,this.complete(this.render),this.render()}first(){this.moveSelect(0),this.render()}last(){this.moveSelect(this.suggestions.length-1),this.render()}up(){this.select===0?this.moveSelect(this.suggestions.length-1):this.moveSelect(this.select-1),this.render()}down(){this.select===this.suggestions.length-1?this.moveSelect(0):this.moveSelect(this.select+1),this.render()}next(){this.select===this.suggestions.length-1?this.moveSelect(0):this.moveSelect(this.select+1),this.render()}nextPage(){this.moveSelect(Math.min(this.select+this.limit,this.suggestions.length-1)),this.render()}prevPage(){this.moveSelect(Math.max(this.select-this.limit,0)),this.render()}left(){if(this.cursor<=0)return this.bell();this.cursor=this.cursor-1,this.render()}right(){if(this.cursor*this.scale>=this.rendered.length)return this.bell();this.cursor=this.cursor+1,this.render()}renderOption(n,t,r,i){let s,o=r?Xt.arrowUp:i?Xt.arrowDown:" ",u=t?ce.cyan().underline(n.title):n.title;return o=(t?ce.cyan(Xt.pointer)+" ":"  ")+o,n.description&&(s=` - ${n.description}`,(o.length+u.length+s.length>=this.out.columns||n.description.split(/\r?\n/).length>1)&&(s=`
`+X_(n.description,{margin:3,width:this.out.columns}))),o+" "+u+ce.gray(s||"")}render(){if(this.closed)return;this.firstRender?this.out.write(ho.hide):this.out.write(_o(this.outputText,this.out.columns)),super.render();let n=z_(this.select,this.choices.length,this.limit),t=n.startIndex,r=n.endIndex;if(this.outputText=[Kt.symbol(this.done,this.aborted,this.exited),ce.bold(this.msg),Kt.delimiter(this.completing),this.done&&this.suggestions[this.select]?this.suggestions[this.select].title:this.rendered=this.transform.render(this.input)].join(" "),!this.done){let i=this.suggestions.slice(t,r).map((s,o)=>this.renderOption(s,this.select===o+t,o===0&&t>0,o+t===r-1&&r<this.choices.length)).join(`
`);this.outputText+=`
`+(i||ce.gray(this.fallback.title))}this.out.write(K_.line+ho.to(0)+this.outputText)}};Do.exports=zt});var mo=f((r0,Eo)=>{"use strict";var Ln=H(),Q_=W(),nc=Q_.cursor,ec=Yt(),Zt=ln(),po=Zt.clear,go=Zt.style,Xn=Zt.figures,Jt=class extends ec{constructor(n={}){n.overrideRender=!0,super(n),this.inputValue="",this.clear=po("",this.out.columns),this.filteredOptions=this.value,this.render()}last(){this.cursor=this.filteredOptions.length-1,this.render()}next(){this.cursor=(this.cursor+1)%this.filteredOptions.length,this.render()}up(){this.cursor===0?this.cursor=this.filteredOptions.length-1:this.cursor--,this.render()}down(){this.cursor===this.filteredOptions.length-1?this.cursor=0:this.cursor++,this.render()}left(){this.filteredOptions[this.cursor].selected=!1,this.render()}right(){if(this.value.filter(n=>n.selected).length>=this.maxChoices)return this.bell();this.filteredOptions[this.cursor].selected=!0,this.render()}delete(){this.inputValue.length&&(this.inputValue=this.inputValue.substr(0,this.inputValue.length-1),this.updateFilteredOptions())}updateFilteredOptions(){let n=this.filteredOptions[this.cursor];this.filteredOptions=this.value.filter(r=>this.inputValue?!!(typeof r.title=="string"&&r.title.toLowerCase().includes(this.inputValue.toLowerCase())||typeof r.value=="string"&&r.value.toLowerCase().includes(this.inputValue.toLowerCase())):!0);let t=this.filteredOptions.findIndex(r=>r===n);this.cursor=t<0?0:t,this.render()}handleSpaceToggle(){let n=this.filteredOptions[this.cursor];if(n.selected)n.selected=!1,this.render();else{if(n.disabled||this.value.filter(t=>t.selected).length>=this.maxChoices)return this.bell();n.selected=!0,this.render()}}handleInputChange(n){this.inputValue=this.inputValue+n,this.updateFilteredOptions()}_(n,t){n===" "?this.handleSpaceToggle():this.handleInputChange(n)}renderInstructions(){return this.instructions===void 0||this.instructions?typeof this.instructions=="string"?this.instructions:`
Instructions:
    ${Xn.arrowUp}/${Xn.arrowDown}: Highlight option
    ${Xn.arrowLeft}/${Xn.arrowRight}/[space]: Toggle selection
    [a,b,c]/delete: Filter choices
    enter/return: Complete answer
`:""}renderCurrentInput(){return`
Filtered results for: ${this.inputValue?this.inputValue:Ln.gray("Enter something to filter")}
`}renderOption(n,t,r){let i;return t.disabled?i=n===r?Ln.gray().underline(t.title):Ln.strikethrough().gray(t.title):i=n===r?Ln.cyan().underline(t.title):t.title,(t.selected?Ln.green(Xn.radioOn):Xn.radioOff)+"  "+i}renderDoneOrInstructions(){if(this.done)return this.value.filter(t=>t.selected).map(t=>t.title).join(", ");let n=[Ln.gray(this.hint),this.renderInstructions(),this.renderCurrentInput()];return this.filteredOptions.length&&this.filteredOptions[this.cursor].disabled&&n.push(Ln.yellow(this.warn)),n.join(" ")}render(){if(this.closed)return;this.firstRender&&this.out.write(nc.hide),super.render();let n=[go.symbol(this.done,this.aborted),Ln.bold(this.msg),go.delimiter(!1),this.renderDoneOrInstructions()].join(" ");this.showMinError&&(n+=Ln.red(`You must select a minimum of ${this.minSelected} choices.`),this.showMinError=!1),n+=this.renderOptions(this.filteredOptions),this.out.write(this.clear+n),this.clear=po(n,this.out.columns)}};Eo.exports=Jt});var wo=f((i0,yo)=>{"use strict";var Lo=H(),tc=gn(),Co=ln(),Ao=Co.style,rc=Co.clear,bo=W(),ic=bo.erase,Io=bo.cursor,Qt=class extends tc{constructor(n={}){super(n),this.msg=n.message,this.value=n.initial,this.initialValue=!!n.initial,this.yesMsg=n.yes||"yes",this.yesOption=n.yesOption||"(Y/n)",this.noMsg=n.no||"no",this.noOption=n.noOption||"(y/N)",this.render()}reset(){this.value=this.initialValue,this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.value=this.value||!1,this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}_(n,t){return n.toLowerCase()==="y"?(this.value=!0,this.submit()):n.toLowerCase()==="n"?(this.value=!1,this.submit()):this.bell()}render(){this.closed||(this.firstRender?this.out.write(Io.hide):this.out.write(rc(this.outputText,this.out.columns)),super.render(),this.outputText=[Ao.symbol(this.done,this.aborted),Lo.bold(this.msg),Ao.delimiter(this.done),this.done?this.value?this.yesMsg:this.noMsg:Lo.gray(this.initialValue?this.yesOption:this.noOption)].join(" "),this.out.write(ic.line+Io.to(0)+this.outputText))}};yo.exports=Qt});var So=f((s0,Ro)=>{"use strict";Ro.exports={TextPrompt:ds(),SelectPrompt:ps(),TogglePrompt:Is(),DatePrompt:Zs(),NumberPrompt:so(),MultiselectPrompt:Yt(),AutocompletePrompt:To(),AutocompleteMultiselectPrompt:mo(),ConfirmPrompt:wo()}});var Fo=f(vo=>{"use strict";var X=vo,sc=So(),He=e=>e;function dn(e,n,t={}){return new Promise((r,i)=>{let s=new sc[e](n),o=t.onAbort||He,u=t.onSubmit||He,a=t.onExit||He;s.on("state",n.onState||He),s.on("submit",h=>r(u(h))),s.on("exit",h=>r(a(h))),s.on("abort",h=>i(o(h)))})}X.text=e=>dn("TextPrompt",e);X.password=e=>(e.style="password",X.text(e));X.invisible=e=>(e.style="invisible",X.text(e));X.number=e=>dn("NumberPrompt",e);X.date=e=>dn("DatePrompt",e);X.confirm=e=>dn("ConfirmPrompt",e);X.list=e=>{let n=e.separator||",";return dn("TextPrompt",e,{onSubmit:t=>t.split(n).map(r=>r.trim())})};X.toggle=e=>dn("TogglePrompt",e);X.select=e=>dn("SelectPrompt",e);X.multiselect=e=>{e.choices=[].concat(e.choices||[]);let n=t=>t.filter(r=>r.selected).map(r=>r.value);return dn("MultiselectPrompt",e,{onAbort:n,onSubmit:n})};X.autocompleteMultiselect=e=>{e.choices=[].concat(e.choices||[]);let n=t=>t.filter(r=>r.selected).map(r=>r.value);return dn("AutocompleteMultiselectPrompt",e,{onAbort:n,onSubmit:n})};var oc=(e,n)=>Promise.resolve(n.filter(t=>t.title.slice(0,e.length).toLowerCase()===e.toLowerCase()));X.autocomplete=e=>(e.suggest=e.suggest||oc,e.choices=[].concat(e.choices||[]),dn("AutocompletePrompt",e))});var Ho=f((u0,Po)=>{"use strict";function $o(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),t.push.apply(t,r)}return t}function xo(e){for(var n=1;n<arguments.length;n++){var t=arguments[n]!=null?arguments[n]:{};n%2?$o(Object(t),!0).forEach(function(r){uc(e,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):$o(Object(t)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))})}return e}function uc(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function lc(e,n){var t=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=ac(e))||n&&e&&typeof e.length=="number"){t&&(e=t);var r=0,i=function(){};return{s:i,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(h){throw h},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var s=!0,o=!1,u;return{s:function(){t=t.call(e)},n:function(){var h=t.next();return s=h.done,h},e:function(h){o=!0,u=h},f:function(){try{!s&&t.return!=null&&t.return()}finally{if(o)throw u}}}}function ac(e,n){if(e){if(typeof e=="string")return No(e,n);var t=Object.prototype.toString.call(e).slice(8,-1);if(t==="Object"&&e.constructor&&(t=e.constructor.name),t==="Map"||t==="Set")return Array.from(e);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return No(e,n)}}function No(e,n){(n==null||n>e.length)&&(n=e.length);for(var t=0,r=new Array(n);t<n;t++)r[t]=e[t];return r}function Mo(e,n,t,r,i,s,o){try{var u=e[s](o),a=u.value}catch(h){t(h);return}u.done?n(a):Promise.resolve(a).then(r,i)}function Oo(e){return function(){var n=this,t=arguments;return new Promise(function(r,i){var s=e.apply(n,t);function o(a){Mo(s,r,i,o,u,"next",a)}function u(a){Mo(s,r,i,o,u,"throw",a)}o(void 0)})}}var nr=Fo(),hc=["suggest","format","onState","validate","onRender","type"],Bo=()=>{};function Rn(){return er.apply(this,arguments)}function er(){return er=Oo(function*(e=[],{onSubmit:n=Bo,onCancel:t=Bo}={}){let r={},i=Rn._override||{};e=[].concat(e);let s,o,u,a,h,C,y=(function(){var w=Oo(function*(R,S,P=!1){if(!(!P&&R.validate&&R.validate(S)!==!0))return R.format?yield R.format(S,r):S});return function(S,P){return w.apply(this,arguments)}})();var v=lc(e),L;try{for(v.s();!(L=v.n()).done;){o=L.value;var m=o;if(a=m.name,h=m.type,typeof h=="function"&&(h=yield h(s,xo({},r),o),o.type=h),!!h){for(let w in o){if(hc.includes(w))continue;let R=o[w];o[w]=typeof R=="function"?yield R(s,xo({},r),C):R}if(C=o,typeof o.message!="string")throw new Error("prompt message is required");var b=o;if(a=b.name,h=b.type,nr[h]===void 0)throw new Error(`prompt type (${h}) is not defined`);if(i[o.name]!==void 0&&(s=yield y(o,i[o.name]),s!==void 0)){r[a]=s;continue}try{s=Rn._injected?_c(Rn._injected,o.initial):yield nr[h](o),r[a]=s=yield y(o,s,!0),u=yield n(o,s,r)}catch{u=!(yield t(o,r))}if(u)return r}}}catch(w){v.e(w)}finally{v.f()}return r}),er.apply(this,arguments)}function _c(e,n){let t=e.shift();if(t instanceof Error)throw t;return t===void 0?n:t}function cc(e){Rn._injected=(Rn._injected||[]).concat(e)}function dc(e){Rn._override=Object.assign({},e)}Po.exports=Object.assign(Rn,{prompt:Rn,prompts:nr,inject:cc,override:dc})});var ko=f((l0,Wo)=>{"use strict";Wo.exports=(e,n)=>{if(!(e.meta&&e.name!=="escape")){if(e.ctrl){if(e.name==="a")return"first";if(e.name==="c"||e.name==="d")return"abort";if(e.name==="e")return"last";if(e.name==="g")return"reset"}if(n){if(e.name==="j")return"down";if(e.name==="k")return"up"}return e.name==="return"||e.name==="enter"?"submit":e.name==="backspace"?"delete":e.name==="delete"?"deleteForward":e.name==="abort"?"abort":e.name==="escape"?"exit":e.name==="tab"?"next":e.name==="pagedown"?"nextPage":e.name==="pageup"?"prevPage":e.name==="home"?"home":e.name==="end"?"end":e.name==="up"?"up":e.name==="down"?"down":e.name==="right"?"right":e.name==="left"?"left":!1}}});var We=f((a0,qo)=>{"use strict";qo.exports=e=>{let n=["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)","(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PRZcf-ntqry=><~]))"].join("|"),t=new RegExp(n,"g");return typeof e=="string"?e.replace(t,""):e}});var Go=f((h0,jo)=>{"use strict";var fc=We(),{erase:Uo,cursor:Dc}=W(),Tc=e=>[...fc(e)].length;jo.exports=function(e,n){if(!n)return Uo.line+Dc.to(0);let t=0,r=e.split(/\r?\n/);for(let i of r)t+=1+Math.floor(Math.max(Tc(i)-1,0)/n);return Uo.lines(t)}});var tr=f((_0,Vo)=>{"use strict";var fe={arrowUp:"\u2191",arrowDown:"\u2193",arrowLeft:"\u2190",arrowRight:"\u2192",radioOn:"\u25C9",radioOff:"\u25EF",tick:"\u2714",cross:"\u2716",ellipsis:"\u2026",pointerSmall:"\u203A",line:"\u2500",pointer:"\u276F"},pc={arrowUp:fe.arrowUp,arrowDown:fe.arrowDown,arrowLeft:fe.arrowLeft,arrowRight:fe.arrowRight,radioOn:"(*)",radioOff:"( )",tick:"\u221A",cross:"\xD7",ellipsis:"...",pointerSmall:"\xBB",line:"\u2500",pointer:">"},gc=process.platform==="win32"?pc:fe;Vo.exports=gc});var Ko=f((c0,Yo)=>{"use strict";var zn=H(),Bn=tr(),rr=Object.freeze({password:{scale:1,render:e=>"*".repeat(e.length)},emoji:{scale:2,render:e=>"\u{1F603}".repeat(e.length)},invisible:{scale:0,render:e=>""},default:{scale:1,render:e=>`${e}`}}),Ec=e=>rr[e]||rr.default,De=Object.freeze({aborted:zn.red(Bn.cross),done:zn.green(Bn.tick),exited:zn.yellow(Bn.cross),default:zn.cyan("?")}),mc=(e,n,t)=>n?De.aborted:t?De.exited:e?De.done:De.default,Lc=e=>zn.gray(e?Bn.ellipsis:Bn.pointerSmall),Ac=(e,n)=>zn.gray(e?n?Bn.pointerSmall:"+":Bn.line);Yo.exports={styles:rr,render:Ec,symbols:De,symbol:mc,delimiter:Lc,item:Ac}});var zo=f((d0,Xo)=>{"use strict";var Ic=We();Xo.exports=function(e,n){let t=String(Ic(e)||"").split(/\r?\n/);return n?t.map(r=>Math.ceil(r.length/n)).reduce((r,i)=>r+i):t.length}});var Zo=f((f0,Jo)=>{"use strict";Jo.exports=(e,n={})=>{let t=Number.isSafeInteger(parseInt(n.margin))?new Array(parseInt(n.margin)).fill(" ").join(""):n.margin||"",r=n.width;return(e||"").split(/\r?\n/g).map(i=>i.split(/\s+/g).reduce((s,o)=>(o.length+t.length>=r||s[s.length-1].length+o.length+1<r?s[s.length-1]+=` ${o}`:s.push(`${t}${o}`),s),[t]).join(`
`)).join(`
`)}});var nu=f((D0,Qo)=>{"use strict";Qo.exports=(e,n,t)=>{t=t||n;let r=Math.min(n-t,e-Math.floor(t/2));r<0&&(r=0);let i=Math.min(r+t,n);return{startIndex:r,endIndex:i}}});var an=f((T0,eu)=>{"use strict";eu.exports={action:ko(),clear:Go(),style:Ko(),strip:We(),figures:tr(),lines:zo(),wrap:Zo(),entriesToDisplay:nu()}});var An=f((p0,ru)=>{"use strict";var tu=require("readline"),{action:Cc}=an(),bc=require("events"),{beep:yc,cursor:wc}=W(),Rc=H(),ir=class extends bc{constructor(n={}){super(),this.firstRender=!0,this.in=n.stdin||process.stdin,this.out=n.stdout||process.stdout,this.onRender=(n.onRender||(()=>{})).bind(this);let t=tu.createInterface({input:this.in,escapeCodeTimeout:50});tu.emitKeypressEvents(this.in,t),this.in.isTTY&&this.in.setRawMode(!0);let r=["SelectPrompt","MultiselectPrompt"].indexOf(this.constructor.name)>-1,i=(s,o)=>{let u=Cc(o,r);u===!1?this._&&this._(s,o):typeof this[u]=="function"?this[u](o):this.bell()};this.close=()=>{this.out.write(wc.show),this.in.removeListener("keypress",i),this.in.isTTY&&this.in.setRawMode(!1),t.close(),this.emit(this.aborted?"abort":this.exited?"exit":"submit",this.value),this.closed=!0},this.in.on("keypress",i)}fire(){this.emit("state",{value:this.value,aborted:!!this.aborted,exited:!!this.exited})}bell(){this.out.write(yc)}render(){this.onRender(Rc),this.firstRender&&(this.firstRender=!1)}};ru.exports=ir});var su=f((g0,iu)=>{var ke=H(),Sc=An(),{erase:vc,cursor:Te}=W(),{style:sr,clear:or,lines:Fc,figures:$c}=an(),ur=class extends Sc{constructor(n={}){super(n),this.transform=sr.render(n.style),this.scale=this.transform.scale,this.msg=n.message,this.initial=n.initial||"",this.validator=n.validate||(()=>!0),this.value="",this.errorMsg=n.error||"Please Enter A Valid Value",this.cursor=+!!this.initial,this.cursorOffset=0,this.clear=or("",this.out.columns),this.render()}set value(n){!n&&this.initial?(this.placeholder=!0,this.rendered=ke.gray(this.transform.render(this.initial))):(this.placeholder=!1,this.rendered=this.transform.render(n)),this._value=n,this.fire()}get value(){return this._value}reset(){this.value="",this.cursor=+!!this.initial,this.cursorOffset=0,this.fire(),this.render()}exit(){this.abort()}abort(){this.value=this.value||this.initial,this.done=this.aborted=!0,this.error=!1,this.red=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}async validate(){let n=await this.validator(this.value);typeof n=="string"&&(this.errorMsg=n,n=!1),this.error=!n}async submit(){if(this.value=this.value||this.initial,this.cursorOffset=0,this.cursor=this.rendered.length,await this.validate(),this.error){this.red=!0,this.fire(),this.render();return}this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}next(){if(!this.placeholder)return this.bell();this.value=this.initial,this.cursor=this.rendered.length,this.fire(),this.render()}moveCursor(n){this.placeholder||(this.cursor=this.cursor+n,this.cursorOffset+=n)}_(n,t){let r=this.value.slice(0,this.cursor),i=this.value.slice(this.cursor);this.value=`${r}${n}${i}`,this.red=!1,this.cursor=this.placeholder?0:r.length+1,this.render()}delete(){if(this.isCursorAtStart())return this.bell();let n=this.value.slice(0,this.cursor-1),t=this.value.slice(this.cursor);this.value=`${n}${t}`,this.red=!1,this.isCursorAtStart()?this.cursorOffset=0:(this.cursorOffset++,this.moveCursor(-1)),this.render()}deleteForward(){if(this.cursor*this.scale>=this.rendered.length||this.placeholder)return this.bell();let n=this.value.slice(0,this.cursor),t=this.value.slice(this.cursor+1);this.value=`${n}${t}`,this.red=!1,this.isCursorAtEnd()?this.cursorOffset=0:this.cursorOffset++,this.render()}first(){this.cursor=0,this.render()}last(){this.cursor=this.value.length,this.render()}left(){if(this.cursor<=0||this.placeholder)return this.bell();this.moveCursor(-1),this.render()}right(){if(this.cursor*this.scale>=this.rendered.length||this.placeholder)return this.bell();this.moveCursor(1),this.render()}isCursorAtStart(){return this.cursor===0||this.placeholder&&this.cursor===1}isCursorAtEnd(){return this.cursor===this.rendered.length||this.placeholder&&this.cursor===this.rendered.length+1}render(){this.closed||(this.firstRender||(this.outputError&&this.out.write(Te.down(Fc(this.outputError,this.out.columns)-1)+or(this.outputError,this.out.columns)),this.out.write(or(this.outputText,this.out.columns))),super.render(),this.outputError="",this.outputText=[sr.symbol(this.done,this.aborted),ke.bold(this.msg),sr.delimiter(this.done),this.red?ke.red(this.rendered):this.rendered].join(" "),this.error&&(this.outputError+=this.errorMsg.split(`
`).reduce((n,t,r)=>n+`
${r?" ":$c.pointerSmall} ${ke.red().italic(t)}`,"")),this.out.write(vc.line+Te.to(0)+this.outputText+Te.save+this.outputError+Te.restore+Te.move(this.cursorOffset,0)))}};iu.exports=ur});var au=f((E0,lu)=>{"use strict";var In=H(),xc=An(),{style:ou,clear:uu,figures:qe,wrap:Nc,entriesToDisplay:Mc}=an(),{cursor:Oc}=W(),lr=class extends xc{constructor(n={}){super(n),this.msg=n.message,this.hint=n.hint||"- Use arrow-keys. Return to submit.",this.warn=n.warn||"- This option is disabled",this.cursor=n.initial||0,this.choices=n.choices.map((t,r)=>(typeof t=="string"&&(t={title:t,value:r}),{title:t&&(t.title||t.value||t),value:t&&(t.value===void 0?r:t.value),description:t&&t.description,selected:t&&t.selected,disabled:t&&t.disabled})),this.optionsPerPage=n.optionsPerPage||10,this.value=(this.choices[this.cursor]||{}).value,this.clear=uu("",this.out.columns),this.render()}moveCursor(n){this.cursor=n,this.value=this.choices[n].value,this.fire()}reset(){this.moveCursor(0),this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.selection.disabled?this.bell():(this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}first(){this.moveCursor(0),this.render()}last(){this.moveCursor(this.choices.length-1),this.render()}up(){this.cursor===0?this.moveCursor(this.choices.length-1):this.moveCursor(this.cursor-1),this.render()}down(){this.cursor===this.choices.length-1?this.moveCursor(0):this.moveCursor(this.cursor+1),this.render()}next(){this.moveCursor((this.cursor+1)%this.choices.length),this.render()}_(n,t){if(n===" ")return this.submit()}get selection(){return this.choices[this.cursor]}render(){if(this.closed)return;this.firstRender?this.out.write(Oc.hide):this.out.write(uu(this.outputText,this.out.columns)),super.render();let{startIndex:n,endIndex:t}=Mc(this.cursor,this.choices.length,this.optionsPerPage);if(this.outputText=[ou.symbol(this.done,this.aborted),In.bold(this.msg),ou.delimiter(!1),this.done?this.selection.title:this.selection.disabled?In.yellow(this.warn):In.gray(this.hint)].join(" "),!this.done){this.outputText+=`
`;for(let r=n;r<t;r++){let i,s,o="",u=this.choices[r];r===n&&n>0?s=qe.arrowUp:r===t-1&&t<this.choices.length?s=qe.arrowDown:s=" ",u.disabled?(i=this.cursor===r?In.gray().underline(u.title):In.strikethrough().gray(u.title),s=(this.cursor===r?In.bold().gray(qe.pointer)+" ":"  ")+s):(i=this.cursor===r?In.cyan().underline(u.title):u.title,s=(this.cursor===r?In.cyan(qe.pointer)+" ":"  ")+s,u.description&&this.cursor===r&&(o=` - ${u.description}`,(s.length+i.length+o.length>=this.out.columns||u.description.split(/\r?\n/).length>1)&&(o=`
`+Nc(u.description,{margin:3,width:this.out.columns})))),this.outputText+=`${s} ${i}${In.gray(o)}
`}}this.out.write(this.outputText)}};lu.exports=lr});var du=f((m0,cu)=>{var Ue=H(),Bc=An(),{style:hu,clear:Pc}=an(),{cursor:_u,erase:Hc}=W(),ar=class extends Bc{constructor(n={}){super(n),this.msg=n.message,this.value=!!n.initial,this.active=n.active||"on",this.inactive=n.inactive||"off",this.initialValue=this.value,this.render()}reset(){this.value=this.initialValue,this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}deactivate(){if(this.value===!1)return this.bell();this.value=!1,this.render()}activate(){if(this.value===!0)return this.bell();this.value=!0,this.render()}delete(){this.deactivate()}left(){this.deactivate()}right(){this.activate()}down(){this.deactivate()}up(){this.activate()}next(){this.value=!this.value,this.fire(),this.render()}_(n,t){if(n===" ")this.value=!this.value;else if(n==="1")this.value=!0;else if(n==="0")this.value=!1;else return this.bell();this.render()}render(){this.closed||(this.firstRender?this.out.write(_u.hide):this.out.write(Pc(this.outputText,this.out.columns)),super.render(),this.outputText=[hu.symbol(this.done,this.aborted),Ue.bold(this.msg),hu.delimiter(this.done),this.value?this.inactive:Ue.cyan().underline(this.inactive),Ue.gray("/"),this.value?Ue.cyan().underline(this.active):this.active].join(" "),this.out.write(Hc.line+_u.to(0)+this.outputText))}};cu.exports=ar});var fn=f((L0,fu)=>{"use strict";var hr=class e{constructor({token:n,date:t,parts:r,locales:i}){this.token=n,this.date=t||new Date,this.parts=r||[this],this.locales=i||{}}up(){}down(){}next(){let n=this.parts.indexOf(this);return this.parts.find((t,r)=>r>n&&t instanceof e)}setTo(n){}prev(){let n=[].concat(this.parts).reverse(),t=n.indexOf(this);return n.find((r,i)=>i>t&&r instanceof e)}toString(){return String(this.date)}};fu.exports=hr});var Tu=f((A0,Du)=>{"use strict";var Wc=fn(),_r=class extends Wc{constructor(n={}){super(n)}up(){this.date.setHours((this.date.getHours()+12)%24)}down(){this.up()}toString(){let n=this.date.getHours()>12?"pm":"am";return/\A/.test(this.token)?n.toUpperCase():n}};Du.exports=_r});var gu=f((I0,pu)=>{"use strict";var kc=fn(),qc=e=>(e=e%10,e===1?"st":e===2?"nd":e===3?"rd":"th"),cr=class extends kc{constructor(n={}){super(n)}up(){this.date.setDate(this.date.getDate()+1)}down(){this.date.setDate(this.date.getDate()-1)}setTo(n){this.date.setDate(parseInt(n.substr(-2)))}toString(){let n=this.date.getDate(),t=this.date.getDay();return this.token==="DD"?String(n).padStart(2,"0"):this.token==="Do"?n+qc(n):this.token==="d"?t+1:this.token==="ddd"?this.locales.weekdaysShort[t]:this.token==="dddd"?this.locales.weekdays[t]:n}};pu.exports=cr});var mu=f((C0,Eu)=>{"use strict";var Uc=fn(),dr=class extends Uc{constructor(n={}){super(n)}up(){this.date.setHours(this.date.getHours()+1)}down(){this.date.setHours(this.date.getHours()-1)}setTo(n){this.date.setHours(parseInt(n.substr(-2)))}toString(){let n=this.date.getHours();return/h/.test(this.token)&&(n=n%12||12),this.token.length>1?String(n).padStart(2,"0"):n}};Eu.exports=dr});var Au=f((b0,Lu)=>{"use strict";var jc=fn(),fr=class extends jc{constructor(n={}){super(n)}up(){this.date.setMilliseconds(this.date.getMilliseconds()+1)}down(){this.date.setMilliseconds(this.date.getMilliseconds()-1)}setTo(n){this.date.setMilliseconds(parseInt(n.substr(-this.token.length)))}toString(){return String(this.date.getMilliseconds()).padStart(4,"0").substr(0,this.token.length)}};Lu.exports=fr});var Cu=f((y0,Iu)=>{"use strict";var Gc=fn(),Dr=class extends Gc{constructor(n={}){super(n)}up(){this.date.setMinutes(this.date.getMinutes()+1)}down(){this.date.setMinutes(this.date.getMinutes()-1)}setTo(n){this.date.setMinutes(parseInt(n.substr(-2)))}toString(){let n=this.date.getMinutes();return this.token.length>1?String(n).padStart(2,"0"):n}};Iu.exports=Dr});var yu=f((w0,bu)=>{"use strict";var Vc=fn(),Tr=class extends Vc{constructor(n={}){super(n)}up(){this.date.setMonth(this.date.getMonth()+1)}down(){this.date.setMonth(this.date.getMonth()-1)}setTo(n){n=parseInt(n.substr(-2))-1,this.date.setMonth(n<0?0:n)}toString(){let n=this.date.getMonth(),t=this.token.length;return t===2?String(n+1).padStart(2,"0"):t===3?this.locales.monthsShort[n]:t===4?this.locales.months[n]:String(n+1)}};bu.exports=Tr});var Ru=f((R0,wu)=>{"use strict";var Yc=fn(),pr=class extends Yc{constructor(n={}){super(n)}up(){this.date.setSeconds(this.date.getSeconds()+1)}down(){this.date.setSeconds(this.date.getSeconds()-1)}setTo(n){this.date.setSeconds(parseInt(n.substr(-2)))}toString(){let n=this.date.getSeconds();return this.token.length>1?String(n).padStart(2,"0"):n}};wu.exports=pr});var vu=f((S0,Su)=>{"use strict";var Kc=fn(),gr=class extends Kc{constructor(n={}){super(n)}up(){this.date.setFullYear(this.date.getFullYear()+1)}down(){this.date.setFullYear(this.date.getFullYear()-1)}setTo(n){this.date.setFullYear(n.substr(-4))}toString(){let n=String(this.date.getFullYear()).padStart(4,"0");return this.token.length===2?n.substr(-2):n}};Su.exports=gr});var $u=f((v0,Fu)=>{"use strict";Fu.exports={DatePart:fn(),Meridiem:Tu(),Day:gu(),Hours:mu(),Milliseconds:Au(),Minutes:Cu(),Month:yu(),Seconds:Ru(),Year:vu()}});var Hu=f((F0,Pu)=>{"use strict";var Er=H(),Xc=An(),{style:xu,clear:Nu,figures:zc}=an(),{erase:Jc,cursor:Mu}=W(),{DatePart:Ou,Meridiem:Zc,Day:Qc,Hours:nd,Milliseconds:ed,Minutes:td,Month:rd,Seconds:id,Year:sd}=$u(),od=/\\(.)|"((?:\\["\\]|[^"])+)"|(D[Do]?|d{3,4}|d)|(M{1,4})|(YY(?:YY)?)|([aA])|([Hh]{1,2})|(m{1,2})|(s{1,2})|(S{1,4})|./g,Bu={1:({token:e})=>e.replace(/\\(.)/g,"$1"),2:e=>new Qc(e),3:e=>new rd(e),4:e=>new sd(e),5:e=>new Zc(e),6:e=>new nd(e),7:e=>new td(e),8:e=>new id(e),9:e=>new ed(e)},ud={months:"January,February,March,April,May,June,July,August,September,October,November,December".split(","),monthsShort:"Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec".split(","),weekdays:"Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday".split(","),weekdaysShort:"Sun,Mon,Tue,Wed,Thu,Fri,Sat".split(",")},mr=class extends Xc{constructor(n={}){super(n),this.msg=n.message,this.cursor=0,this.typed="",this.locales=Object.assign(ud,n.locales),this._date=n.initial||new Date,this.errorMsg=n.error||"Please Enter A Valid Value",this.validator=n.validate||(()=>!0),this.mask=n.mask||"YYYY-MM-DD HH:mm:ss",this.clear=Nu("",this.out.columns),this.render()}get value(){return this.date}get date(){return this._date}set date(n){n&&this._date.setTime(n.getTime())}set mask(n){let t;for(this.parts=[];t=od.exec(n);){let i=t.shift(),s=t.findIndex(o=>o!=null);this.parts.push(s in Bu?Bu[s]({token:t[s]||i,date:this.date,parts:this.parts,locales:this.locales}):t[s]||i)}let r=this.parts.reduce((i,s)=>(typeof s=="string"&&typeof i[i.length-1]=="string"?i[i.length-1]+=s:i.push(s),i),[]);this.parts.splice(0),this.parts.push(...r),this.reset()}moveCursor(n){this.typed="",this.cursor=n,this.fire()}reset(){this.moveCursor(this.parts.findIndex(n=>n instanceof Ou)),this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}async validate(){let n=await this.validator(this.value);typeof n=="string"&&(this.errorMsg=n,n=!1),this.error=!n}async submit(){if(await this.validate(),this.error){this.color="red",this.fire(),this.render();return}this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}up(){this.typed="",this.parts[this.cursor].up(),this.render()}down(){this.typed="",this.parts[this.cursor].down(),this.render()}left(){let n=this.parts[this.cursor].prev();if(n==null)return this.bell();this.moveCursor(this.parts.indexOf(n)),this.render()}right(){let n=this.parts[this.cursor].next();if(n==null)return this.bell();this.moveCursor(this.parts.indexOf(n)),this.render()}next(){let n=this.parts[this.cursor].next();this.moveCursor(n?this.parts.indexOf(n):this.parts.findIndex(t=>t instanceof Ou)),this.render()}_(n){/\d/.test(n)&&(this.typed+=n,this.parts[this.cursor].setTo(this.typed),this.render())}render(){this.closed||(this.firstRender?this.out.write(Mu.hide):this.out.write(Nu(this.outputText,this.out.columns)),super.render(),this.outputText=[xu.symbol(this.done,this.aborted),Er.bold(this.msg),xu.delimiter(!1),this.parts.reduce((n,t,r)=>n.concat(r===this.cursor&&!this.done?Er.cyan().underline(t.toString()):t),[]).join("")].join(" "),this.error&&(this.outputText+=this.errorMsg.split(`
`).reduce((n,t,r)=>n+`
${r?" ":zc.pointerSmall} ${Er.red().italic(t)}`,"")),this.out.write(Jc.line+Mu.to(0)+this.outputText))}};Pu.exports=mr});var Uu=f(($0,qu)=>{var je=H(),ld=An(),{cursor:Ge,erase:ad}=W(),{style:Lr,figures:hd,clear:Wu,lines:_d}=an(),cd=/[0-9]/,Ar=e=>e!==void 0,ku=(e,n)=>{let t=Math.pow(10,n);return Math.round(e*t)/t},Ir=class extends ld{constructor(n={}){super(n),this.transform=Lr.render(n.style),this.msg=n.message,this.initial=Ar(n.initial)?n.initial:"",this.float=!!n.float,this.round=n.round||2,this.inc=n.increment||1,this.min=Ar(n.min)?n.min:-1/0,this.max=Ar(n.max)?n.max:1/0,this.errorMsg=n.error||"Please Enter A Valid Value",this.validator=n.validate||(()=>!0),this.color="cyan",this.value="",this.typed="",this.lastHit=0,this.render()}set value(n){!n&&n!==0?(this.placeholder=!0,this.rendered=je.gray(this.transform.render(`${this.initial}`)),this._value=""):(this.placeholder=!1,this.rendered=this.transform.render(`${ku(n,this.round)}`),this._value=ku(n,this.round)),this.fire()}get value(){return this._value}parse(n){return this.float?parseFloat(n):parseInt(n)}valid(n){return n==="-"||n==="."&&this.float||cd.test(n)}reset(){this.typed="",this.value="",this.fire(),this.render()}exit(){this.abort()}abort(){let n=this.value;this.value=n!==""?n:this.initial,this.done=this.aborted=!0,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}async validate(){let n=await this.validator(this.value);typeof n=="string"&&(this.errorMsg=n,n=!1),this.error=!n}async submit(){if(await this.validate(),this.error){this.color="red",this.fire(),this.render();return}let n=this.value;this.value=n!==""?n:this.initial,this.done=!0,this.aborted=!1,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}up(){if(this.typed="",this.value===""&&(this.value=this.min-this.inc),this.value>=this.max)return this.bell();this.value+=this.inc,this.color="cyan",this.fire(),this.render()}down(){if(this.typed="",this.value===""&&(this.value=this.min+this.inc),this.value<=this.min)return this.bell();this.value-=this.inc,this.color="cyan",this.fire(),this.render()}delete(){let n=this.value.toString();if(n.length===0)return this.bell();this.value=this.parse(n=n.slice(0,-1))||"",this.value!==""&&this.value<this.min&&(this.value=this.min),this.color="cyan",this.fire(),this.render()}next(){this.value=this.initial,this.fire(),this.render()}_(n,t){if(!this.valid(n))return this.bell();let r=Date.now();if(r-this.lastHit>1e3&&(this.typed=""),this.typed+=n,this.lastHit=r,this.color="cyan",n===".")return this.fire();this.value=Math.min(this.parse(this.typed),this.max),this.value>this.max&&(this.value=this.max),this.value<this.min&&(this.value=this.min),this.fire(),this.render()}render(){this.closed||(this.firstRender||(this.outputError&&this.out.write(Ge.down(_d(this.outputError,this.out.columns)-1)+Wu(this.outputError,this.out.columns)),this.out.write(Wu(this.outputText,this.out.columns))),super.render(),this.outputError="",this.outputText=[Lr.symbol(this.done,this.aborted),je.bold(this.msg),Lr.delimiter(this.done),!this.done||!this.done&&!this.placeholder?je[this.color]().underline(this.rendered):this.rendered].join(" "),this.error&&(this.outputError+=this.errorMsg.split(`
`).reduce((n,t,r)=>n+`
${r?" ":hd.pointerSmall} ${je.red().italic(t)}`,"")),this.out.write(ad.line+Ge.to(0)+this.outputText+Ge.save+this.outputError+Ge.restore))}};qu.exports=Ir});var br=f((x0,Vu)=>{"use strict";var Dn=H(),{cursor:dd}=W(),fd=An(),{clear:ju,figures:Sn,style:Gu,wrap:Dd,entriesToDisplay:Td}=an(),Cr=class extends fd{constructor(n={}){super(n),this.msg=n.message,this.cursor=n.cursor||0,this.scrollIndex=n.cursor||0,this.hint=n.hint||"",this.warn=n.warn||"- This option is disabled -",this.minSelected=n.min,this.showMinError=!1,this.maxChoices=n.max,this.instructions=n.instructions,this.optionsPerPage=n.optionsPerPage||10,this.value=n.choices.map((t,r)=>(typeof t=="string"&&(t={title:t,value:r}),{title:t&&(t.title||t.value||t),description:t&&t.description,value:t&&(t.value===void 0?r:t.value),selected:t&&t.selected,disabled:t&&t.disabled})),this.clear=ju("",this.out.columns),n.overrideRender||this.render()}reset(){this.value.map(n=>!n.selected),this.cursor=0,this.fire(),this.render()}selected(){return this.value.filter(n=>n.selected)}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){let n=this.value.filter(t=>t.selected);this.minSelected&&n.length<this.minSelected?(this.showMinError=!0,this.render()):(this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}first(){this.cursor=0,this.render()}last(){this.cursor=this.value.length-1,this.render()}next(){this.cursor=(this.cursor+1)%this.value.length,this.render()}up(){this.cursor===0?this.cursor=this.value.length-1:this.cursor--,this.render()}down(){this.cursor===this.value.length-1?this.cursor=0:this.cursor++,this.render()}left(){this.value[this.cursor].selected=!1,this.render()}right(){if(this.value.filter(n=>n.selected).length>=this.maxChoices)return this.bell();this.value[this.cursor].selected=!0,this.render()}handleSpaceToggle(){let n=this.value[this.cursor];if(n.selected)n.selected=!1,this.render();else{if(n.disabled||this.value.filter(t=>t.selected).length>=this.maxChoices)return this.bell();n.selected=!0,this.render()}}toggleAll(){if(this.maxChoices!==void 0||this.value[this.cursor].disabled)return this.bell();let n=!this.value[this.cursor].selected;this.value.filter(t=>!t.disabled).forEach(t=>t.selected=n),this.render()}_(n,t){if(n===" ")this.handleSpaceToggle();else if(n==="a")this.toggleAll();else return this.bell()}renderInstructions(){return this.instructions===void 0||this.instructions?typeof this.instructions=="string"?this.instructions:`
Instructions:
    ${Sn.arrowUp}/${Sn.arrowDown}: Highlight option
    ${Sn.arrowLeft}/${Sn.arrowRight}/[space]: Toggle selection
`+(this.maxChoices===void 0?`    a: Toggle all
`:"")+"    enter/return: Complete answer":""}renderOption(n,t,r,i){let s=(t.selected?Dn.green(Sn.radioOn):Sn.radioOff)+" "+i+" ",o,u;return t.disabled?o=n===r?Dn.gray().underline(t.title):Dn.strikethrough().gray(t.title):(o=n===r?Dn.cyan().underline(t.title):t.title,n===r&&t.description&&(u=` - ${t.description}`,(s.length+o.length+u.length>=this.out.columns||t.description.split(/\r?\n/).length>1)&&(u=`
`+Dd(t.description,{margin:s.length,width:this.out.columns})))),s+o+Dn.gray(u||"")}paginateOptions(n){if(n.length===0)return Dn.red("No matches for this query.");let{startIndex:t,endIndex:r}=Td(this.cursor,n.length,this.optionsPerPage),i,s=[];for(let o=t;o<r;o++)o===t&&t>0?i=Sn.arrowUp:o===r-1&&r<n.length?i=Sn.arrowDown:i=" ",s.push(this.renderOption(this.cursor,n[o],o,i));return`
`+s.join(`
`)}renderOptions(n){return this.done?"":this.paginateOptions(n)}renderDoneOrInstructions(){if(this.done)return this.value.filter(t=>t.selected).map(t=>t.title).join(", ");let n=[Dn.gray(this.hint),this.renderInstructions()];return this.value[this.cursor].disabled&&n.push(Dn.yellow(this.warn)),n.join(" ")}render(){if(this.closed)return;this.firstRender&&this.out.write(dd.hide),super.render();let n=[Gu.symbol(this.done,this.aborted),Dn.bold(this.msg),Gu.delimiter(!1),this.renderDoneOrInstructions()].join(" ");this.showMinError&&(n+=Dn.red(`You must select a minimum of ${this.minSelected} choices.`),this.showMinError=!1),n+=this.renderOptions(this.value),this.out.write(this.clear+n),this.clear=ju(n,this.out.columns)}};Vu.exports=Cr});var Ju=f((N0,zu)=>{"use strict";var pe=H(),pd=An(),{erase:gd,cursor:Yu}=W(),{style:yr,clear:Ku,figures:wr,wrap:Ed,entriesToDisplay:md}=an(),Xu=(e,n)=>e[n]&&(e[n].value||e[n].title||e[n]),Ld=(e,n)=>e[n]&&(e[n].title||e[n].value||e[n]),Ad=(e,n)=>{let t=e.findIndex(r=>r.value===n||r.title===n);return t>-1?t:void 0},Rr=class extends pd{constructor(n={}){super(n),this.msg=n.message,this.suggest=n.suggest,this.choices=n.choices,this.initial=typeof n.initial=="number"?n.initial:Ad(n.choices,n.initial),this.select=this.initial||n.cursor||0,this.i18n={noMatches:n.noMatches||"no matches found"},this.fallback=n.fallback||this.initial,this.clearFirst=n.clearFirst||!1,this.suggestions=[],this.input="",this.limit=n.limit||10,this.cursor=0,this.transform=yr.render(n.style),this.scale=this.transform.scale,this.render=this.render.bind(this),this.complete=this.complete.bind(this),this.clear=Ku("",this.out.columns),this.complete(this.render),this.render()}set fallback(n){this._fb=Number.isSafeInteger(parseInt(n))?parseInt(n):n}get fallback(){let n;return typeof this._fb=="number"?n=this.choices[this._fb]:typeof this._fb=="string"&&(n={title:this._fb}),n||this._fb||{title:this.i18n.noMatches}}moveSelect(n){this.select=n,this.suggestions.length>0?this.value=Xu(this.suggestions,n):this.value=this.fallback.value,this.fire()}async complete(n){let t=this.completing=this.suggest(this.input,this.choices),r=await t;if(this.completing!==t)return;this.suggestions=r.map((s,o,u)=>({title:Ld(u,o),value:Xu(u,o),description:s.description})),this.completing=!1;let i=Math.max(r.length-1,0);this.moveSelect(Math.min(i,this.select)),n&&n()}reset(){this.input="",this.complete(()=>{this.moveSelect(this.initial!==void 0?this.initial:0),this.render()}),this.render()}exit(){this.clearFirst&&this.input.length>0?this.reset():(this.done=this.exited=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}abort(){this.done=this.aborted=!0,this.exited=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.done=!0,this.aborted=this.exited=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}_(n,t){let r=this.input.slice(0,this.cursor),i=this.input.slice(this.cursor);this.input=`${r}${n}${i}`,this.cursor=r.length+1,this.complete(this.render),this.render()}delete(){if(this.cursor===0)return this.bell();let n=this.input.slice(0,this.cursor-1),t=this.input.slice(this.cursor);this.input=`${n}${t}`,this.complete(this.render),this.cursor=this.cursor-1,this.render()}deleteForward(){if(this.cursor*this.scale>=this.rendered.length)return this.bell();let n=this.input.slice(0,this.cursor),t=this.input.slice(this.cursor+1);this.input=`${n}${t}`,this.complete(this.render),this.render()}first(){this.moveSelect(0),this.render()}last(){this.moveSelect(this.suggestions.length-1),this.render()}up(){this.select===0?this.moveSelect(this.suggestions.length-1):this.moveSelect(this.select-1),this.render()}down(){this.select===this.suggestions.length-1?this.moveSelect(0):this.moveSelect(this.select+1),this.render()}next(){this.select===this.suggestions.length-1?this.moveSelect(0):this.moveSelect(this.select+1),this.render()}nextPage(){this.moveSelect(Math.min(this.select+this.limit,this.suggestions.length-1)),this.render()}prevPage(){this.moveSelect(Math.max(this.select-this.limit,0)),this.render()}left(){if(this.cursor<=0)return this.bell();this.cursor=this.cursor-1,this.render()}right(){if(this.cursor*this.scale>=this.rendered.length)return this.bell();this.cursor=this.cursor+1,this.render()}renderOption(n,t,r,i){let s,o=r?wr.arrowUp:i?wr.arrowDown:" ",u=t?pe.cyan().underline(n.title):n.title;return o=(t?pe.cyan(wr.pointer)+" ":"  ")+o,n.description&&(s=` - ${n.description}`,(o.length+u.length+s.length>=this.out.columns||n.description.split(/\r?\n/).length>1)&&(s=`
`+Ed(n.description,{margin:3,width:this.out.columns}))),o+" "+u+pe.gray(s||"")}render(){if(this.closed)return;this.firstRender?this.out.write(Yu.hide):this.out.write(Ku(this.outputText,this.out.columns)),super.render();let{startIndex:n,endIndex:t}=md(this.select,this.choices.length,this.limit);if(this.outputText=[yr.symbol(this.done,this.aborted,this.exited),pe.bold(this.msg),yr.delimiter(this.completing),this.done&&this.suggestions[this.select]?this.suggestions[this.select].title:this.rendered=this.transform.render(this.input)].join(" "),!this.done){let r=this.suggestions.slice(n,t).map((i,s)=>this.renderOption(i,this.select===s+n,s===0&&n>0,s+n===t-1&&t<this.choices.length)).join(`
`);this.outputText+=`
`+(r||pe.gray(this.fallback.title))}this.out.write(gd.line+Yu.to(0)+this.outputText)}};zu.exports=Rr});var el=f((M0,nl)=>{"use strict";var Cn=H(),{cursor:Id}=W(),Cd=br(),{clear:Zu,style:Qu,figures:Jn}=an(),Sr=class extends Cd{constructor(n={}){n.overrideRender=!0,super(n),this.inputValue="",this.clear=Zu("",this.out.columns),this.filteredOptions=this.value,this.render()}last(){this.cursor=this.filteredOptions.length-1,this.render()}next(){this.cursor=(this.cursor+1)%this.filteredOptions.length,this.render()}up(){this.cursor===0?this.cursor=this.filteredOptions.length-1:this.cursor--,this.render()}down(){this.cursor===this.filteredOptions.length-1?this.cursor=0:this.cursor++,this.render()}left(){this.filteredOptions[this.cursor].selected=!1,this.render()}right(){if(this.value.filter(n=>n.selected).length>=this.maxChoices)return this.bell();this.filteredOptions[this.cursor].selected=!0,this.render()}delete(){this.inputValue.length&&(this.inputValue=this.inputValue.substr(0,this.inputValue.length-1),this.updateFilteredOptions())}updateFilteredOptions(){let n=this.filteredOptions[this.cursor];this.filteredOptions=this.value.filter(r=>this.inputValue?!!(typeof r.title=="string"&&r.title.toLowerCase().includes(this.inputValue.toLowerCase())||typeof r.value=="string"&&r.value.toLowerCase().includes(this.inputValue.toLowerCase())):!0);let t=this.filteredOptions.findIndex(r=>r===n);this.cursor=t<0?0:t,this.render()}handleSpaceToggle(){let n=this.filteredOptions[this.cursor];if(n.selected)n.selected=!1,this.render();else{if(n.disabled||this.value.filter(t=>t.selected).length>=this.maxChoices)return this.bell();n.selected=!0,this.render()}}handleInputChange(n){this.inputValue=this.inputValue+n,this.updateFilteredOptions()}_(n,t){n===" "?this.handleSpaceToggle():this.handleInputChange(n)}renderInstructions(){return this.instructions===void 0||this.instructions?typeof this.instructions=="string"?this.instructions:`
Instructions:
    ${Jn.arrowUp}/${Jn.arrowDown}: Highlight option
    ${Jn.arrowLeft}/${Jn.arrowRight}/[space]: Toggle selection
    [a,b,c]/delete: Filter choices
    enter/return: Complete answer
`:""}renderCurrentInput(){return`
Filtered results for: ${this.inputValue?this.inputValue:Cn.gray("Enter something to filter")}
`}renderOption(n,t,r){let i;return t.disabled?i=n===r?Cn.gray().underline(t.title):Cn.strikethrough().gray(t.title):i=n===r?Cn.cyan().underline(t.title):t.title,(t.selected?Cn.green(Jn.radioOn):Jn.radioOff)+"  "+i}renderDoneOrInstructions(){if(this.done)return this.value.filter(t=>t.selected).map(t=>t.title).join(", ");let n=[Cn.gray(this.hint),this.renderInstructions(),this.renderCurrentInput()];return this.filteredOptions.length&&this.filteredOptions[this.cursor].disabled&&n.push(Cn.yellow(this.warn)),n.join(" ")}render(){if(this.closed)return;this.firstRender&&this.out.write(Id.hide),super.render();let n=[Qu.symbol(this.done,this.aborted),Cn.bold(this.msg),Qu.delimiter(!1),this.renderDoneOrInstructions()].join(" ");this.showMinError&&(n+=Cn.red(`You must select a minimum of ${this.minSelected} choices.`),this.showMinError=!1),n+=this.renderOptions(this.filteredOptions),this.out.write(this.clear+n),this.clear=Zu(n,this.out.columns)}};nl.exports=Sr});var ol=f((O0,sl)=>{var tl=H(),bd=An(),{style:rl,clear:yd}=an(),{erase:wd,cursor:il}=W(),vr=class extends bd{constructor(n={}){super(n),this.msg=n.message,this.value=n.initial,this.initialValue=!!n.initial,this.yesMsg=n.yes||"yes",this.yesOption=n.yesOption||"(Y/n)",this.noMsg=n.no||"no",this.noOption=n.noOption||"(y/N)",this.render()}reset(){this.value=this.initialValue,this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.value=this.value||!1,this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}_(n,t){return n.toLowerCase()==="y"?(this.value=!0,this.submit()):n.toLowerCase()==="n"?(this.value=!1,this.submit()):this.bell()}render(){this.closed||(this.firstRender?this.out.write(il.hide):this.out.write(yd(this.outputText,this.out.columns)),super.render(),this.outputText=[rl.symbol(this.done,this.aborted),tl.bold(this.msg),rl.delimiter(this.done),this.done?this.value?this.yesMsg:this.noMsg:tl.gray(this.initialValue?this.yesOption:this.noOption)].join(" "),this.out.write(wd.line+il.to(0)+this.outputText))}};sl.exports=vr});var ll=f((B0,ul)=>{"use strict";ul.exports={TextPrompt:su(),SelectPrompt:au(),TogglePrompt:du(),DatePrompt:Hu(),NumberPrompt:Uu(),MultiselectPrompt:br(),AutocompletePrompt:Ju(),AutocompleteMultiselectPrompt:el(),ConfirmPrompt:ol()}});var hl=f(al=>{"use strict";var z=al,Rd=ll(),Ve=e=>e;function Tn(e,n,t={}){return new Promise((r,i)=>{let s=new Rd[e](n),o=t.onAbort||Ve,u=t.onSubmit||Ve,a=t.onExit||Ve;s.on("state",n.onState||Ve),s.on("submit",h=>r(u(h))),s.on("exit",h=>r(a(h))),s.on("abort",h=>i(o(h)))})}z.text=e=>Tn("TextPrompt",e);z.password=e=>(e.style="password",z.text(e));z.invisible=e=>(e.style="invisible",z.text(e));z.number=e=>Tn("NumberPrompt",e);z.date=e=>Tn("DatePrompt",e);z.confirm=e=>Tn("ConfirmPrompt",e);z.list=e=>{let n=e.separator||",";return Tn("TextPrompt",e,{onSubmit:t=>t.split(n).map(r=>r.trim())})};z.toggle=e=>Tn("TogglePrompt",e);z.select=e=>Tn("SelectPrompt",e);z.multiselect=e=>{e.choices=[].concat(e.choices||[]);let n=t=>t.filter(r=>r.selected).map(r=>r.value);return Tn("MultiselectPrompt",e,{onAbort:n,onSubmit:n})};z.autocompleteMultiselect=e=>{e.choices=[].concat(e.choices||[]);let n=t=>t.filter(r=>r.selected).map(r=>r.value);return Tn("AutocompleteMultiselectPrompt",e,{onAbort:n,onSubmit:n})};var Sd=(e,n)=>Promise.resolve(n.filter(t=>t.title.slice(0,e.length).toLowerCase()===e.toLowerCase()));z.autocomplete=e=>(e.suggest=e.suggest||Sd,e.choices=[].concat(e.choices||[]),Tn("AutocompletePrompt",e))});var dl=f((H0,cl)=>{"use strict";var Fr=hl(),vd=["suggest","format","onState","validate","onRender","type"],_l=()=>{};async function vn(e=[],{onSubmit:n=_l,onCancel:t=_l}={}){let r={},i=vn._override||{};e=[].concat(e);let s,o,u,a,h,C,y=async(v,L,m=!1)=>{if(!(!m&&v.validate&&v.validate(L)!==!0))return v.format?await v.format(L,r):L};for(o of e)if({name:a,type:h}=o,typeof h=="function"&&(h=await h(s,{...r},o),o.type=h),!!h){for(let v in o){if(vd.includes(v))continue;let L=o[v];o[v]=typeof L=="function"?await L(s,{...r},C):L}if(C=o,typeof o.message!="string")throw new Error("prompt message is required");if({name:a,type:h}=o,Fr[h]===void 0)throw new Error(`prompt type (${h}) is not defined`);if(i[o.name]!==void 0&&(s=await y(o,i[o.name]),s!==void 0)){r[a]=s;continue}try{s=vn._injected?Fd(vn._injected,o.initial):await Fr[h](o),r[a]=s=await y(o,s,!0),u=await n(o,s,r)}catch{u=!await t(o,r)}if(u)return r}return r}function Fd(e,n){let t=e.shift();if(t instanceof Error)throw t;return t===void 0?n:t}function $d(e){vn._injected=(vn._injected||[]).concat(e)}function xd(e){vn._override=Object.assign({},e)}cl.exports=Object.assign(vn,{prompt:vn,prompts:Fr,inject:$d,override:xd})});var Dl=f((W0,fl)=>{function Nd(e){e=(Array.isArray(e)?e:e.split(".")).map(Number);let n=0,t=process.versions.node.split(".").map(Number);for(;n<e.length;n++){if(t[n]>e[n])return!1;if(e[n]>t[n])return!0}return!1}fl.exports=Nd("8.6.0")?Ho():dl()});var pl=f((k0,Tl)=>{Tl.exports={profile:`---
name: GRACJAN
tagline: Software Developer \xB7 Working at Leaning Technologies
---

# about

- Role: Software Developer
- Status: Web Developer @ Leaning Technologies
- Location: Leeds, United Kingdom
- Email: personal@baryla.co.uk
- GitHub: github.com/ceriumin

# stack

- Languages: TypeScript, C++, C, JavaScript, Java, SQL
- Databases: SQLite, MySQL, Redis
- Frameworks: Node, Hono, React, Express, Svelte, SvelteKit, Astro
- Tools: Vite, Docker, Git, Cloudflare
`,about:`Hi. I am a Software Developer from an uninteresting place in Poland. I've lived in the UK all my life and graduated with a Bachelor's in Computer Science, currently working as a Web Developer at Leaning Technologies who make some cool stuff with WebAssembly. I made the product sites and web applications for BrowserPod. In-fact this demo is running using BrowserPod! Pretty awesome right?

I like making cool unique stuff, most of my projects are made to scratch my own itch, maybe one day I can convince people to use them. A lot of them are hardware related. I tend to gravitate towards more electronics side of things and bare metal, just interests me more. Would be a bit boring if all I liked was just computer stuff so I tend to also find solace in listening to vynil records and playing guitar. In-fact one of my projects is related to helping me stop procrastinating when playing Guitar or letting it collect dust.

You can check out some of my projects on the projects page, and if you want to chat you can shoot me an email at personal@baryla.co.uk ;)
`,projects:[`---
name: Project Treble
featured: true
summary: Smart Bluetooth device for musical instruments
status: Ongoing passion project
tech: React Native, TypeScript, Redux, Arduino, C++
---

Treble is an ongoing project designed as a smart device aimed to be placed on the instrument nicely and passively collect information such as playtime, climate, and other musical metrics. This will connect to a mobile phone via an application to display this data using Bluetooth BLE. I have created a prototype and aim to research and expand the capabilities and functionalities, with the aim of one day selling it to other customers.

For now it contains an ESP32 wired up to a Clock Module, Humidity + Temperature module and currently a piezoelectric sensor wired up to a non-inverting op-amp. The ESP32 simply runs a Fast-Fourier Transform on the sensor data to extract the musical metrics and use that data to show tuning information and log when the user begins playing etc.

It has been a major passion project of mine, as well as a way to scratch my own itch, as I tend to procrastinate playing on the Guitar and sometimes forget to or am unmotivated, and need a way to hold myself accountable. I really like fitness trackers and other IOT devices similar to the likes of this, and thought about creating such a device, and one day looking at customer feedback and gauging demand to sell it one day.
`,`---
name: NFC Student ID
featured: true
summary: NFC Student ID application + Reader
status: Dissertation, ongoing
tech: React Native, Kotlin, React, JavaScript, Node.JS, Express.JS, MySQL, Redis, Jest
---

This project was a project as part of my undergraduate dissertation on understanding benefits and drawbacks of replacing plastic RFID cards at my university with on-device NFC credentials. To support the research paper I have also created a demo of the device using React Native as a mock-up of a wallet application on Android (NFC APIs not available for developers on iOS), and took advantage of Native Bridging with Kotlin.

This was also supported by a reader created with a PN532 NFC chip, as well as an ESP32 microcontroller and some other additions like LEDs for feedback, as well as an RTC module. When a phone is tapped against the reader, the reader would verify the transaction to make sure it matches the required payload, and send it over HTTP to a RESTful API server running on my machine, which would do all the required validation and then compare it against a mock database with mock data to determine the students' attendance status.

I really liked the project and have decided to add onto it, with a work-in-progress dashboard using React and exploring other tools like caching using Redis.
`,`---
name: BrowserCode
summary: Web Application for running frameworks and tooling in the browser
status: Work at Leaning Technologies
tech: Svelte, Astro, Vite, Node.js, BrowserPod
link: https://browsercode.io
---

Part of my work portfolio of projects. This one is incredibly awesome and initially created a foundation for it and proved the possibilities the team imagined. The concept of BrowserCode involves using runtimes, as of writing the portfolio, node.js, to boot different types of JavaScript frameworks, Agent CLIs interacting with the filesystem such as Claude Code, and other tooling such as the likes of git.

The interesting part of this is the 'portals' functionality as part of BrowserPod. This involves a link which renders the port and updates as part of Hot Module Reloading. This creates an excellent tool for sandboxing frameworks in the browser, AI Agents and many other uses, all without leaving the browser.
`,`---
name: Whiskey Journal
summary: Laravel App to track your whiskey collection
status: Experimental
tech: Laravel, Breeze, Vue.JS, PHP, MySQL
---

Experimental Web Application for a Whiskey Tasting journal designed for enthusiasts who would like to record and store a digital collection of their drams they have collected and tried, as well as reflect on each ones flavours and experiences. The web app allows users to log key information such as the name, distillery, country of origin, age, notes, tasting date as well as a rating system.

The purpose of the project was an experimental application to get familiar with the PHP ecosystem and Laravel. I tend to enjoy sipping on whiskey but it becomes difficult to keep track of the ones I have bought and tasted overtime and this app was designed to solve that problem. It includes authentication, MVC design patterns, RESTful routing and laravel concepts such as Eloquent ORM and Factories.
`,`---
name: My Portfolio
summary: Terminal-based portfolio using BrowserPod
status: You are here
tech: Node.js, JavaScript, BrowserPod
link: https://browserpod.io
---

This is the interactive terminal-based portfolio you are interacting through now. The thing which separates this one from others is this is an actual working terminal. It is pretty cool tech, created by the awesome folks at Leaning Technologies.

The way it works is through BrowserPod which boots a Linux VM in the browser via WebAssembly, then this CLI is written into its filesystem and run with node. You can view the contents of the CLI application by running the 'cat' command followed by the path to the file you want to view. It is a very simple node.js application, and you can even modify it and launch the modified version through bash!
`],blog:[`---
title: Building a Terminal Portfolio with BrowserPod
date: 2026-09-01
readingTime: 6 min read
summary: How this site runs a real Linux VM in your browser and renders a CLI portfolio inside.
---

A lot of the portfolios nowadays, I can't lie are weak nowadays, certainly with the introduction of LLMs as it is easy to bang out a website in a few minutes describing your projects and whatnot.
It isn't as interesting or cool like it used to be to have your own website/portfolio. If you really want to do it, you probably would want to stand out from the pack. At least thats what I thought
as well. I decided to make something more interesting. Terminals are awesome, many developers probably find them like their second home, and a TUI portfolio would be neat, but I didn't want to make
people clone some project and add it to their global dependencies just to view some of my lame boring posts. I am not that interesting.

Everything you are reading here however, is a small NodeJS program running inside of an actual Linux VM, with the VM running inside of the Browser, compiled to WebAssembly. No server renders this
and there is no backend. It quite literally boots an operating system and hands you the shell, in the browser. Now that is cool.

If you would like to know how to do the same, well you're in the right place. I'm not going to go over how the TUI app is made, it isn't rocket science.

### How does this work?

The short version: there is no clever trick and no smoke. A real Linux machine boots in a
browser tab, Node starts inside it, and a small CLI draws everything you see.

## BrowserPod, and CheerpX underneath it

[BrowserPod](https://browserpod.io) is the thing I call \`boot()\` on, but the engine doing the
heavy lifting under it is **CheerpX** which is an x86 virtualization layer that runs entirely in the
browser. It is worth pulling apart what "runs a Linux VM in WebAssembly" actually means, because
it is doing more than the phrase lets on.

CheerpX is not an emulator that interprets one instruction at a time as that would be painfully
slow. It is a **binary translator**: it takes the actual x86 machine code of unmodified Linux
executables and translates it, in tiers, into WebAssembly that the browser's own JIT then
compiles down to native code. Hot paths get translated ahead of time and cached; cold code falls
back to a slower interpreter. So \`node\` running inside the tab is the real, stock \`node\` binary.

Around that sit the parts that make it a *system* rather than a CPU:

- A **Linux syscall layer** that services everything the guest asks for being \`open\`, \`read\`,
  \`mmap\`, \`clone\`, mapping it onto browser primitives.
- A **filesystem** backed by a read-only disk image streamed over HTTP in chunks (you only pay
  for the blocks you touch), with a **copy-on-write overlay** on top. Writes land in that overlay,
  not the image.
- A **virtual network stack**, which is unused here.

Two consequences fall out of that design and both show up in this repo:

> The VM's memory is a \`SharedArrayBuffer\`, and CheerpX runs the guest on a Web Worker off the
> main thread. Browsers only hand you a \`SharedArrayBuffer\` when the page is **cross-origin
> isolated** (the COOP and COEP headers). GitHub Pages can't set custom headers, which is
> why there's a \`coi-serviceworker.js\` in the page that installs those headers itself
> and reloads once on the first visit. This may be implemented differently depending on the
> hosting provider.

The second consequence is persistence. That copy-on-write overlay can be pinned to browser
storage (IndexedDB) with a key, the \`storageKey: 'key'\` I pass to \`boot()\`. Reload the tab and
the writable layer is still there, so the machine has a memory between visits instead of booting
fresh every time.

## The boot sequence

Here is the whole path, from a static tab to a shell drawing a portfolio:

\`\`\`diagram
   your browser tab  \u2014  no server, no backend once the assets load
   \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

   coi-serviceworker.js
        \u2514\u2500\u25B6 installs COOP / COEP  \u2192  cross-origin isolation
                                     (unlocks SharedArrayBuffer)
                                            \u2502 required by
                                            \u25BC
   script.js  \u2500\u2500\u25B6  BrowserPod.boot({ apiKey, storageKey })
        \u2502
        \u25BC
   \u250C\u2500 BrowserPod / CheerpX \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510
   \u2502  a full x86 Linux VM, x86 machine code translated to WebAssembly \u2502
   \u2502                                                                  \u2502
   \u2502  Linux kernel + userspace   \xB7   COW filesystem  \u21C4  IndexedDB     \u2502
   \u2502        \u2502  runs                                                   \u2502
   \u2502        \u25BC                                                         \u2502
   \u2502  node  bundle.js      \u2190 the entire CLI: deps + content baked in  \u2502
   \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518
        \u2502  stdout / stdin
        \u25BC
   xterm.js terminal  \u2500\u2500\u25B6  #console        
\`\`\`

Walking the wiring in [\`script.js\`](https://github.com/), it is only a handful of steps:

\`\`\`js title=script.js
const pod = await BrowserPod.boot({ apiKey, storageKey: 'key' });
const terminal = await pod.createDefaultTerminal(document.querySelector("#console"));

await pod.createDirectory("/project");

// The CLI is pre-bundled (deps + content baked in, see cli/build.js) so
// boot only has to write and run one file. No npm install inside the VM.
const contents = await (await fetch("./cli/dist/bundle.js")).text();
const file = await pod.createFile("/project/bundle.js", "utf-8");
await file.write(contents);
await file.close();

// Run the CLI inside the VM. You could theoretically run any Node program, and
// install it with \`npm install\` inside the VM. if you so wish. Check the last
// statement in this blog post.
await pod.run("node", ["bundle.js"], { echo: false, terminal, cwd: "/project" });
\`\`\`

The one detail that makes this snappy is that **the CLI is a single bundled file**. An
\`esbuild\` step (\`cli/build.js\`) inlines every dependency, \`chalk\`, \`figlet\`, the lot *and*
the Markdown content into one \`bundle.js\`. So booting the app never runs \`npm install\` inside
the VM; it writes exactly one file and runs \`node bundle.js\`. The VM boot dominates the wait and
the app itself starts the instant Node is up. Although if you so wish you can run \`npm install\`
and \`npm run build\` in the VM.

Building onto this, in one of my projects I mention BrowserCode. I helped build the foundations of it, and it has slightly become vibe-coded slop after I stopped working on it but
it is still awesome nevertheless. It pushes the limits of what you can do with BrowserPod, all in one big web application. This includes:

- Spinning up agent CLIs such as Codex and Claude Code, all which can interact with the filesystem. 
- Launchng node based frameworks, such as React, Svelte etc
- Launching a preview as a portal which can be shared with others with Hot Module Reloading.
- Git integration, including git cloning etc.

There are also plans for more runtimes I think including python and rust but to be fair I am not really updated on what is being added :P



`]}});var El=f((q0,gl)=>{function Md(e){let n=e.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);if(!n)return{data:{},body:e.trim()};let t={};for(let r of n[1].split(/\r?\n/)){let i=r.indexOf(":");if(i===-1)continue;let s=r.slice(0,i).trim(),o=r.slice(i+1).trim();o==="true"?o=!0:o==="false"&&(o=!1),t[s]=o}return{data:t,body:e.slice(n[0].length).trim()}}function Od(e){let n={},t=null;for(let r of e.split(/\r?\n/)){let i=r.match(/^#\s+(.+)/);if(i){t=i[1].trim().toLowerCase(),n[t]=[];continue}let s=r.match(/^-\s+(.+?):\s*(.*)$/);s&&t&&n[t].push([s[1].trim(),s[2].trim()])}return n}function Bd(e){let n=e.split(/\r?\n/),t=[],r=0,i=o=>{let u=o.join(" ").trim();u&&t.push({type:"text",value:u})},s=[];for(;r<n.length;){let o=n[r],u=o.match(/^```(\S*)\s*(?:title=(\S+))?/);if(u){i(s),s=[];let h=u[1]||"",C=u[2],y=[];for(r++;r<n.length&&!/^```/.test(n[r]);)y.push(n[r++]);r++,h==="diagram"?t.push({type:"diagram",value:y.join(`
`)}):t.push({type:"code",lang:h,title:C,value:y.join(`
`)});continue}let a=o.match(/^#{1,6}\s+(.+)/);if(a){i(s),s=[],t.push({type:"heading",value:a[1].trim()}),r++;continue}if(/^>\s?/.test(o)){i(s),s=[];let h=[];for(;r<n.length&&/^>\s?/.test(n[r]);)h.push(n[r].replace(/^>\s?/,"")),r++;t.push({type:"note",value:h.join(" ").trim()});continue}if(/^[-*]\s+/.test(o)){i(s),s=[];let h=[];for(;r<n.length&&/^[-*]\s+/.test(n[r]);)h.push(n[r].replace(/^[-*]\s+/,"").trim()),r++;t.push({type:"list",items:h});continue}if(o.trim()===""){i(s),s=[],r++;continue}s.push(o.trim()),r++}return i(s),t}gl.exports={parseFrontmatter:Md,parseSections:Od,parseBlocks:Bd}});var Nr=f((U0,Ll)=>{var Ye=pl(),{parseFrontmatter:xr,parseSections:Pd,parseBlocks:Hd}=El(),$r=xr(Ye.profile),ml=Pd($r.body),Wd={name:$r.data.name,tagline:$r.data.tagline,about:ml.about||[],stack:ml.stack||[]},kd=Ye.about.trim(),qd=Ye.projects.map(e=>{let{data:n,body:t}=xr(e);return{name:n.name,featured:n.featured===!0,summary:n.summary,status:n.status,tech:n.tech,link:n.link,overview:t}}),Ud=Ye.blog.map(e=>{let{data:n,body:t}=xr(e);return{title:n.title,date:n.date,readingTime:n.readingTime,summary:n.summary,body:Hd(t)}});Ll.exports={PROFILE:Wd,ABOUT:kd,PROJECTS:qd,POSTS:Ud}});var Ke=f((j0,Il)=>{var Mr=[],Al=0,V=(e,n)=>{Al>=n&&Mr.push(e)};V.WARN=1;V.INFO=2;V.DEBUG=3;V.reset=()=>{Mr=[]};V.setDebugLevel=e=>{Al=e};V.warn=e=>V(e,V.WARN);V.info=e=>V(e,V.INFO);V.debug=e=>V(e,V.DEBUG);V.debugMessages=()=>Mr;Il.exports=V});var bl=f((G0,Cl)=>{"use strict";Cl.exports=({onlyFirst:e=!1}={})=>{let n=["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)","(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))"].join("|");return new RegExp(n,e?void 0:"g")}});var wl=f((V0,yl)=>{"use strict";var jd=bl();yl.exports=e=>typeof e=="string"?e.replace(jd(),""):e});var Sl=f((Y0,Or)=>{"use strict";var Rl=e=>Number.isNaN(e)?!1:e>=4352&&(e<=4447||e===9001||e===9002||11904<=e&&e<=12871&&e!==12351||12880<=e&&e<=19903||19968<=e&&e<=42182||43360<=e&&e<=43388||44032<=e&&e<=55203||63744<=e&&e<=64255||65040<=e&&e<=65049||65072<=e&&e<=65131||65281<=e&&e<=65376||65504<=e&&e<=65510||110592<=e&&e<=110593||127488<=e&&e<=127569||131072<=e&&e<=262141);Or.exports=Rl;Or.exports.default=Rl});var Fl=f((K0,vl)=>{"use strict";vl.exports=function(){return/\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73)\uDB40\uDC7F|\uD83D\uDC68(?:\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68\uD83C\uDFFB|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFE])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D[\uDC66\uDC67])|[\u2695\u2696\u2708]\uFE0F|\uD83D[\uDC66\uDC67]|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|(?:\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708])\uFE0F|\uD83C\uDFFB\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C[\uDFFB-\uDFFF])|(?:\uD83E\uDDD1\uD83C\uDFFB\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)\uD83C\uDFFB|\uD83E\uDDD1(?:\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1)|(?:\uD83E\uDDD1\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69]))(?:\uD83C[\uDFFB-\uDFFE])|(?:\uD83E\uDDD1\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB\uDFFC])|\uD83D\uDC69(?:\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFB\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFC-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD]))|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|(?:\uD83E\uDDD1\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB-\uDFFD])|\uD83D\uDC69\u200D\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|(?:(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)\uFE0F|\uD83D\uDC6F|\uD83E[\uDD3C\uDDDE\uDDDF])\u200D[\u2640\u2642]|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|\u200D[\u2640\u2642])|\uD83C\uDFF4\u200D\u2620)\uFE0F|\uD83D\uDC69\u200D\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|\uD83D\uDC15\u200D\uD83E\uDDBA|\uD83D\uDC69\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC67|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDF6\uD83C\uDDE6|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDB5\uDDB6\uDDBB\uDDD2-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDED5\uDEEB\uDEEC\uDEF4-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])\uFE0F|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDC8F\uDC91\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1F\uDD26\uDD30-\uDD39\uDD3C-\uDD3E\uDDB5\uDDB6\uDDB8\uDDB9\uDDBB\uDDCD-\uDDCF\uDDD1-\uDDDD])/g}});var xl=f((X0,Br)=>{"use strict";var Gd=wl(),Vd=Sl(),Yd=Fl(),$l=e=>{if(typeof e!="string"||e.length===0||(e=Gd(e),e.length===0))return 0;e=e.replace(Yd(),"  ");let n=0;for(let t=0;t<e.length;t++){let r=e.codePointAt(t);r<=31||r>=127&&r<=159||r>=768&&r<=879||(r>65535&&t++,n+=Vd(r)?2:1)}return n};Br.exports=$l;Br.exports.default=$l});var Pr=f((z0,Bl)=>{var Nl=xl();function Xe(e){return e?/\u001b\[((?:\d*;){0,5}\d*)m/g:/\u001b\[(?:\d*;){0,5}\d*m/g}function pn(e){let n=Xe();return(""+e).replace(n,"").split(`
`).reduce(function(i,s){return Nl(s)>i?Nl(s):i},0)}function ge(e,n){return Array(n+1).join(e)}function Kd(e,n,t,r){let i=pn(e);if(n+1>=i){let s=n-i;switch(r){case"right":{e=ge(t,s)+e;break}case"center":{let o=Math.ceil(s/2),u=s-o;e=ge(t,u)+e+ge(t,o);break}default:{e=e+ge(t,s);break}}}return e}var Zn={};function Ee(e,n,t){n="\x1B["+n+"m",t="\x1B["+t+"m",Zn[n]={set:e,to:!0},Zn[t]={set:e,to:!1},Zn[e]={on:n,off:t}}Ee("bold",1,22);Ee("italics",3,23);Ee("underline",4,24);Ee("inverse",7,27);Ee("strikethrough",9,29);function Ml(e,n){let t=n[1]?parseInt(n[1].split(";")[0]):0;if(t>=30&&t<=39||t>=90&&t<=97){e.lastForegroundAdded=n[0];return}if(t>=40&&t<=49||t>=100&&t<=107){e.lastBackgroundAdded=n[0];return}if(t===0){for(let i in e)Object.prototype.hasOwnProperty.call(e,i)&&delete e[i];return}let r=Zn[n[0]];r&&(e[r.set]=r.to)}function Xd(e){let n=Xe(!0),t=n.exec(e),r={};for(;t!==null;)Ml(r,t),t=n.exec(e);return r}function Ol(e,n){let t=e.lastBackgroundAdded,r=e.lastForegroundAdded;return delete e.lastBackgroundAdded,delete e.lastForegroundAdded,Object.keys(e).forEach(function(i){e[i]&&(n+=Zn[i].off)}),t&&t!="\x1B[49m"&&(n+="\x1B[49m"),r&&r!="\x1B[39m"&&(n+="\x1B[39m"),n}function zd(e,n){let t=e.lastBackgroundAdded,r=e.lastForegroundAdded;return delete e.lastBackgroundAdded,delete e.lastForegroundAdded,Object.keys(e).forEach(function(i){e[i]&&(n=Zn[i].on+n)}),t&&t!="\x1B[49m"&&(n=t+n),r&&r!="\x1B[39m"&&(n=r+n),n}function Jd(e,n){if(e.length===pn(e))return e.substr(0,n);for(;pn(e)>n;)e=e.slice(0,-1);return e}function Zd(e,n){let t=Xe(!0),r=e.split(Xe()),i=0,s=0,o="",u,a={};for(;s<n;){u=t.exec(e);let h=r[i];if(i++,s+pn(h)>n&&(h=Jd(h,n-s)),o+=h,s+=pn(h),s<n){if(!u)break;o+=u[0],Ml(a,u)}}return Ol(a,o)}function Qd(e,n,t){if(t=t||"\u2026",pn(e)<=n)return e;n-=pn(t);let i=Zd(e,n);i+=t;let s="\x1B]8;;\x07";return e.includes(s)&&!i.includes(s)&&(i+=s),i}function nf(){return{chars:{top:"\u2500","top-mid":"\u252C","top-left":"\u250C","top-right":"\u2510",bottom:"\u2500","bottom-mid":"\u2534","bottom-left":"\u2514","bottom-right":"\u2518",left:"\u2502","left-mid":"\u251C",mid:"\u2500","mid-mid":"\u253C",right:"\u2502","right-mid":"\u2524",middle:"\u2502"},truncate:"\u2026",colWidths:[],rowHeights:[],colAligns:[],rowAligns:[],style:{"padding-left":1,"padding-right":1,head:["red"],border:["grey"],compact:!1},head:[]}}function ef(e,n){e=e||{},n=n||nf();let t=Object.assign({},n,e);return t.chars=Object.assign({},n.chars,e.chars),t.style=Object.assign({},n.style,e.style),t}function tf(e,n){let t=[],r=n.split(/(\s+)/g),i=[],s=0,o;for(let u=0;u<r.length;u+=2){let a=r[u],h=s+pn(a);s>0&&o&&(h+=o.length),h>e?(s!==0&&t.push(i.join("")),i=[a],s=pn(a)):(i.push(o||"",a),s=h),o=r[u+1]}return s&&t.push(i.join("")),t}function rf(e,n){let t=[],r="";function i(o,u){for(r.length&&u&&(r+=u),r+=o;r.length>e;)t.push(r.slice(0,e)),r=r.slice(e)}let s=n.split(/(\s+)/g);for(let o=0;o<s.length;o+=2)i(s[o],o&&s[o-1]);return r.length&&t.push(r),t}function sf(e,n,t=!0){let r=[];n=n.split(`
`);let i=t?tf:rf;for(let s=0;s<n.length;s++)r.push.apply(r,i(e,n[s]));return r}function of(e){let n={},t=[];for(let r=0;r<e.length;r++){let i=zd(n,e[r]);n=Xd(i);let s=Object.assign({},n);t.push(Ol(s,i))}return t}function uf(e,n){return["\x1B]","8",";",";",e||n,"\x07",n,"\x1B]","8",";",";","\x07"].join("")}Bl.exports={strlen:pn,repeat:ge,pad:Kd,truncate:Qd,mergeOptions:ef,wordWrap:sf,colorizeLines:of,hyperlink:uf}});var kl=f((J0,Wl)=>{var Hl={};Wl.exports=Hl;var Pl={reset:[0,0],bold:[1,22],dim:[2,22],italic:[3,23],underline:[4,24],inverse:[7,27],hidden:[8,28],strikethrough:[9,29],black:[30,39],red:[31,39],green:[32,39],yellow:[33,39],blue:[34,39],magenta:[35,39],cyan:[36,39],white:[37,39],gray:[90,39],grey:[90,39],brightRed:[91,39],brightGreen:[92,39],brightYellow:[93,39],brightBlue:[94,39],brightMagenta:[95,39],brightCyan:[96,39],brightWhite:[97,39],bgBlack:[40,49],bgRed:[41,49],bgGreen:[42,49],bgYellow:[43,49],bgBlue:[44,49],bgMagenta:[45,49],bgCyan:[46,49],bgWhite:[47,49],bgGray:[100,49],bgGrey:[100,49],bgBrightRed:[101,49],bgBrightGreen:[102,49],bgBrightYellow:[103,49],bgBrightBlue:[104,49],bgBrightMagenta:[105,49],bgBrightCyan:[106,49],bgBrightWhite:[107,49],blackBG:[40,49],redBG:[41,49],greenBG:[42,49],yellowBG:[43,49],blueBG:[44,49],magentaBG:[45,49],cyanBG:[46,49],whiteBG:[47,49]};Object.keys(Pl).forEach(function(e){var n=Pl[e],t=Hl[e]=[];t.open="\x1B["+n[0]+"m",t.close="\x1B["+n[1]+"m"})});var Ul=f((Z0,ql)=>{"use strict";ql.exports=function(e,n){n=n||process.argv;var t=n.indexOf("--"),r=/^-{1,2}/.test(e)?"":"--",i=n.indexOf(r+e);return i!==-1&&(t===-1?!0:i<t)}});var Gl=f((Q0,jl)=>{"use strict";var lf=require("os"),hn=Ul(),Y=process.env,Qn=void 0;hn("no-color")||hn("no-colors")||hn("color=false")?Qn=!1:(hn("color")||hn("colors")||hn("color=true")||hn("color=always"))&&(Qn=!0);"FORCE_COLOR"in Y&&(Qn=Y.FORCE_COLOR.length===0||parseInt(Y.FORCE_COLOR,10)!==0);function af(e){return e===0?!1:{level:e,hasBasic:!0,has256:e>=2,has16m:e>=3}}function hf(e){if(Qn===!1)return 0;if(hn("color=16m")||hn("color=full")||hn("color=truecolor"))return 3;if(hn("color=256"))return 2;if(e&&!e.isTTY&&Qn!==!0)return 0;var n=Qn?1:0;if(process.platform==="win32"){var t=lf.release().split(".");return Number(process.versions.node.split(".")[0])>=8&&Number(t[0])>=10&&Number(t[2])>=10586?Number(t[2])>=14931?3:2:1}if("CI"in Y)return["TRAVIS","CIRCLECI","APPVEYOR","GITLAB_CI"].some(function(i){return i in Y})||Y.CI_NAME==="codeship"?1:n;if("TEAMCITY_VERSION"in Y)return/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(Y.TEAMCITY_VERSION)?1:0;if("TERM_PROGRAM"in Y){var r=parseInt((Y.TERM_PROGRAM_VERSION||"").split(".")[0],10);switch(Y.TERM_PROGRAM){case"iTerm.app":return r>=3?3:2;case"Hyper":return 3;case"Apple_Terminal":return 2}}return/-256(color)?$/i.test(Y.TERM)?2:/^screen|^xterm|^vt100|^rxvt|color|ansi|cygwin|linux/i.test(Y.TERM)||"COLORTERM"in Y?1:(Y.TERM==="dumb",n)}function Hr(e){var n=hf(e);return af(n)}jl.exports={supportsColor:Hr,stdout:Hr(process.stdout),stderr:Hr(process.stderr)}});var Yl=f((nT,Vl)=>{Vl.exports=function(n,t){var r="";n=n||"Run the trap, drop the bass",n=n.split("");var i={a:["@","\u0104","\u023A","\u0245","\u0394","\u039B","\u0414"],b:["\xDF","\u0181","\u0243","\u026E","\u03B2","\u0E3F"],c:["\xA9","\u023B","\u03FE"],d:["\xD0","\u018A","\u0500","\u0501","\u0502","\u0503"],e:["\xCB","\u0115","\u018E","\u0258","\u03A3","\u03BE","\u04BC","\u0A6C"],f:["\u04FA"],g:["\u0262"],h:["\u0126","\u0195","\u04A2","\u04BA","\u04C7","\u050A"],i:["\u0F0F"],j:["\u0134"],k:["\u0138","\u04A0","\u04C3","\u051E"],l:["\u0139"],m:["\u028D","\u04CD","\u04CE","\u0520","\u0521","\u0D69"],n:["\xD1","\u014B","\u019D","\u0376","\u03A0","\u048A"],o:["\xD8","\xF5","\xF8","\u01FE","\u0298","\u047A","\u05DD","\u06DD","\u0E4F"],p:["\u01F7","\u048E"],q:["\u09CD"],r:["\xAE","\u01A6","\u0210","\u024C","\u0280","\u042F"],s:["\xA7","\u03DE","\u03DF","\u03E8"],t:["\u0141","\u0166","\u0373"],u:["\u01B1","\u054D"],v:["\u05D8"],w:["\u0428","\u0460","\u047C","\u0D70"],x:["\u04B2","\u04FE","\u04FC","\u04FD"],y:["\xA5","\u04B0","\u04CB"],z:["\u01B5","\u0240"]};return n.forEach(function(s){s=s.toLowerCase();var o=i[s]||[" "],u=Math.floor(Math.random()*o.length);typeof i[s]<"u"?r+=i[s][u]:r+=s}),r}});var Xl=f((eT,Kl)=>{Kl.exports=function(n,t){n=n||"   he is here   ";var r={up:["\u030D","\u030E","\u0304","\u0305","\u033F","\u0311","\u0306","\u0310","\u0352","\u0357","\u0351","\u0307","\u0308","\u030A","\u0342","\u0313","\u0308","\u034A","\u034B","\u034C","\u0303","\u0302","\u030C","\u0350","\u0300","\u0301","\u030B","\u030F","\u0312","\u0313","\u0314","\u033D","\u0309","\u0363","\u0364","\u0365","\u0366","\u0367","\u0368","\u0369","\u036A","\u036B","\u036C","\u036D","\u036E","\u036F","\u033E","\u035B","\u0346","\u031A"],down:["\u0316","\u0317","\u0318","\u0319","\u031C","\u031D","\u031E","\u031F","\u0320","\u0324","\u0325","\u0326","\u0329","\u032A","\u032B","\u032C","\u032D","\u032E","\u032F","\u0330","\u0331","\u0332","\u0333","\u0339","\u033A","\u033B","\u033C","\u0345","\u0347","\u0348","\u0349","\u034D","\u034E","\u0353","\u0354","\u0355","\u0356","\u0359","\u035A","\u0323"],mid:["\u0315","\u031B","\u0300","\u0301","\u0358","\u0321","\u0322","\u0327","\u0328","\u0334","\u0335","\u0336","\u035C","\u035D","\u035E","\u035F","\u0360","\u0362","\u0338","\u0337","\u0361"," \u0489"]},i=[].concat(r.up,r.down,r.mid);function s(a){var h=Math.floor(Math.random()*a);return h}function o(a){var h=!1;return i.filter(function(C){h=C===a}),h}function u(a,h){var C="",y,v;h=h||{},h.up=typeof h.up<"u"?h.up:!0,h.mid=typeof h.mid<"u"?h.mid:!0,h.down=typeof h.down<"u"?h.down:!0,h.size=typeof h.size<"u"?h.size:"maxi",a=a.split("");for(v in a)if(!o(v)){switch(C=C+a[v],y={up:0,down:0,mid:0},h.size){case"mini":y.up=s(8),y.mid=s(2),y.down=s(8);break;case"maxi":y.up=s(16)+3,y.mid=s(4)+1,y.down=s(64)+3;break;default:y.up=s(8)+1,y.mid=s(6)/2,y.down=s(8)+1;break}var L=["up","mid","down"];for(var m in L)for(var b=L[m],w=0;w<=y[b];w++)h[b]&&(C=C+r[b][s(r[b].length)])}return C}return u(n,t)}});var Jl=f((tT,zl)=>{zl.exports=function(e){return function(n,t,r){if(n===" ")return n;switch(t%3){case 0:return e.red(n);case 1:return e.white(n);case 2:return e.blue(n)}}}});var Ql=f((rT,Zl)=>{Zl.exports=function(e){return function(n,t,r){return t%2===0?n:e.inverse(n)}}});var ea=f((iT,na)=>{na.exports=function(e){var n=["red","yellow","green","blue","magenta"];return function(t,r,i){return t===" "?t:e[n[r++%n.length]](t)}}});var ra=f((sT,ta)=>{ta.exports=function(e){var n=["underline","inverse","grey","yellow","red","green","blue","white","cyan","magenta","brightYellow","brightRed","brightGreen","brightBlue","brightWhite","brightCyan","brightMagenta"];return function(t,r,i){return t===" "?t:e[n[Math.round(Math.random()*(n.length-2))]](t)}}});var aa=f((uT,la)=>{var x={};la.exports=x;x.themes={};var _f=require("util"),Pn=x.styles=kl(),sa=Object.defineProperties,cf=new RegExp(/[\r\n]+/g);x.supportsColor=Gl().supportsColor;typeof x.enabled>"u"&&(x.enabled=x.supportsColor()!==!1);x.enable=function(){x.enabled=!0};x.disable=function(){x.enabled=!1};x.stripColors=x.strip=function(e){return(""+e).replace(/\x1B\[\d+m/g,"")};var oT=x.stylize=function(n,t){if(!x.enabled)return n+"";var r=Pn[t];return!r&&t in x?x[t](n):r.open+n+r.close},df=/[|\\{}()[\]^$+*?.]/g,ff=function(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(df,"\\$&")};function oa(e){var n=function t(){return Tf.apply(t,arguments)};return n._styles=e,n.__proto__=Df,n}var ua=(function(){var e={};return Pn.grey=Pn.gray,Object.keys(Pn).forEach(function(n){Pn[n].closeRe=new RegExp(ff(Pn[n].close),"g"),e[n]={get:function(){return oa(this._styles.concat(n))}}}),e})(),Df=sa(function(){},ua);function Tf(){var e=Array.prototype.slice.call(arguments),n=e.map(function(o){return o!=null&&o.constructor===String?o:_f.inspect(o)}).join(" ");if(!x.enabled||!n)return n;for(var t=n.indexOf(`
`)!=-1,r=this._styles,i=r.length;i--;){var s=Pn[r[i]];n=s.open+n.replace(s.closeRe,s.open)+s.close,t&&(n=n.replace(cf,function(o){return s.close+o+s.open}))}return n}x.setTheme=function(e){if(typeof e=="string"){console.log("colors.setTheme now only accepts an object, not a string.  If you are trying to set a theme from a file, it is now your (the caller's) responsibility to require the file.  The old syntax looked like colors.setTheme(__dirname + '/../themes/generic-logging.js'); The new syntax looks like colors.setTheme(require(__dirname + '/../themes/generic-logging.js'));");return}for(var n in e)(function(t){x[t]=function(r){if(typeof e[t]=="object"){var i=r;for(var s in e[t])i=x[e[t][s]](i);return i}return x[e[t]](r)}})(n)};function pf(){var e={};return Object.keys(ua).forEach(function(n){e[n]={get:function(){return oa([n])}}}),e}var gf=function(n,t){var r=t.split("");return r=r.map(n),r.join("")};x.trap=Yl();x.zalgo=Xl();x.maps={};x.maps.america=Jl()(x);x.maps.zebra=Ql()(x);x.maps.rainbow=ea()(x);x.maps.random=ra()(x);for(ia in x.maps)(function(e){x[e]=function(n){return gf(x.maps[e],n)}})(ia);var ia;sa(x,pf())});var _a=f((lT,ha)=>{var Ef=aa();ha.exports=Ef});var Da=f((aT,ze)=>{var{info:mf,debug:fa}=Ke(),nn=Pr(),kr=class e{constructor(n){this.setOptions(n),this.x=null,this.y=null}setOptions(n){["boolean","number","bigint","string"].indexOf(typeof n)!==-1&&(n={content:""+n}),n=n||{},this.options=n;let t=n.content;if(["boolean","number","bigint","string"].indexOf(typeof t)!==-1)this.content=String(t);else if(!t)this.content=this.options.href||"";else throw new Error("Content needs to be a primitive, got: "+typeof t);this.colSpan=n.colSpan||1,this.rowSpan=n.rowSpan||1,this.options.href&&Object.defineProperty(this,"href",{get(){return this.options.href}})}mergeTableOptions(n,t){this.cells=t;let r=this.options.chars||{},i=n.chars,s=this.chars={};Af.forEach(function(a){Wr(r,i,a,s)}),this.truncate=this.options.truncate||n.truncate;let o=this.options.style=this.options.style||{},u=n.style;Wr(o,u,"padding-left",this),Wr(o,u,"padding-right",this),this.head=o.head||u.head,this.border=o.border||u.border,this.fixedWidth=n.colWidths[this.x],this.lines=this.computeLines(n),this.desiredWidth=nn.strlen(this.content)+this.paddingLeft+this.paddingRight,this.desiredHeight=this.lines.length}computeLines(n){let t=n.wordWrap||n.textWrap,{wordWrap:r=t}=this.options;if(this.fixedWidth&&r){if(this.fixedWidth-=this.paddingLeft+this.paddingRight,this.colSpan){let o=1;for(;o<this.colSpan;)this.fixedWidth+=n.colWidths[this.x+o],o++}let{wrapOnWordBoundary:i=!0}=n,{wrapOnWordBoundary:s=i}=this.options;return this.wrapLines(nn.wordWrap(this.fixedWidth,this.content,s))}return this.wrapLines(this.content.split(`
`))}wrapLines(n){let t=nn.colorizeLines(n);return this.href?t.map(r=>nn.hyperlink(this.href,r)):t}init(n){let t=this.x,r=this.y;this.widths=n.colWidths.slice(t,t+this.colSpan),this.heights=n.rowHeights.slice(r,r+this.rowSpan),this.width=this.widths.reduce(da,-1),this.height=this.heights.reduce(da,-1),this.hAlign=this.options.hAlign||n.colAligns[t],this.vAlign=this.options.vAlign||n.rowAligns[r],this.drawRight=t+this.colSpan==n.colWidths.length}draw(n,t){if(n=="top")return this.drawTop(this.drawRight);if(n=="bottom")return this.drawBottom(this.drawRight);let r=nn.truncate(this.content,10,this.truncate);n||mf(`${this.y}-${this.x}: ${this.rowSpan-n}x${this.colSpan} Cell ${r}`);let i=Math.max(this.height-this.lines.length,0),s;switch(this.vAlign){case"center":s=Math.ceil(i/2);break;case"bottom":s=i;break;default:s=0}if(n<s||n>=s+this.lines.length)return this.drawEmpty(this.drawRight,t);let o=this.lines.length>this.height&&n+1>=this.height;return this.drawLine(n-s,this.drawRight,o,t)}drawTop(n){let t=[];return this.cells?this.widths.forEach(function(r,i){t.push(this._topLeftChar(i)),t.push(nn.repeat(this.chars[this.y==0?"top":"mid"],r))},this):(t.push(this._topLeftChar(0)),t.push(nn.repeat(this.chars[this.y==0?"top":"mid"],this.width))),n&&t.push(this.chars[this.y==0?"topRight":"rightMid"]),this.wrapWithStyleColors("border",t.join(""))}_topLeftChar(n){let t=this.x+n,r;if(this.y==0)r=t==0?"topLeft":n==0?"topMid":"top";else if(t==0)r="leftMid";else if(r=n==0?"midMid":"bottomMid",this.cells&&(this.cells[this.y-1][t]instanceof e.ColSpanCell&&(r=n==0?"topMid":"mid"),n==0)){let s=1;for(;this.cells[this.y][t-s]instanceof e.ColSpanCell;)s++;this.cells[this.y][t-s]instanceof e.RowSpanCell&&(r="leftMid")}return this.chars[r]}wrapWithStyleColors(n,t){if(this[n]&&this[n].length)try{let r=_a();for(let i=this[n].length-1;i>=0;i--)r=r[this[n][i]];return r(t)}catch{return t}else return t}drawLine(n,t,r,i){let s=this.chars[this.x==0?"left":"middle"];if(this.x&&i&&this.cells){let v=this.cells[this.y+i][this.x-1];for(;v instanceof me;)v=this.cells[v.y][v.x-1];v instanceof Le||(s=this.chars.rightMid)}let o=nn.repeat(" ",this.paddingLeft),u=t?this.chars.right:"",a=nn.repeat(" ",this.paddingRight),h=this.lines[n],C=this.width-(this.paddingLeft+this.paddingRight);r&&(h+=this.truncate||"\u2026");let y=nn.truncate(h,C,this.truncate);return y=nn.pad(y,C," ",this.hAlign),y=o+y+a,this.stylizeLine(s,y,u)}stylizeLine(n,t,r){return n=this.wrapWithStyleColors("border",n),r=this.wrapWithStyleColors("border",r),this.y===0&&(t=this.wrapWithStyleColors("head",t)),n+t+r}drawBottom(n){let t=this.chars[this.x==0?"bottomLeft":"bottomMid"],r=nn.repeat(this.chars.bottom,this.width),i=n?this.chars.bottomRight:"";return this.wrapWithStyleColors("border",t+r+i)}drawEmpty(n,t){let r=this.chars[this.x==0?"left":"middle"];if(this.x&&t&&this.cells){let o=this.cells[this.y+t][this.x-1];for(;o instanceof me;)o=this.cells[o.y][o.x-1];o instanceof Le||(r=this.chars.rightMid)}let i=n?this.chars.right:"",s=nn.repeat(" ",this.width);return this.stylizeLine(r,s,i)}},me=class{constructor(){}draw(n){return typeof n=="number"&&fa(`${this.y}-${this.x}: 1x1 ColSpanCell`),""}init(){}mergeTableOptions(){}},Le=class{constructor(n){this.originalCell=n}init(n){let t=this.y,r=this.originalCell.y;this.cellOffset=t-r,this.offset=Lf(n.rowHeights,r,this.cellOffset)}draw(n){return n=="top"?this.originalCell.draw(this.offset,this.cellOffset):n=="bottom"?this.originalCell.draw("bottom"):(fa(`${this.y}-${this.x}: 1x${this.colSpan} RowSpanCell for ${this.originalCell.content}`),this.originalCell.draw(this.offset+1+n))}mergeTableOptions(){}};function ca(...e){return e.filter(n=>n!=null).shift()}function Wr(e,n,t,r){let i=t.split("-");i.length>1?(i[1]=i[1].charAt(0).toUpperCase()+i[1].substr(1),i=i.join(""),r[i]=ca(e[i],e[t],n[i],n[t])):r[t]=ca(e[t],n[t])}function Lf(e,n,t){let r=e[n];for(let i=1;i<t;i++)r+=1+e[n+i];return r}function da(e,n){return e+n+1}var Af=["top","top-mid","top-left","top-right","bottom","bottom-mid","bottom-left","bottom-right","left","left-mid","mid","mid-mid","right","right-mid","middle"];ze.exports=kr;ze.exports.ColSpanCell=me;ze.exports.RowSpanCell=Le});var ga=f((hT,pa)=>{var{warn:If,debug:Cf}=Ke(),qr=Da(),{ColSpanCell:bf,RowSpanCell:yf}=qr;(function(){function e(L,m){return L[m]>0?e(L,m+1):m}function n(L){let m={};L.forEach(function(b,w){let R=0;b.forEach(function(S){S.y=w,S.x=w?e(m,R):R;let P=S.rowSpan||1,G=S.colSpan||1;if(P>1)for(let xn=0;xn<G;xn++)m[S.x+xn]=P;R=S.x+G}),Object.keys(m).forEach(S=>{m[S]--,m[S]<1&&delete m[S]})})}function t(L){let m=0;return L.forEach(function(b){b.forEach(function(w){m=Math.max(m,w.x+(w.colSpan||1))})}),m}function r(L){return L.length}function i(L,m){let b=L.y,w=L.y-1+(L.rowSpan||1),R=m.y,S=m.y-1+(m.rowSpan||1),P=!(b>S||R>w),G=L.x,xn=L.x-1+(L.colSpan||1),st=m.x,ot=m.x-1+(m.colSpan||1),Ce=!(G>ot||st>xn);return P&&Ce}function s(L,m,b){let w=Math.min(L.length-1,b),R={x:m,y:b};for(let S=0;S<=w;S++){let P=L[S];for(let G=0;G<P.length;G++)if(i(R,P[G]))return!0}return!1}function o(L,m,b,w){for(let R=b;R<w;R++)if(s(L,R,m))return!1;return!0}function u(L){L.forEach(function(m,b){m.forEach(function(w){for(let R=1;R<w.rowSpan;R++){let S=new yf(w);S.x=w.x,S.y=w.y+R,S.colSpan=w.colSpan,h(S,L[b+R])}})})}function a(L){for(let m=L.length-1;m>=0;m--){let b=L[m];for(let w=0;w<b.length;w++){let R=b[w];for(let S=1;S<R.colSpan;S++){let P=new bf;P.x=R.x+S,P.y=R.y,b.splice(w+1,0,P)}}}}function h(L,m){let b=0;for(;b<m.length&&m[b].x<L.x;)b++;m.splice(b,0,L)}function C(L){let m=r(L),b=t(L);Cf(`Max rows: ${m}; Max cols: ${b}`);for(let w=0;w<m;w++)for(let R=0;R<b;R++)if(!s(L,R,w)){let S={x:R,y:w,colSpan:1,rowSpan:1};for(R++;R<b&&!s(L,R,w);)S.colSpan++,R++;let P=w+1;for(;P<m&&o(L,P,S.x,S.x+S.colSpan);)S.rowSpan++,P++;let G=new qr(S);G.x=S.x,G.y=S.y,If(`Missing cell at ${G.y}-${G.x}.`),h(G,L[w])}}function y(L){return L.map(function(m){if(!Array.isArray(m)){let b=Object.keys(m)[0];m=m[b],Array.isArray(m)?(m=m.slice(),m.unshift(b)):m=[b,m]}return m.map(function(b){return new qr(b)})})}function v(L){let m=y(L);return n(m),C(m),u(m),a(m),m}pa.exports={makeTableLayout:v,layoutTable:n,addRowSpanCells:u,maxWidth:t,fillInTable:C,computeWidths:Ta("colSpan","desiredWidth","x",1),computeHeights:Ta("rowSpan","desiredHeight","y",1)}})();function Ta(e,n,t,r){return function(i,s){let o=[],u=[],a={};s.forEach(function(h){h.forEach(function(C){(C[e]||1)>1?u.push(C):o[C[t]]=Math.max(o[C[t]]||0,C[n]||0,r)})}),i.forEach(function(h,C){typeof h=="number"&&(o[C]=h)});for(let h=u.length-1;h>=0;h--){let C=u[h],y=C[e],v=C[t],L=o[v],m=typeof i[v]=="number"?0:1;if(typeof L=="number")for(let b=1;b<y;b++)L+=1+o[v+b],typeof i[v+b]!="number"&&m++;else L=n==="desiredWidth"?C.desiredWidth-1:1,(!a[v]||a[v]<L)&&(a[v]=L);if(C[n]>L){let b=0;for(;m>0&&C[n]>L;){if(typeof i[v+b]!="number"){let w=Math.round((C[n]-L)/m);L+=w,o[v+b]+=w,m--}b++}}}Object.assign(i,o,a);for(let h=0;h<i.length;h++)i[h]=Math.max(r,i[h]||0)}}});var ma=f((_T,Ea)=>{var bn=Ke(),wf=Pr(),Ur=ga(),Je=class extends Array{constructor(n){super();let t=wf.mergeOptions(n);if(Object.defineProperty(this,"options",{value:t,enumerable:t.debug}),t.debug){switch(typeof t.debug){case"boolean":bn.setDebugLevel(bn.WARN);break;case"number":bn.setDebugLevel(t.debug);break;case"string":bn.setDebugLevel(parseInt(t.debug,10));break;default:bn.setDebugLevel(bn.WARN),bn.warn(`Debug option is expected to be boolean, number, or string. Received a ${typeof t.debug}`)}Object.defineProperty(this,"messages",{get(){return bn.debugMessages()}})}}toString(){let n=this,t=this.options.head&&this.options.head.length;t?(n=[this.options.head],this.length&&n.push.apply(n,this)):this.options.style.head=[];let r=Ur.makeTableLayout(n);r.forEach(function(s){s.forEach(function(o){o.mergeTableOptions(this.options,r)},this)},this),Ur.computeWidths(this.options.colWidths,r),Ur.computeHeights(this.options.rowHeights,r),r.forEach(function(s){s.forEach(function(o){o.init(this.options)},this)},this);let i=[];for(let s=0;s<r.length;s++){let o=r[s],u=this.options.rowHeights[s];(s===0||!this.options.style.compact||s==1&&t)&&jr(o,"top",i);for(let a=0;a<u;a++)jr(o,a,i);s+1==r.length&&jr(o,"bottom",i)}return i.join(`
`)}get width(){return this.toString().split(`
`)[0].length}};Je.reset=()=>bn.reset();function jr(e,n,t){let r=[];e.forEach(function(s){r.push(s.draw(n))});let i=r.join("");i.length&&t.push(i)}Ea.exports=Je});var Aa=f((cT,La)=>{La.exports=ma()});var et=f((dT,ba)=>{var Fn=oe(),Rf=Lt(),Sf=Aa(),{PROFILE:Ze,ABOUT:vf}=Nr(),q={accent:e=>Fn.cyan(e),accentDim:e=>Fn.cyan.dim(e),title:e=>Fn.bold.white(e),text:e=>Fn.white(e),dim:e=>Fn.gray(e),faint:e=>Fn.gray.dim(e),star:e=>Fn.yellow(e)},Ff=88,J="  ";function Qe(){return Math.min(process.stdout.columns||80,Ff)}function $f(e,n=["Small","Mini"]){let t=process.stdout.columns||80;for(let r of n){let i=Rf.textSync(e,{font:r});if(Math.max(...i.split(`
`).map(o=>o.length))<=t-2)return i.replace(/\s+$/,"")}return Fn.bold(e)}function Gr(e,n){return e.split(/\n{2,}/).map(t=>{let r=[],i="";for(let s of t.split(/\s+/).filter(Boolean))i&&(i+" "+s).length>n?(r.push(i),i=s):i=i?`${i} ${s}`:s;return i&&r.push(i),r.join(`
`)}).join(`

`)}function ne(e,n=J){return e.split(`
`).map(t=>n+t).join(`
`)}function Vr(e){let n=new Sf({chars:{top:"","top-mid":"","top-left":"","top-right":"",bottom:"","bottom-mid":"","bottom-left":"","bottom-right":"",left:"","left-mid":"",mid:"","mid-mid":"",right:"","right-mid":"",middle:"   "},style:{"padding-left":0,"padding-right":0}});for(let[t,r]of e)n.push([q.faint(t),q.text(r)]);return n.toString()}function Yr(){process.stdout.write("\x1B[2J\x1B[3J\x1B[H")}function nt(){let e=Qe()-J.length;return q.faint(J+"\u2500".repeat(Math.max(e,10)))}function Ia(e){console.log(J+q.faint("~/")+q.accent(e.toLowerCase())),console.log(nt())}function Ca(e){console.log(J+q.faint(e)),console.log()}function xf(){Yr(),console.log(),console.log(ne(q.accentDim($f(Ze.name)))),console.log(),console.log(J+q.dim(Ze.tagline)),console.log(nt()),console.log(),console.log(ne(Vr(Ze.about))),console.log()}function Nf(){Yr(),console.log(),Ia("about"),console.log();let e=Math.max(Qe()-J.length*2,30);console.log(ne(q.text(Gr(vf,e)))),console.log(),Ca("stack"),console.log(ne(Vr(Ze.stack)))}function Mf(e,n,t){let r=Math.max(Qe()-J.length*2,30),i=e.featured?q.star("\u2605 "):"";console.log(),console.log(J+i+q.title(e.name)+"   "+q.faint(`${n}/${t}`)),console.log(J+q.dim(e.summary)),e.status&&console.log(J+q.faint(e.status)),console.log(nt()),console.log(),console.log(ne(q.text(Gr(e.overview,r)))),console.log(),console.log(J+q.faint("tech")+"   "+q.text(e.tech)),e.link&&console.log(J+q.faint("link")+"   "+q.accent(e.link)),console.log()}ba.exports={C:q,PAD:J,cols:Qe,wrapText:Gr,indent:ne,rule:nt,table:Vr,subheading:Ca,renderHome:xf,renderAbout:Nf,renderProject:Mf,renderSectionBanner:Ia,clearScreen:Yr}});var Sa=f((fT,Ra)=>{var rn=oe(),Of=new Set("const let var function return if else for while do switch case break continue import from export default new class extends super async await try catch finally throw typeof instanceof of in yield void delete this".split(" ")),Bf=new Set("true false null undefined NaN Infinity".split(" ")),ya=e=>/[A-Za-z_$]/.test(e),wa=e=>/[A-Za-z0-9_$]/.test(e);function Pf(e){let n="",t=0,r=e.length;for(;t<r;){let i=e[t];if(i==="/"&&e[t+1]==="/"){n+=rn.gray(e.slice(t));break}if(i==='"'||i==="'"||i==="`"){let s=t+1;for(;s<r&&e[s]!==i;)e[s]==="\\"&&s++,s++;s=Math.min(s+1,r),n+=rn.green(e.slice(t,s)),t=s;continue}if(/[0-9]/.test(i)){let s=t+1;for(;s<r&&/[0-9._xXa-fA-F]/.test(e[s]);)s++;n+=rn.yellow(e.slice(t,s)),t=s;continue}if(ya(i)){let s=t+1;for(;s<r&&wa(e[s]);)s++;let o=e.slice(t,s),u=s;for(;u<r&&e[u]===" ";)u++;Of.has(o)?n+=rn.magenta(o):Bf.has(o)?n+=rn.yellow(o):e[u]==="("?n+=rn.blue(o):n+=o,t=s;continue}n+=i,t++}return n}function Hf(e){if(e.trimStart().startsWith("#"))return rn.gray(e);let t="",r=0,i=e.length,s=!0;for(;r<i;){let o=e[r];if(o==="#"){t+=rn.gray(e.slice(r));break}if(o==='"'||o==="'"){let u=r+1;for(;u<i&&e[u]!==o;)e[u]==="\\"&&u++,u++;u=Math.min(u+1,i),t+=rn.green(e.slice(r,u)),r=u;continue}if(o==="-"&&(r===0||e[r-1]===" ")){let u=r;for(;u<i&&e[u]!==" ";)u++;t+=rn.yellow(e.slice(r,u)),r=u;continue}if(ya(o)){let u=r+1;for(;u<i&&wa(e[u]);)u++;let a=e.slice(r,u);t+=s?rn.cyan(a):a,s=!1,r=u;continue}o!==" "&&(s=!1),t+=o,r++}return t}function Wf(e,n){switch((n||"").toLowerCase()){case"js":case"ts":case"javascript":case"typescript":return Pf(e);case"bash":case"sh":case"shell":return Hf(e);default:return rn.white(e)}}Ra.exports={highlight:Wf}});var xa=f((DT,$a)=>{var{highlight:kf}=Sa(),{C:Z,PAD:sn,cols:rt,wrapText:tt,indent:va,rule:qf,clearScreen:Uf}=et();function jf(e,n){return e.length<=n?e:e.slice(0,n-1)+"\u2026"}function Fa(e,n,t){let r=e.replace(/\n+$/,"").split(`
`),i=String(r.length).length,s=Math.max(rt()-sn.length-4-i,20);t&&console.log(sn+Z.faint(t)),r.forEach((o,u)=>{let a=String(u+1).padStart(i);console.log(sn+Z.faint("\u2502 ")+Z.faint(a)+"  "+kf(jf(o,s),n))})}var Gf=/[─│┌┐└┘├┤┬┴┼╱╲╭╮╰╯═║╔╗╚╝▲▼◀▶►◄→←↑↓↔•·]/;function Vf(e){for(let n of e.replace(/\n+$/,"").split(`
`)){let t="",r="",i=null,s=()=>{r&&(t+=i?Z.accentDim(r):Z.dim(r)),r=""};for(let o of n){let u=Gf.test(o);i!==null&&u!==i&&s(),r+=o,i=u}s(),console.log(sn+t)}}function Yf(e){let n=Math.max(rt()-sn.length-2,24);for(let t of tt(e,n).split(`
`))console.log(sn+Z.accent("\u258F ")+Z.faint(t))}function Kf(e){let n=Math.max(rt()-sn.length*2,30);switch(e.type){case"heading":console.log(),console.log(sn+Z.accent(e.value)),console.log();break;case"text":console.log(va(Z.text(tt(e.value,n)))),console.log();break;case"list":e.items.forEach((t,r)=>{r>0&&console.log(),tt(t,n-3).split(`
`).forEach((i,s)=>{console.log(sn+(s===0?Z.accent("\u203A "):"  ")+Z.text(i))})}),console.log();break;case"note":Yf(e.value),console.log();break;case"code":Fa(e.value,e.lang,e.title),console.log();break;case"diagram":Vf(e.value),console.log();break;default:break}}function Xf(e){Uf(),console.log(),console.log(sn+Z.title(e.title)),console.log(sn+Z.faint(`${e.date}  \xB7  ${e.readingTime}`)),console.log(),console.log(va(Z.dim(tt(e.summary,Math.max(rt()-sn.length*2,30))))),console.log(qf()),console.log();for(let n of e.body)Kf(n)}$a.exports={renderPost:Xf,renderCodeBlock:Fa}});var Ma=f((TT,Na)=>{var{spawn:zf}=require("child_process"),$n=oe();function Jf(){return new Promise(e=>{console.log($n.cyan("   Dropping into bash \u2014 type ")+$n.white("exit")+$n.cyan(` to come back.
`)),console.log($n.gray("   You can do anything, including running npm commands.")),console.log($n.gray("   By anything this means also breaking the application.")),process.stdin.isTTY&&process.stdin.setRawMode(!1),process.stdin.pause();let n=zf("bash",["-i"],{stdio:"inherit"});n.on("error",t=>{console.log($n.red("   \u2716 ")+$n.gray(`could not start bash: ${t.message}`)),e()}),n.on("close",()=>{console.log($n.cyan(`
   Back to the menu.
`)),e()})})}Na.exports={runBash:Jf}});var Ha=f((pT,Pa)=>{var Zf=Dl(),{PROJECTS:ee,POSTS:Oa}=Nr(),{C:Ae,renderHome:Kr,renderAbout:Qf,renderProject:nD,renderSectionBanner:Ba,clearScreen:Xr}=et(),{renderPost:eD}=xa(),{runBash:tD}=Ma(),Hn="__back__";async function Ie(e,n,t){let{value:r}=await Zf({type:"select",name:"value",message:e,hint:"\u2191\u2193 navigate \xB7 \u21B5 select",warn:t||"- unavailable",choices:n,limit:n.length});return r}async function rD(e){let n=e;for(;;){let t=ee.length;Xr(),console.log(),nD(ee[n],n+1,t);let r=ee[(n+1)%t],i=ee[(n-1+t)%t],s=await Ie(Ae.dim(ee[n].name),[{title:"Next",value:1,description:r.name},{title:"Previous",value:-1,description:i.name},{title:"\u2190 Back to the list",value:Hn}]);if(s===void 0||s===Hn)return;n=(n+s+t)%t}}async function iD(){for(;;){Xr(),console.log(),Ba("Projects"),console.log();let e=ee.map((t,r)=>({title:(t.featured?"\u2605 ":"  ")+t.name,value:r,description:t.summary}));e.push({title:"\u2190 Back",value:Hn});let n=await Ie(Ae.dim("Pick a project"),e);if(n===void 0||n===Hn)return;await rD(n)}}async function sD(){for(;;){Xr(),console.log(),Ba("Blog"),console.log();let e=Oa.map((r,i)=>({title:r.title,value:i,description:`${r.date} \xB7 ${r.readingTime}`}));e.push({title:"\u2190 Back",value:Hn});let n=await Ie(Ae.dim("Pick a post"),e);if(n===void 0||n===Hn||(eD(Oa[n]),console.log(),await Ie(Ae.dim("End of post"),[{title:"\u2190 Back to the blog",value:Hn}])===void 0))return}}async function oD(){for(Kr();;){let e=await Ie(Ae.dim("Where to?"),[{title:"About",value:"about",description:"Who I am"},{title:"Projects",value:"projects",description:"Selected work"},{title:"Blog",value:"blog",description:"Writing"},{title:"Shell",value:"shell",description:"Drop into bash inside the VM"}]);switch(console.log(),e){case"about":Qf();break;case"projects":await iD(),Kr();break;case"blog":await sD(),Kr();break;case"shell":await tD();break;default:return}console.log()}}Pa.exports={homeMenu:oD}});var it=oe();Pi();var{homeMenu:uD}=Ha(),{clearScreen:lD}=et();process.stdout.isTTY&&it.level<2&&(it.level=2);var zr=e=>new Promise(n=>setTimeout(n,e));async function aD(){lD(),console.log();let e=["establishing session","mounting /project","loading modules","warming terminal"];for(let n of e)process.stdout.write(it.gray.dim(`   \xB7  ${n}`)),await zr(140),process.stdout.write(it.cyan.dim(`  ok
`)),await zr(60);await zr(160)}async function hD(){await aD(),await uD()}hD();
