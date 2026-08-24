var f=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var ni=f((qD,ei)=>{"use strict";ei.exports={aliceblue:[240,248,255],antiquewhite:[250,235,215],aqua:[0,255,255],aquamarine:[127,255,212],azure:[240,255,255],beige:[245,245,220],bisque:[255,228,196],black:[0,0,0],blanchedalmond:[255,235,205],blue:[0,0,255],blueviolet:[138,43,226],brown:[165,42,42],burlywood:[222,184,135],cadetblue:[95,158,160],chartreuse:[127,255,0],chocolate:[210,105,30],coral:[255,127,80],cornflowerblue:[100,149,237],cornsilk:[255,248,220],crimson:[220,20,60],cyan:[0,255,255],darkblue:[0,0,139],darkcyan:[0,139,139],darkgoldenrod:[184,134,11],darkgray:[169,169,169],darkgreen:[0,100,0],darkgrey:[169,169,169],darkkhaki:[189,183,107],darkmagenta:[139,0,139],darkolivegreen:[85,107,47],darkorange:[255,140,0],darkorchid:[153,50,204],darkred:[139,0,0],darksalmon:[233,150,122],darkseagreen:[143,188,143],darkslateblue:[72,61,139],darkslategray:[47,79,79],darkslategrey:[47,79,79],darkturquoise:[0,206,209],darkviolet:[148,0,211],deeppink:[255,20,147],deepskyblue:[0,191,255],dimgray:[105,105,105],dimgrey:[105,105,105],dodgerblue:[30,144,255],firebrick:[178,34,34],floralwhite:[255,250,240],forestgreen:[34,139,34],fuchsia:[255,0,255],gainsboro:[220,220,220],ghostwhite:[248,248,255],gold:[255,215,0],goldenrod:[218,165,32],gray:[128,128,128],green:[0,128,0],greenyellow:[173,255,47],grey:[128,128,128],honeydew:[240,255,240],hotpink:[255,105,180],indianred:[205,92,92],indigo:[75,0,130],ivory:[255,255,240],khaki:[240,230,140],lavender:[230,230,250],lavenderblush:[255,240,245],lawngreen:[124,252,0],lemonchiffon:[255,250,205],lightblue:[173,216,230],lightcoral:[240,128,128],lightcyan:[224,255,255],lightgoldenrodyellow:[250,250,210],lightgray:[211,211,211],lightgreen:[144,238,144],lightgrey:[211,211,211],lightpink:[255,182,193],lightsalmon:[255,160,122],lightseagreen:[32,178,170],lightskyblue:[135,206,250],lightslategray:[119,136,153],lightslategrey:[119,136,153],lightsteelblue:[176,196,222],lightyellow:[255,255,224],lime:[0,255,0],limegreen:[50,205,50],linen:[250,240,230],magenta:[255,0,255],maroon:[128,0,0],mediumaquamarine:[102,205,170],mediumblue:[0,0,205],mediumorchid:[186,85,211],mediumpurple:[147,112,219],mediumseagreen:[60,179,113],mediumslateblue:[123,104,238],mediumspringgreen:[0,250,154],mediumturquoise:[72,209,204],mediumvioletred:[199,21,133],midnightblue:[25,25,112],mintcream:[245,255,250],mistyrose:[255,228,225],moccasin:[255,228,181],navajowhite:[255,222,173],navy:[0,0,128],oldlace:[253,245,230],olive:[128,128,0],olivedrab:[107,142,35],orange:[255,165,0],orangered:[255,69,0],orchid:[218,112,214],palegoldenrod:[238,232,170],palegreen:[152,251,152],paleturquoise:[175,238,238],palevioletred:[219,112,147],papayawhip:[255,239,213],peachpuff:[255,218,185],peru:[205,133,63],pink:[255,192,203],plum:[221,160,221],powderblue:[176,224,230],purple:[128,0,128],rebeccapurple:[102,51,153],red:[255,0,0],rosybrown:[188,143,143],royalblue:[65,105,225],saddlebrown:[139,69,19],salmon:[250,128,114],sandybrown:[244,164,96],seagreen:[46,139,87],seashell:[255,245,238],sienna:[160,82,45],silver:[192,192,192],skyblue:[135,206,235],slateblue:[106,90,205],slategray:[112,128,144],slategrey:[112,128,144],snow:[255,250,250],springgreen:[0,255,127],steelblue:[70,130,180],tan:[210,180,140],teal:[0,128,128],thistle:[216,191,216],tomato:[255,99,71],turquoise:[64,224,208],violet:[238,130,238],wheat:[245,222,179],white:[255,255,255],whitesmoke:[245,245,245],yellow:[255,255,0],yellowgreen:[154,205,50]}});var it=f((UD,ri)=>{var rn=ni(),ti={};for(let n of Object.keys(rn))ti[rn[n]]=n;var b={rgb:{channels:3,labels:"rgb"},hsl:{channels:3,labels:"hsl"},hsv:{channels:3,labels:"hsv"},hwb:{channels:3,labels:"hwb"},cmyk:{channels:4,labels:"cmyk"},xyz:{channels:3,labels:"xyz"},lab:{channels:3,labels:"lab"},lch:{channels:3,labels:"lch"},hex:{channels:1,labels:["hex"]},keyword:{channels:1,labels:["keyword"]},ansi16:{channels:1,labels:["ansi16"]},ansi256:{channels:1,labels:["ansi256"]},hcg:{channels:3,labels:["h","c","g"]},apple:{channels:3,labels:["r16","g16","b16"]},gray:{channels:1,labels:["gray"]}};ri.exports=b;for(let n of Object.keys(b)){if(!("channels"in b[n]))throw new Error("missing channels property: "+n);if(!("labels"in b[n]))throw new Error("missing channel labels property: "+n);if(b[n].labels.length!==b[n].channels)throw new Error("channel and label counts mismatch: "+n);let{channels:e,labels:t}=b[n];delete b[n].channels,delete b[n].labels,Object.defineProperty(b[n],"channels",{value:e}),Object.defineProperty(b[n],"labels",{value:t})}b.rgb.hsl=function(n){let e=n[0]/255,t=n[1]/255,r=n[2]/255,i=Math.min(e,t,r),s=Math.max(e,t,r),u=s-i,o,a;s===i?o=0:e===s?o=(t-r)/u:t===s?o=2+(r-e)/u:r===s&&(o=4+(e-t)/u),o=Math.min(o*60,360),o<0&&(o+=360);let l=(i+s)/2;return s===i?a=0:l<=.5?a=u/(s+i):a=u/(2-s-i),[o,a*100,l*100]};b.rgb.hsv=function(n){let e,t,r,i,s,u=n[0]/255,o=n[1]/255,a=n[2]/255,l=Math.max(u,o,a),m=l-Math.min(u,o,a),I=function(w){return(l-w)/6/m+1/2};return m===0?(i=0,s=0):(s=m/l,e=I(u),t=I(o),r=I(a),u===l?i=r-t:o===l?i=1/3+e-r:a===l&&(i=2/3+t-e),i<0?i+=1:i>1&&(i-=1)),[i*360,s*100,l*100]};b.rgb.hwb=function(n){let e=n[0],t=n[1],r=n[2],i=b.rgb.hsl(n)[0],s=1/255*Math.min(e,Math.min(t,r));return r=1-1/255*Math.max(e,Math.max(t,r)),[i,s*100,r*100]};b.rgb.cmyk=function(n){let e=n[0]/255,t=n[1]/255,r=n[2]/255,i=Math.min(1-e,1-t,1-r),s=(1-e-i)/(1-i)||0,u=(1-t-i)/(1-i)||0,o=(1-r-i)/(1-i)||0;return[s*100,u*100,o*100,i*100]};function ch(n,e){return(n[0]-e[0])**2+(n[1]-e[1])**2+(n[2]-e[2])**2}b.rgb.keyword=function(n){let e=ti[n];if(e)return e;let t=1/0,r;for(let i of Object.keys(rn)){let s=rn[i],u=ch(n,s);u<t&&(t=u,r=i)}return r};b.keyword.rgb=function(n){return rn[n]};b.rgb.xyz=function(n){let e=n[0]/255,t=n[1]/255,r=n[2]/255;e=e>.04045?((e+.055)/1.055)**2.4:e/12.92,t=t>.04045?((t+.055)/1.055)**2.4:t/12.92,r=r>.04045?((r+.055)/1.055)**2.4:r/12.92;let i=e*.4124+t*.3576+r*.1805,s=e*.2126+t*.7152+r*.0722,u=e*.0193+t*.1192+r*.9505;return[i*100,s*100,u*100]};b.rgb.lab=function(n){let e=b.rgb.xyz(n),t=e[0],r=e[1],i=e[2];t/=95.047,r/=100,i/=108.883,t=t>.008856?t**(1/3):7.787*t+16/116,r=r>.008856?r**(1/3):7.787*r+16/116,i=i>.008856?i**(1/3):7.787*i+16/116;let s=116*r-16,u=500*(t-r),o=200*(r-i);return[s,u,o]};b.hsl.rgb=function(n){let e=n[0]/360,t=n[1]/100,r=n[2]/100,i,s,u;if(t===0)return u=r*255,[u,u,u];r<.5?i=r*(1+t):i=r+t-r*t;let o=2*r-i,a=[0,0,0];for(let l=0;l<3;l++)s=e+1/3*-(l-1),s<0&&s++,s>1&&s--,6*s<1?u=o+(i-o)*6*s:2*s<1?u=i:3*s<2?u=o+(i-o)*(2/3-s)*6:u=o,a[l]=u*255;return a};b.hsl.hsv=function(n){let e=n[0],t=n[1]/100,r=n[2]/100,i=t,s=Math.max(r,.01);r*=2,t*=r<=1?r:2-r,i*=s<=1?s:2-s;let u=(r+t)/2,o=r===0?2*i/(s+i):2*t/(r+t);return[e,o*100,u*100]};b.hsv.rgb=function(n){let e=n[0]/60,t=n[1]/100,r=n[2]/100,i=Math.floor(e)%6,s=e-Math.floor(e),u=255*r*(1-t),o=255*r*(1-t*s),a=255*r*(1-t*(1-s));switch(r*=255,i){case 0:return[r,a,u];case 1:return[o,r,u];case 2:return[u,r,a];case 3:return[u,o,r];case 4:return[a,u,r];case 5:return[r,u,o]}};b.hsv.hsl=function(n){let e=n[0],t=n[1]/100,r=n[2]/100,i=Math.max(r,.01),s,u;u=(2-t)*r;let o=(2-t)*i;return s=t*i,s/=o<=1?o:2-o,s=s||0,u/=2,[e,s*100,u*100]};b.hwb.rgb=function(n){let e=n[0]/360,t=n[1]/100,r=n[2]/100,i=t+r,s;i>1&&(t/=i,r/=i);let u=Math.floor(6*e),o=1-r;s=6*e-u,(u&1)!==0&&(s=1-s);let a=t+s*(o-t),l,m,I;switch(u){default:case 6:case 0:l=o,m=a,I=t;break;case 1:l=a,m=o,I=t;break;case 2:l=t,m=o,I=a;break;case 3:l=t,m=a,I=o;break;case 4:l=a,m=t,I=o;break;case 5:l=o,m=t,I=a;break}return[l*255,m*255,I*255]};b.cmyk.rgb=function(n){let e=n[0]/100,t=n[1]/100,r=n[2]/100,i=n[3]/100,s=1-Math.min(1,e*(1-i)+i),u=1-Math.min(1,t*(1-i)+i),o=1-Math.min(1,r*(1-i)+i);return[s*255,u*255,o*255]};b.xyz.rgb=function(n){let e=n[0]/100,t=n[1]/100,r=n[2]/100,i,s,u;return i=e*3.2406+t*-1.5372+r*-.4986,s=e*-.9689+t*1.8758+r*.0415,u=e*.0557+t*-.204+r*1.057,i=i>.0031308?1.055*i**(1/2.4)-.055:i*12.92,s=s>.0031308?1.055*s**(1/2.4)-.055:s*12.92,u=u>.0031308?1.055*u**(1/2.4)-.055:u*12.92,i=Math.min(Math.max(0,i),1),s=Math.min(Math.max(0,s),1),u=Math.min(Math.max(0,u),1),[i*255,s*255,u*255]};b.xyz.lab=function(n){let e=n[0],t=n[1],r=n[2];e/=95.047,t/=100,r/=108.883,e=e>.008856?e**(1/3):7.787*e+16/116,t=t>.008856?t**(1/3):7.787*t+16/116,r=r>.008856?r**(1/3):7.787*r+16/116;let i=116*t-16,s=500*(e-t),u=200*(t-r);return[i,s,u]};b.lab.xyz=function(n){let e=n[0],t=n[1],r=n[2],i,s,u;s=(e+16)/116,i=t/500+s,u=s-r/200;let o=s**3,a=i**3,l=u**3;return s=o>.008856?o:(s-16/116)/7.787,i=a>.008856?a:(i-16/116)/7.787,u=l>.008856?l:(u-16/116)/7.787,i*=95.047,s*=100,u*=108.883,[i,s,u]};b.lab.lch=function(n){let e=n[0],t=n[1],r=n[2],i;i=Math.atan2(r,t)*360/2/Math.PI,i<0&&(i+=360);let u=Math.sqrt(t*t+r*r);return[e,u,i]};b.lch.lab=function(n){let e=n[0],t=n[1],i=n[2]/360*2*Math.PI,s=t*Math.cos(i),u=t*Math.sin(i);return[e,s,u]};b.rgb.ansi16=function(n,e=null){let[t,r,i]=n,s=e===null?b.rgb.hsv(n)[2]:e;if(s=Math.round(s/50),s===0)return 30;let u=30+(Math.round(i/255)<<2|Math.round(r/255)<<1|Math.round(t/255));return s===2&&(u+=60),u};b.hsv.ansi16=function(n){return b.rgb.ansi16(b.hsv.rgb(n),n[2])};b.rgb.ansi256=function(n){let e=n[0],t=n[1],r=n[2];return e===t&&t===r?e<8?16:e>248?231:Math.round((e-8)/247*24)+232:16+36*Math.round(e/255*5)+6*Math.round(t/255*5)+Math.round(r/255*5)};b.ansi16.rgb=function(n){let e=n%10;if(e===0||e===7)return n>50&&(e+=3.5),e=e/10.5*255,[e,e,e];let t=(~~(n>50)+1)*.5,r=(e&1)*t*255,i=(e>>1&1)*t*255,s=(e>>2&1)*t*255;return[r,i,s]};b.ansi256.rgb=function(n){if(n>=232){let s=(n-232)*10+8;return[s,s,s]}n-=16;let e,t=Math.floor(n/36)/5*255,r=Math.floor((e=n%36)/6)/5*255,i=e%6/5*255;return[t,r,i]};b.rgb.hex=function(n){let t=(((Math.round(n[0])&255)<<16)+((Math.round(n[1])&255)<<8)+(Math.round(n[2])&255)).toString(16).toUpperCase();return"000000".substring(t.length)+t};b.hex.rgb=function(n){let e=n.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);if(!e)return[0,0,0];let t=e[0];e[0].length===3&&(t=t.split("").map(o=>o+o).join(""));let r=parseInt(t,16),i=r>>16&255,s=r>>8&255,u=r&255;return[i,s,u]};b.rgb.hcg=function(n){let e=n[0]/255,t=n[1]/255,r=n[2]/255,i=Math.max(Math.max(e,t),r),s=Math.min(Math.min(e,t),r),u=i-s,o,a;return u<1?o=s/(1-u):o=0,u<=0?a=0:i===e?a=(t-r)/u%6:i===t?a=2+(r-e)/u:a=4+(e-t)/u,a/=6,a%=1,[a*360,u*100,o*100]};b.hsl.hcg=function(n){let e=n[1]/100,t=n[2]/100,r=t<.5?2*e*t:2*e*(1-t),i=0;return r<1&&(i=(t-.5*r)/(1-r)),[n[0],r*100,i*100]};b.hsv.hcg=function(n){let e=n[1]/100,t=n[2]/100,r=e*t,i=0;return r<1&&(i=(t-r)/(1-r)),[n[0],r*100,i*100]};b.hcg.rgb=function(n){let e=n[0]/360,t=n[1]/100,r=n[2]/100;if(t===0)return[r*255,r*255,r*255];let i=[0,0,0],s=e%1*6,u=s%1,o=1-u,a=0;switch(Math.floor(s)){case 0:i[0]=1,i[1]=u,i[2]=0;break;case 1:i[0]=o,i[1]=1,i[2]=0;break;case 2:i[0]=0,i[1]=1,i[2]=u;break;case 3:i[0]=0,i[1]=o,i[2]=1;break;case 4:i[0]=u,i[1]=0,i[2]=1;break;default:i[0]=1,i[1]=0,i[2]=o}return a=(1-t)*r,[(t*i[0]+a)*255,(t*i[1]+a)*255,(t*i[2]+a)*255]};b.hcg.hsv=function(n){let e=n[1]/100,t=n[2]/100,r=e+t*(1-e),i=0;return r>0&&(i=e/r),[n[0],i*100,r*100]};b.hcg.hsl=function(n){let e=n[1]/100,r=n[2]/100*(1-e)+.5*e,i=0;return r>0&&r<.5?i=e/(2*r):r>=.5&&r<1&&(i=e/(2*(1-r))),[n[0],i*100,r*100]};b.hcg.hwb=function(n){let e=n[1]/100,t=n[2]/100,r=e+t*(1-e);return[n[0],(r-e)*100,(1-r)*100]};b.hwb.hcg=function(n){let e=n[1]/100,r=1-n[2]/100,i=r-e,s=0;return i<1&&(s=(r-i)/(1-i)),[n[0],i*100,s*100]};b.apple.rgb=function(n){return[n[0]/65535*255,n[1]/65535*255,n[2]/65535*255]};b.rgb.apple=function(n){return[n[0]/255*65535,n[1]/255*65535,n[2]/255*65535]};b.gray.rgb=function(n){return[n[0]/100*255,n[0]/100*255,n[0]/100*255]};b.gray.hsl=function(n){return[0,0,n[0]]};b.gray.hsv=b.gray.hsl;b.gray.hwb=function(n){return[0,100,n[0]]};b.gray.cmyk=function(n){return[0,0,0,n[0]]};b.gray.lab=function(n){return[n[0],0,0]};b.gray.hex=function(n){let e=Math.round(n[0]/100*255)&255,r=((e<<16)+(e<<8)+e).toString(16).toUpperCase();return"000000".substring(r.length)+r};b.rgb.gray=function(n){return[(n[0]+n[1]+n[2])/3/255*100]}});var si=f((GD,ii)=>{var Cn=it();function dh(){let n={},e=Object.keys(Cn);for(let t=e.length,r=0;r<t;r++)n[e[r]]={distance:-1,parent:null};return n}function fh(n){let e=dh(),t=[n];for(e[n].distance=0;t.length;){let r=t.pop(),i=Object.keys(Cn[r]);for(let s=i.length,u=0;u<s;u++){let o=i[u],a=e[o];a.distance===-1&&(a.distance=e[r].distance+1,a.parent=r,t.unshift(o))}}return e}function Dh(n,e){return function(t){return e(n(t))}}function Th(n,e){let t=[e[n].parent,n],r=Cn[e[n].parent][n],i=e[n].parent;for(;e[i].parent;)t.unshift(e[i].parent),r=Dh(Cn[e[i].parent][i],r),i=e[i].parent;return r.conversion=t,r}ii.exports=function(n){let e=fh(n),t={},r=Object.keys(e);for(let i=r.length,s=0;s<i;s++){let u=r[s];e[u].parent!==null&&(t[u]=Th(u,e))}return t}});var oi=f((jD,ui)=>{var st=it(),ph=si(),Be={},Eh=Object.keys(st);function gh(n){let e=function(...t){let r=t[0];return r==null?r:(r.length>1&&(t=r),n(t))};return"conversion"in n&&(e.conversion=n.conversion),e}function Lh(n){let e=function(...t){let r=t[0];if(r==null)return r;r.length>1&&(t=r);let i=n(t);if(typeof i=="object")for(let s=i.length,u=0;u<s;u++)i[u]=Math.round(i[u]);return i};return"conversion"in n&&(e.conversion=n.conversion),e}Eh.forEach(n=>{Be[n]={},Object.defineProperty(Be[n],"channels",{value:st[n].channels}),Object.defineProperty(Be[n],"labels",{value:st[n].labels});let e=ph(n);Object.keys(e).forEach(r=>{let i=e[r];Be[n][r]=Lh(i),Be[n][r].raw=gh(i)})});ui.exports=Be});var ot=f((VD,ci)=>{"use strict";var li=(n,e)=>(...t)=>`\x1B[${n(...t)+e}m`,ai=(n,e)=>(...t)=>{let r=n(...t);return`\x1B[${38+e};5;${r}m`},hi=(n,e)=>(...t)=>{let r=n(...t);return`\x1B[${38+e};2;${r[0]};${r[1]};${r[2]}m`},bn=n=>n,_i=(n,e,t)=>[n,e,t],Pe=(n,e,t)=>{Object.defineProperty(n,e,{get:()=>{let r=t();return Object.defineProperty(n,e,{value:r,enumerable:!0,configurable:!0}),r},enumerable:!0,configurable:!0})},ut,He=(n,e,t,r)=>{ut===void 0&&(ut=oi());let i=r?10:0,s={};for(let[u,o]of Object.entries(ut)){let a=u==="ansi16"?"ansi":u;u===e?s[a]=n(t,i):typeof o=="object"&&(s[a]=n(o[e],i))}return s};function Ah(){let n=new Map,e={modifier:{reset:[0,0],bold:[1,22],dim:[2,22],italic:[3,23],underline:[4,24],inverse:[7,27],hidden:[8,28],strikethrough:[9,29]},color:{black:[30,39],red:[31,39],green:[32,39],yellow:[33,39],blue:[34,39],magenta:[35,39],cyan:[36,39],white:[37,39],blackBright:[90,39],redBright:[91,39],greenBright:[92,39],yellowBright:[93,39],blueBright:[94,39],magentaBright:[95,39],cyanBright:[96,39],whiteBright:[97,39]},bgColor:{bgBlack:[40,49],bgRed:[41,49],bgGreen:[42,49],bgYellow:[43,49],bgBlue:[44,49],bgMagenta:[45,49],bgCyan:[46,49],bgWhite:[47,49],bgBlackBright:[100,49],bgRedBright:[101,49],bgGreenBright:[102,49],bgYellowBright:[103,49],bgBlueBright:[104,49],bgMagentaBright:[105,49],bgCyanBright:[106,49],bgWhiteBright:[107,49]}};e.color.gray=e.color.blackBright,e.bgColor.bgGray=e.bgColor.bgBlackBright,e.color.grey=e.color.blackBright,e.bgColor.bgGrey=e.bgColor.bgBlackBright;for(let[t,r]of Object.entries(e)){for(let[i,s]of Object.entries(r))e[i]={open:`\x1B[${s[0]}m`,close:`\x1B[${s[1]}m`},r[i]=e[i],n.set(s[0],s[1]);Object.defineProperty(e,t,{value:r,enumerable:!1})}return Object.defineProperty(e,"codes",{value:n,enumerable:!1}),e.color.close="\x1B[39m",e.bgColor.close="\x1B[49m",Pe(e.color,"ansi",()=>He(li,"ansi16",bn,!1)),Pe(e.color,"ansi256",()=>He(ai,"ansi256",bn,!1)),Pe(e.color,"ansi16m",()=>He(hi,"rgb",_i,!1)),Pe(e.bgColor,"ansi",()=>He(li,"ansi16",bn,!0)),Pe(e.bgColor,"ansi256",()=>He(ai,"ansi256",bn,!0)),Pe(e.bgColor,"ansi16m",()=>He(hi,"rgb",_i,!0)),e}Object.defineProperty(ci,"exports",{enumerable:!0,get:Ah})});var fi=f((YD,di)=>{"use strict";di.exports=(n,e=process.argv)=>{let t=n.startsWith("-")?"":n.length===1?"-":"--",r=e.indexOf(t+n),i=e.indexOf("--");return r!==-1&&(i===-1||r<i)}});var pi=f((KD,Ti)=>{"use strict";var mh=require("os"),Di=require("tty"),ee=fi(),{env:U}=process,me;ee("no-color")||ee("no-colors")||ee("color=false")||ee("color=never")?me=0:(ee("color")||ee("colors")||ee("color=true")||ee("color=always"))&&(me=1);"FORCE_COLOR"in U&&(U.FORCE_COLOR==="true"?me=1:U.FORCE_COLOR==="false"?me=0:me=U.FORCE_COLOR.length===0?1:Math.min(parseInt(U.FORCE_COLOR,10),3));function lt(n){return n===0?!1:{level:n,hasBasic:!0,has256:n>=2,has16m:n>=3}}function at(n,e){if(me===0)return 0;if(ee("color=16m")||ee("color=full")||ee("color=truecolor"))return 3;if(ee("color=256"))return 2;if(n&&!e&&me===void 0)return 0;let t=me||0;if(U.TERM==="dumb")return t;if(process.platform==="win32"){let r=mh.release().split(".");return Number(r[0])>=10&&Number(r[2])>=10586?Number(r[2])>=14931?3:2:1}if("CI"in U)return["TRAVIS","CIRCLECI","APPVEYOR","GITLAB_CI","GITHUB_ACTIONS","BUILDKITE"].some(r=>r in U)||U.CI_NAME==="codeship"?1:t;if("TEAMCITY_VERSION"in U)return/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(U.TEAMCITY_VERSION)?1:0;if(U.COLORTERM==="truecolor")return 3;if("TERM_PROGRAM"in U){let r=parseInt((U.TERM_PROGRAM_VERSION||"").split(".")[0],10);switch(U.TERM_PROGRAM){case"iTerm.app":return r>=3?3:2;case"Apple_Terminal":return 2}}return/-256(color)?$/i.test(U.TERM)?2:/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(U.TERM)||"COLORTERM"in U?1:t}function Ih(n){let e=at(n,n&&n.isTTY);return lt(e)}Ti.exports={supportsColor:Ih,stdout:lt(at(!0,Di.isatty(1))),stderr:lt(at(!0,Di.isatty(2)))}});var gi=f((zD,Ei)=>{"use strict";var Ch=(n,e,t)=>{let r=n.indexOf(e);if(r===-1)return n;let i=e.length,s=0,u="";do u+=n.substr(s,r-s)+e+t,s=r+i,r=n.indexOf(e,s);while(r!==-1);return u+=n.substr(s),u},bh=(n,e,t,r)=>{let i=0,s="";do{let u=n[r-1]==="\r";s+=n.substr(i,(u?r-1:r)-i)+e+(u?`\r
`:`
`)+t,i=r+1,r=n.indexOf(`
`,i)}while(r!==-1);return s+=n.substr(i),s};Ei.exports={stringReplaceAll:Ch,stringEncaseCRLFWithFirstIndex:bh}});var Ci=f((XD,Ii)=>{"use strict";var Rh=/(?:\\(u(?:[a-f\d]{4}|\{[a-f\d]{1,6}\})|x[a-f\d]{2}|.))|(?:\{(~)?(\w+(?:\([^)]*\))?(?:\.\w+(?:\([^)]*\))?)*)(?:[ \t]|(?=\r?\n)))|(\})|((?:.|[\r\n\f])+?)/gi,Li=/(?:^|\.)(\w+)(?:\(([^)]*)\))?/g,yh=/^(['"])((?:\\.|(?!\1)[^\\])*)\1$/,wh=/\\(u(?:[a-f\d]{4}|{[a-f\d]{1,6}})|x[a-f\d]{2}|.)|([^\\])/gi,Sh=new Map([["n",`
`],["r","\r"],["t","	"],["b","\b"],["f","\f"],["v","\v"],["0","\0"],["\\","\\"],["e","\x1B"],["a","\x07"]]);function mi(n){let e=n[0]==="u",t=n[1]==="{";return e&&!t&&n.length===5||n[0]==="x"&&n.length===3?String.fromCharCode(parseInt(n.slice(1),16)):e&&t?String.fromCodePoint(parseInt(n.slice(2,-1),16)):Sh.get(n)||n}function vh(n,e){let t=[],r=e.trim().split(/\s*,\s*/g),i;for(let s of r){let u=Number(s);if(!Number.isNaN(u))t.push(u);else if(i=s.match(yh))t.push(i[2].replace(wh,(o,a,l)=>a?mi(a):l));else throw new Error(`Invalid Chalk template style argument: ${s} (in style '${n}')`)}return t}function Fh(n){Li.lastIndex=0;let e=[],t;for(;(t=Li.exec(n))!==null;){let r=t[1];if(t[2]){let i=vh(r,t[2]);e.push([r].concat(i))}else e.push([r])}return e}function Ai(n,e){let t={};for(let i of e)for(let s of i.styles)t[s[0]]=i.inverse?null:s.slice(1);let r=n;for(let[i,s]of Object.entries(t))if(Array.isArray(s)){if(!(i in r))throw new Error(`Unknown Chalk style: ${i}`);r=s.length>0?r[i](...s):r[i]}return r}Ii.exports=(n,e)=>{let t=[],r=[],i=[];if(e.replace(Rh,(s,u,o,a,l,m)=>{if(u)i.push(mi(u));else if(a){let I=i.join("");i=[],r.push(t.length===0?I:Ai(n,t)(I)),t.push({inverse:o,styles:Fh(a)})}else if(l){if(t.length===0)throw new Error("Found extraneous } in Chalk template literal");r.push(Ai(n,t)(i.join(""))),i=[],t.pop()}else i.push(m)}),r.push(i.join("")),t.length>0){let s=`Chalk template literal is missing ${t.length} closing bracket${t.length===1?"":"s"} (\`}\`)`;throw new Error(s)}return r.join("")}});var ke=f((JD,vi)=>{"use strict";var sn=ot(),{stdout:_t,stderr:ct}=pi(),{stringReplaceAll:$h,stringEncaseCRLFWithFirstIndex:xh}=gi(),{isArray:Rn}=Array,Ri=["ansi","ansi","ansi256","ansi16m"],We=Object.create(null),Nh=(n,e={})=>{if(e.level&&!(Number.isInteger(e.level)&&e.level>=0&&e.level<=3))throw new Error("The `level` option should be an integer from 0 to 3");let t=_t?_t.level:0;n.level=e.level===void 0?t:e.level},dt=class{constructor(e){return yi(e)}},yi=n=>{let e={};return Nh(e,n),e.template=(...t)=>Si(e.template,...t),Object.setPrototypeOf(e,yn.prototype),Object.setPrototypeOf(e.template,e),e.template.constructor=()=>{throw new Error("`chalk.constructor()` is deprecated. Use `new chalk.Instance()` instead.")},e.template.Instance=dt,e.template};function yn(n){return yi(n)}for(let[n,e]of Object.entries(sn))We[n]={get(){let t=wn(this,ft(e.open,e.close,this._styler),this._isEmpty);return Object.defineProperty(this,n,{value:t}),t}};We.visible={get(){let n=wn(this,this._styler,!0);return Object.defineProperty(this,"visible",{value:n}),n}};var wi=["rgb","hex","keyword","hsl","hsv","hwb","ansi","ansi256"];for(let n of wi)We[n]={get(){let{level:e}=this;return function(...t){let r=ft(sn.color[Ri[e]][n](...t),sn.color.close,this._styler);return wn(this,r,this._isEmpty)}}};for(let n of wi){let e="bg"+n[0].toUpperCase()+n.slice(1);We[e]={get(){let{level:t}=this;return function(...r){let i=ft(sn.bgColor[Ri[t]][n](...r),sn.bgColor.close,this._styler);return wn(this,i,this._isEmpty)}}}}var Mh=Object.defineProperties(()=>{},{...We,level:{enumerable:!0,get(){return this._generator.level},set(n){this._generator.level=n}}}),ft=(n,e,t)=>{let r,i;return t===void 0?(r=n,i=e):(r=t.openAll+n,i=e+t.closeAll),{open:n,close:e,openAll:r,closeAll:i,parent:t}},wn=(n,e,t)=>{let r=(...i)=>Rn(i[0])&&Rn(i[0].raw)?bi(r,Si(r,...i)):bi(r,i.length===1?""+i[0]:i.join(" "));return Object.setPrototypeOf(r,Mh),r._generator=n,r._styler=e,r._isEmpty=t,r},bi=(n,e)=>{if(n.level<=0||!e)return n._isEmpty?"":e;let t=n._styler;if(t===void 0)return e;let{openAll:r,closeAll:i}=t;if(e.indexOf("\x1B")!==-1)for(;t!==void 0;)e=$h(e,t.close,t.open),t=t.parent;let s=e.indexOf(`
`);return s!==-1&&(e=xh(e,i,r,s)),r+e+i},ht,Si=(n,...e)=>{let[t]=e;if(!Rn(t)||!Rn(t.raw))return e.join(" ");let r=e.slice(1),i=[t.raw[0]];for(let s=1;s<t.length;s++)i.push(String(r[s-1]).replace(/[{}\\]/g,"\\$&"),String(t.raw[s]));return ht===void 0&&(ht=Ci()),ht(n,i.join(""))};Object.defineProperties(yn.prototype,We);var Sn=yn();Sn.supportsColor=_t;Sn.stderr=yn({level:ct?ct.level:0});Sn.stderr.supportsColor=ct;vi.exports=Sn});var $i=f(Tt=>{var Oh={FULL_WIDTH:0,FITTING:1,SMUSHING:2,CONTROLLED_SMUSHING:3},Bh=class{constructor(){this.comment="",this.numChars=0,this.options={}}},Dt=["1Row","3-D","3D Diagonal","3D-ASCII","3x5","4Max","5 Line Oblique","AMC 3 Line","AMC 3 Liv1","AMC AAA01","AMC Neko","AMC Razor","AMC Razor2","AMC Slash","AMC Slider","AMC Thin","AMC Tubes","AMC Untitled","ANSI Compact","ANSI Regular","ANSI Shadow","ASCII 12","ASCII 9","ASCII New Roman","Acrobatic","Alligator","Alligator2","Alpha","Alphabet","Arrows","Avatar","B1FF","Babyface Lame","Babyface Leet","Banner","Banner3-D","Banner3","Banner4","Barbwire","Basic","Bear","Bell","Benjamin","Big ASCII 12","Big ASCII 9","Big Chief","Big Money-ne","Big Money-nw","Big Money-se","Big Money-sw","Big Mono 12","Big Mono 9","Big","Bigfig","Binary","Block","Blocks","Bloody","BlurVision ASCII","Bolger","Braced","Bright","Broadway KB","Broadway","Bubble","Bulbhead","Caligraphy","Caligraphy2","Calvin S","Cards","Catwalk","Chiseled","Chunky","Circle","Classy","Coder Mini","Coinstak","Cola","Colossal","Computer","Contessa","Contrast","Cosmike","Cosmike2","Crawford","Crawford2","Crazy","Cricket","Cursive","Cyberlarge","Cybermedium","Cybersmall","Cygnet","DANC4","DOS Rebel","DWhistled","Dancing Font","Decimal","Def Leppard","Delta Corps Priest 1","DiamFont","Diamond","Diet Cola","Digital","Doh","Doom","Dot Matrix","Double Shorts","Double","Dr Pepper","Efti Chess","Efti Font","Efti Italic","Efti Piti","Efti Robot","Efti Wall","Efti Water","Electronic","Elite","Emboss 2","Emboss","Epic","Fender","Filter","Fire Font-k","Fire Font-s","Flipped","Flower Power","Font Font","Four Tops","Fraktur","Fun Face","Fun Faces","Future Smooth","Future Thin","Future","Fuzzy","Georgi16","Georgia11","Ghost","Ghoulish","Glenyn","Goofy","Gothic","Graceful","Gradient","Graffiti","Greek","Heart Left","Heart Right","Henry 3D","Hex","Hieroglyphs","Hollywood","Horizontal Left","Horizontal Right","ICL-1900","Impossible","Invita","Isometric1","Isometric2","Isometric3","Isometric4","Italic","Ivrit","JS Block Letters","JS Bracket Letters","JS Capital Curves","JS Cursive","JS Stick Letters","Jacky","Jazmine","Jerusalem","Katakana","Kban","Keyboard","Knob","Konto Slant","Konto","LCD","Larry 3D 2","Larry 3D","Lean","Letter","Letters","Lil Devil","Line Blocks","Linux","Lockergnome","Madrid","Marquee","Maxfour","Merlin1","Merlin2","Mike","Mini","Mirror","Mnemonic","Modular","Mono 12","Mono 9","Morse","Morse2","Moscow","Mshebrew210","Muzzle","NScript","NT Greek","NV Script","Nancyj-Fancy","Nancyj-Improved","Nancyj-Underlined","Nancyj","Nipples","O8","OS2","Octal","Ogre","Old Banner","Pagga","Patorjk's Cheese","Patorjk-HeX","Pawp","Peaks Slant","Peaks","Pebbles","Pepper","Poison","Puffy","Puzzle","Pyramid","Rammstein","Rebel","Rectangles","Red Phoenix","Relief","Relief2","Reverse","Roman","Rot13","Rotated","Rounded","Rowan Cap","Rozzo","RubiFont","Runic","Runyc","S Blood","SL Script","Santa Clara","Script","Serifcap","Shaded Blocky","Shadow","Shimrod","Short","Slant Relief","Slant","Slide","Small ASCII 12","Small ASCII 9","Small Block","Small Braille","Small Caps","Small Isometric1","Small Keyboard","Small Mono 12","Small Mono 9","Small Poison","Small Script","Small Shadow","Small Slant","Small Tengwar","Small","Soft","Speed","Spliff","Stacey","Stampate","Stampatello","Standard","Star Strips","Star Wars","Stellar","Stforek","Stick Letters","Stop","Straight","Stronger Than All","Sub-Zero","Swamp Land","Swan","Sweet","THIS","Tanja","Tengwar","Term","Terrace","Test1","The Edge","Thick","Thin","Thorned","Three Point","Ticks Slant","Ticks","Tiles","Tinker-Toy","Tmplr","Tombstone","Train","Trek","Tsalagi","Tubular","Twisted","Two Point","USA Flag","Univers","Upside Down Text","Varsity","Wavescape","Wavy","Weird","Wet Letter","Whimsy","WideTerm","Wow","miniwi"],Fi={"ANSI-Compact":"ANSI Compact"},qe=n=>Fi[n]?Fi[n]:n;function Ph(n){return/[.*+?^${}()|[\]\\]/.test(n)?"\\"+n:n}var Hh=(()=>{let{FULL_WIDTH:n=0,FITTING:e,SMUSHING:t,CONTROLLED_SMUSHING:r}=Oh,i={},s={font:"Standard",fontPath:"./fonts",fetchFontIfMissing:!0};function u(c,d,h){let _=Ph(c.trim().slice(-1))||"@",D=d===h-1?new RegExp(_+_+"?\\s*$"):new RegExp(_+"\\s*$");return c.replace(D,"")}function o(c=-1,d=null){let h={},_,D=[[16384,"vLayout",t],[8192,"vLayout",e],[4096,"vRule5",!0],[2048,"vRule4",!0],[1024,"vRule3",!0],[512,"vRule2",!0],[256,"vRule1",!0],[128,"hLayout",t],[64,"hLayout",e],[32,"hRule6",!0],[16,"hRule5",!0],[8,"hRule4",!0],[4,"hRule3",!0],[2,"hRule2",!0],[1,"hRule1",!0]];_=d!==null?d:c;for(let[T,g,p]of D)_>=T?(_-=T,h[g]===void 0&&(h[g]=p)):g!=="vLayout"&&g!=="hLayout"&&(h[g]=!1);return typeof h.hLayout>"u"?c===0?h.hLayout=e:c===-1?h.hLayout=n:h.hRule1||h.hRule2||h.hRule3||h.hRule4||h.hRule5||h.hRule6?h.hLayout=r:h.hLayout=t:h.hLayout===t&&(h.hRule1||h.hRule2||h.hRule3||h.hRule4||h.hRule5||h.hRule6)&&(h.hLayout=r),typeof h.vLayout>"u"?h.vRule1||h.vRule2||h.vRule3||h.vRule4||h.vRule5?h.vLayout=r:h.vLayout=n:h.vLayout===t&&(h.vRule1||h.vRule2||h.vRule3||h.vRule4||h.vRule5)&&(h.vLayout=r),h}function a(c,d,h=""){return c===d&&c!==h?c:!1}function l(c,d){let h="|/\\[]{}()<>";if(c==="_"){if(h.indexOf(d)!==-1)return d}else if(d==="_"&&h.indexOf(c)!==-1)return c;return!1}function m(c,d){let h="| /\\ [] {} () <>",_=h.indexOf(c),D=h.indexOf(d);if(_!==-1&&D!==-1&&_!==D&&Math.abs(_-D)!==1){let T=Math.max(_,D),g=T+1;return h.substring(T,g)}return!1}function I(c,d){let h="[] {} ()",_=h.indexOf(c),D=h.indexOf(d);return _!==-1&&D!==-1&&Math.abs(_-D)<=1?"|":!1}function w(c,d){return{"/\\":"|","\\/":"Y","><":"X"}[c+d]||!1}function L(c,d,h=""){return c===h&&d===h?h:!1}function E(c,d){return c===d?c:!1}function R(c,d){return l(c,d)}function y(c,d){return m(c,d)}function v(c,d){return c==="-"&&d==="_"||c==="_"&&d==="-"?"=":!1}function S(c,d){return c==="|"&&d==="|"?"|":!1}function x(c,d,h){return d===" "||d===""||d===h&&c!==" "?c:d}function k(c,d,h){if(h.fittingRules&&h.fittingRules.vLayout===n)return"invalid";let _,D=Math.min(c.length,d.length),T,g,p=!1,A;if(D===0)return"invalid";for(_=0;_<D;_++)if(T=c.substring(_,_+1),g=d.substring(_,_+1),T!==" "&&g!==" "){if(h.fittingRules&&h.fittingRules.vLayout===e)return"invalid";if(h.fittingRules&&h.fittingRules.vLayout===t)return"end";if(S(T,g)){p=p||!1;continue}if(A=!1,A=h.fittingRules&&h.fittingRules.vRule1?E(T,g):A,A=!A&&h.fittingRules&&h.fittingRules.vRule2?R(T,g):A,A=!A&&h.fittingRules&&h.fittingRules.vRule3?y(T,g):A,A=!A&&h.fittingRules&&h.fittingRules.vRule4?v(T,g):A,p=!0,!A)return"invalid"}return p?"end":"valid"}function Se(c,d,h){let _=c.length,D=c.length,T,g,p,A=1,C,$,F;for(;A<=_;){for(T=c.slice(Math.max(0,D-A),D),g=d.slice(0,Math.min(_,A)),p=g.length,F="",C=0;C<p;C++)if($=k(T[C],g[C],h),$==="end")F=$;else if($==="invalid"){F=$;break}else F===""&&(F="valid");if(F==="invalid"){A--;break}if(F==="end")break;F==="valid"&&A++}return Math.min(_,A)}function nt(c,d,h){let _,D=Math.min(c.length,d.length),T,g,p="",A,C=h.fittingRules||{};for(_=0;_<D;_++)T=c.substring(_,_+1),g=d.substring(_,_+1),T!==" "&&g!==" "?C.vLayout===e||C.vLayout===t?p+=x(T,g):(A=!1,A=C.vRule5?S(T,g):A,A=!A&&C.vRule1?E(T,g):A,A=!A&&C.vRule2?R(T,g):A,A=!A&&C.vRule3?y(T,g):A,A=!A&&C.vRule4?v(T,g):A,p+=A):p+=x(T,g);return p}function tt(c,d,h,_){let D=c.length,T=d.length,g=c.slice(0,Math.max(0,D-h)),p=c.slice(Math.max(0,D-h),D),A=d.slice(0,Math.min(h,T)),C,$,F,M=[],B;for($=p.length,C=0;C<$;C++)C>=T?F=p[C]:F=nt(p[C],A[C],_),M.push(F);return B=d.slice(Math.min(h,T),T),[...g,...M,...B]}function In(c,d){let h=" ".repeat(d);return c.map(_=>_+h)}function sh(c,d,h){let _=c[0].length,D=d[0].length,T;return _>D?d=In(d,_-D):D>_&&(c=In(c,D-_)),T=Se(c,d,h),tt(c,d,T,h)}function uh(c,d,h){let _=h.fittingRules||{};if(_.hLayout===n)return 0;let D,T=c.length,g=d.length,p=T,A=1,C=!1,$,F,M,B;if(T===0)return 0;e:for(;A<=p;){let ne=T-A;for($=c.substring(ne,ne+A),F=d.substring(0,Math.min(A,g)),D=0;D<Math.min(A,g);D++)if(M=$.substring(D,D+1),B=F.substring(D,D+1),M!==" "&&B!==" "){if(_.hLayout===e){A=A-1;break e}else if(_.hLayout===t){(M===h.hardBlank||B===h.hardBlank)&&(A=A-1);break e}else if(C=!0,!(_.hRule1&&a(M,B,h.hardBlank)||_.hRule2&&l(M,B)||_.hRule3&&m(M,B)||_.hRule4&&I(M,B)||_.hRule5&&w(M,B)||_.hRule6&&L(M,B,h.hardBlank))){A=A-1;break e}}if(C)break;A++}return Math.min(p,A)}function rt(c,d,h,_){let D,T,g=[],p,A,C,$,F,M,B,ne,J=_.fittingRules||{};if(typeof _.height!="number")throw new Error("height is not defined.");for(D=0;D<_.height;D++){B=c[D],ne=d[D],F=B.length,M=ne.length,p=F-h,A=B.slice(0,Math.max(0,p)),C="";let tn=Math.max(0,F-h),te=B.substring(tn,tn+h),Fe=ne.substring(0,Math.min(h,M));for(T=0;T<h;T++){let Z=T<F?te.substring(T,T+1):" ",Y=T<M?Fe.substring(T,T+1):" ";if(Z!==" "&&Y!==" ")if(J.hLayout===e||J.hLayout===t)C+=x(Z,Y,_.hardBlank);else{let _h=J.hRule1&&a(Z,Y,_.hardBlank)||J.hRule2&&l(Z,Y)||J.hRule3&&m(Z,Y)||J.hRule4&&I(Z,Y)||J.hRule5&&w(Z,Y)||J.hRule6&&L(Z,Y,_.hardBlank)||x(Z,Y,_.hardBlank);C+=_h}else C+=x(Z,Y,_.hardBlank)}h>=M?$="":$=ne.substring(h,h+Math.max(0,M-h)),g[D]=A+C+$}return g}function Oe(c){return new Array(c).fill("")}let nn=function(c){return Math.max(...c.map(d=>d.length))};function ve(c,d,h){return c.reduce(function(_,D){return rt(_,D.fig,D.overlap||0,h)},Oe(d))}function oh(c,d,h){for(let _=c.length-1;_>0;_--){let D=ve(c.slice(0,_),d,h);if(nn(D)<=h.width)return{outputFigText:D,chars:c.slice(_)}}return c.length>0?{outputFigText:ve([c[0]],d,h),chars:c.slice(1)}:{outputFigText:Oe(d),chars:c}}function lh(c,d,h){let _,D,T=0,g,p,A,C=h.height,$=[],F,M={chars:[],overlap:T},B=[],ne,J,tn,te,Fe;if(typeof C!="number")throw new Error("height is not defined.");p=Oe(C);let Z=h.fittingRules||{};for(h.printDirection===1&&(c=c.split("").reverse().join("")),A=c.length,_=0;_<A;_++)if(ne=c.substring(_,_+1),J=ne.match(/\s/),D=d[ne.charCodeAt(0)],te=null,D){if(Z.hLayout!==n){for(T=1e4,g=0;g<C;g++)T=Math.min(T,uh(p[g],D[g],h));T=T===1e4?0:T}if(h.width>0&&(h.whitespaceBreak?(tn=ve(M.chars.concat([{fig:D,overlap:T}]),C,h),te=ve(B.concat([{fig:tn,overlap:M.overlap}]),C,h),F=nn(te)):(te=rt(p,D,T,h),F=nn(te)),F>=h.width&&_>0&&(h.whitespaceBreak?(p=ve(B.slice(0,-1),C,h),B.length>1&&($.push(p),p=Oe(C)),B=[]):($.push(p),p=Oe(C)))),h.width>0&&h.whitespaceBreak&&((!J||_===A-1)&&M.chars.push({fig:D,overlap:T}),J||_===A-1)){for(Fe=null;te=ve(M.chars,C,h),F=nn(te),F>=h.width;)Fe=oh(M.chars,C,h),M={chars:Fe.chars},$.push(Fe.outputFigText);F>0&&(Fe?B.push({fig:te,overlap:1}):B.push({fig:te,overlap:M.overlap})),J&&(B.push({fig:D,overlap:T}),p=Oe(C)),_===A-1&&(p=ve(B,C,h)),M={chars:[],overlap:T};continue}p=rt(p,D,T,h)}return nn(p)>0&&$.push(p),h.showHardBlanks||$.forEach(function(Y){for(A=Y.length,g=0;g<A;g++)Y[g]=Y[g].replace(new RegExp("\\"+h.hardBlank,"g")," ")}),c===""&&$.length===0&&$.push(new Array(C).fill("")),$}let ah=function(c,d){let h,_=d.fittingRules||{};if(c==="default")h={hLayout:_.hLayout,hRule1:_.hRule1,hRule2:_.hRule2,hRule3:_.hRule3,hRule4:_.hRule4,hRule5:_.hRule5,hRule6:_.hRule6};else if(c==="full")h={hLayout:n,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else if(c==="fitted")h={hLayout:e,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else if(c==="controlled smushing")h={hLayout:r,hRule1:!0,hRule2:!0,hRule3:!0,hRule4:!0,hRule5:!0,hRule6:!0};else if(c==="universal smushing")h={hLayout:t,hRule1:!1,hRule2:!1,hRule3:!1,hRule4:!1,hRule5:!1,hRule6:!1};else return;return h},hh=function(c,d){let h={},_=d.fittingRules||{};if(c==="default")h={vLayout:_.vLayout,vRule1:_.vRule1,vRule2:_.vRule2,vRule3:_.vRule3,vRule4:_.vRule4,vRule5:_.vRule5};else if(c==="full")h={vLayout:n,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else if(c==="fitted")h={vLayout:e,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else if(c==="controlled smushing")h={vLayout:r,vRule1:!0,vRule2:!0,vRule3:!0,vRule4:!0,vRule5:!0};else if(c==="universal smushing")h={vLayout:t,vRule1:!1,vRule2:!1,vRule3:!1,vRule4:!1,vRule5:!1};else return;return h},Qr=function(c,d,h){h=h.replace(/\r\n/g,`
`).replace(/\r/g,`
`);let _=qe(c),D=h.split(`
`),T=[],g,p,A;for(p=D.length,g=0;g<p;g++)T=T.concat(lh(D[g],i[_],d));for(p=T.length,A=T[0],g=1;g<p;g++)A=sh(A,T[g],d);return A?A.join(`
`):""};function Zr(c,d){let h;if(typeof structuredClone<"u"?h=structuredClone(c):h=JSON.parse(JSON.stringify(c)),h.showHardBlanks=d.showHardBlanks||!1,h.width=d.width||-1,h.whitespaceBreak=d.whitespaceBreak||!1,d.horizontalLayout){let _=ah(d.horizontalLayout,c);_&&Object.assign(h.fittingRules,_)}if(d.verticalLayout){let _=hh(d.verticalLayout,c);_&&Object.assign(h.fittingRules,_)}return h.printDirection=d.printDirection!==null&&d.printDirection!==void 0?d.printDirection:c.printDirection,h}let q=async function(c,d,h){return q.text(c,d,h)};return q.text=async function(c,d,h){c=c+"";let _,D;typeof d=="function"?(D=d,_={font:s.font}):typeof d=="string"?(_={font:d},D=h):d?(_=d,D=h):(_={font:s.font},D=h);let T=_.font||s.font;try{let g=await q.loadFont(T),p=g?Qr(T,Zr(g,_),c):"";return D&&D(null,p),p}catch(g){let p=g instanceof Error?g:new Error(String(g));if(D)return D(p),"";throw p}},q.textSync=function(c,d){c=c+"",typeof d=="string"?d={font:d}:d=d||{};let h=d.font||s.font,_=Zr(q.loadFontSync(h),d);return Qr(h,_,c)},q.metadata=async function(c,d){c=c+"";try{let h=await q.loadFont(c);if(!h)throw new Error("Error loading font.");let _=qe(c),D=i[_]||{},T=[h,D.comment||""];return d&&d(null,h,D.comment),T}catch(h){let _=h instanceof Error?h:new Error(String(h));if(d)return d(_),null;throw _}},q.defaults=function(c){return c&&typeof c=="object"&&Object.assign(s,c),typeof structuredClone<"u"?structuredClone(s):JSON.parse(JSON.stringify(s))},q.parseFont=function(c,d,h=!0){if(i[c]&&!h)return i[c].options;d=d.replace(/\r\n/g,`
`).replace(/\r/g,`
`);let _=new Bh,D=d.split(`
`),T=D.shift();if(!T)throw new Error("Invalid font file: missing header");let g=T.split(" "),p={hardBlank:g[0].substring(5,6),height:parseInt(g[1],10),baseline:parseInt(g[2],10),maxLength:parseInt(g[3],10),oldLayout:parseInt(g[4],10),numCommentLines:parseInt(g[5],10),printDirection:g[6]?parseInt(g[6],10):0,fullLayout:g[7]?parseInt(g[7],10):null,codeTagCount:g[8]?parseInt(g[8],10):null};if((p.hardBlank||"").length!==1||[p.height,p.baseline,p.maxLength,p.oldLayout,p.numCommentLines].some(C=>C==null||isNaN(C)))throw new Error("FIGlet header contains invalid values.");if(p.height==null||p.numCommentLines==null)throw new Error("FIGlet header contains invalid values.");if(p.height<1||p.baseline<0||p.maxLength<0||p.numCommentLines<0)throw new Error("FIGlet header contains invalid values.");p.fittingRules=o(p.oldLayout,p.fullLayout),_.options=p;let A=[];for(let C=32;C<=126;C++)A.push(C);if(A.push(196,214,220,228,246,252,223),D.length<p.numCommentLines+p.height*A.length)throw new Error(`FIGlet file is missing data. Line length: ${D.length}. Comment lines: ${p.numCommentLines}. Height: ${p.height}. Num chars: ${A.length}.`);for(_.comment=D.splice(0,p.numCommentLines).join(`
`),_.numChars=0;D.length>0&&_.numChars<A.length;){let C=A[_.numChars];_[C]=D.splice(0,p.height);for(let $=0;$<p.height;$++)typeof _[C][$]>"u"?_[C][$]="":_[C][$]=u(_[C][$],$,p.height);_.numChars++}for(;D.length>0;){let C=D.shift();if(!C||C.trim()==="")break;let $=C.split(" ")[0],F;if(/^-?0[xX][0-9a-fA-F]+$/.test($))F=parseInt($,16);else if(/^-?0[0-7]+$/.test($))F=parseInt($,8);else if(/^-?[0-9]+$/.test($))F=parseInt($,10);else throw new Error(`Error parsing data. Invalid data: ${$}`);if(F===-1||F<-2147483648||F>2147483647)throw new Error(`Error parsing data. ${F===-1?"The char code -1 is not permitted.":`The char code cannot be ${F<-2147483648?"less than -2147483648":"greater than 2147483647"}.`}`);_[F]=D.splice(0,p.height);for(let M=0;M<p.height;M++)typeof _[F][M]>"u"?_[F][M]="":_[F][M]=u(_[F][M],M,p.height);_.numChars++}return i[c]=_,p},q.loadedFonts=()=>Object.keys(i),q.clearLoadedFonts=()=>{Object.keys(i).forEach(c=>{delete i[c]})},q.loadFont=async function(c,d){let h=qe(c);if(i[h]){let _=i[h].options;return d&&d(null,_),Promise.resolve(_)}try{if(!s.fetchFontIfMissing)throw new Error(`Font is not loaded: ${h}`);let _=await fetch(`${s.fontPath}/${h}.flf`);if(!_.ok)throw new Error(`Network response was not ok: ${_.status}`);let D=await _.text(),T=q.parseFont(h,D);return d&&d(null,T),T}catch(_){let D=_ instanceof Error?_:new Error(String(_));if(d)return d(D),null;throw D}},q.loadFontSync=function(c){let d=qe(c);if(i[d])return i[d].options;throw new Error("Synchronous font loading is not implemented for the browser, it will only work for fonts already loaded.")},q.preloadFonts=async function(c,d){try{for(let h of c){let _=qe(h),D=await fetch(`${s.fontPath}/${_}.flf`);if(!D.ok)throw new Error(`Failed to preload fonts. Error fetching font: ${_}, status code: ${D.statusText}`);let T=await D.text();q.parseFont(_,T)}d&&d()}catch(h){let _=h instanceof Error?h:new Error(String(h));if(d){d(_);return}throw h}},q.fonts=function(c){return new Promise(function(d,h){d(Dt),c&&c(null,Dt)})},q.fontsSync=function(){return Dt},q.figFonts=i,q})();Object.defineProperty(Tt,"figlet",{enumerable:!0,get:function(){return Hh}});Object.defineProperty(Tt,"getFontName",{enumerable:!0,get:function(){return qe}})});var Et=f((e0,Mi)=>{var Wh=Object.create,xi=Object.defineProperty,kh=Object.getOwnPropertyDescriptor,qh=Object.getOwnPropertyNames,Uh=Object.getPrototypeOf,Gh=Object.prototype.hasOwnProperty,jh=(n,e,t,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(var i=qh(e),s=0,u=i.length,o;s<u;s++)o=i[s],!Gh.call(n,o)&&o!==t&&xi(n,o,{get:(a=>e[a]).bind(null,o),enumerable:!(r=kh(e,o))||r.enumerable});return n},Ni=(n,e,t)=>(t=n!=null?Wh(Uh(n)):{},jh(e||!n||!n.__esModule?xi(t,"default",{value:n,enumerable:!0}):t,n)),pt=$i(),Ue=require("fs");Ue=Ni(Ue,1);var Ge=require("path");Ge=Ni(Ge,1);var Vh=require("url"),Yh={}.url?Ge.dirname((0,Vh.fileURLToPath)({}.url)):__dirname,Kh=Ge.join(Yh,"/../fonts/"),G=pt.figlet;G.defaults({fontPath:Kh});G.loadFont=function(n,e){let t=pt.getFontName(n);return new Promise((r,i)=>{if(G.figFonts[t]){e&&e(null,G.figFonts[t].options),r(G.figFonts[t].options);return}Ue.readFile(Ge.join(G.defaults().fontPath,t+".flf"),{encoding:"utf-8"},(s,u)=>{if(s){e&&e(s),i(s);return}u=u+"";try{let o=G.parseFont(t,u);e&&e(null,o),r(o)}catch(o){let a=o instanceof Error?o:new Error(String(o));e&&e(a),i(a)}})})};G.loadFontSync=function(n){let e=pt.getFontName(n);if(G.figFonts[e])return G.figFonts[e].options;let t=Ue.readFileSync(Ge.join(G.defaults().fontPath,e+".flf"),{encoding:"utf-8"})+"";return G.parseFont(e,t)};G.fonts=function(n){return new Promise((e,t)=>{let r=[];Ue.readdir(G.defaults().fontPath,(i,s)=>{if(i){n&&n(i),t(i);return}s.forEach(u=>{/\.flf$/.test(u)&&r.push(u.replace(/\.flf$/,""))}),n&&n(null,r),e(r)})})};G.fontsSync=function(){let n=[];return Ue.readdirSync(G.defaults().fontPath).forEach(e=>{/\.flf$/.test(e)&&n.push(e.replace(/\.flf$/,""))}),n};Mi.exports=G});var Bi=f((n0,Oi)=>{Oi.exports={"ANSI Shadow":`flf2a$ 7 7 13 0 7 0 64 0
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
`}});var Pi=f(()=>{var zh=Et(),Xh=Bi();for(let[n,e]of Object.entries(Xh))zh.parseFont(n,e)});var H=f((i0,Wi)=>{"use strict";var{FORCE_COLOR:Jh,NODE_DISABLE_COLORS:Qh,TERM:Zh}=process.env,O={enabled:!Qh&&Zh!=="dumb"&&Jh!=="0",reset:P(0,0),bold:P(1,22),dim:P(2,22),italic:P(3,23),underline:P(4,24),inverse:P(7,27),hidden:P(8,28),strikethrough:P(9,29),black:P(30,39),red:P(31,39),green:P(32,39),yellow:P(33,39),blue:P(34,39),magenta:P(35,39),cyan:P(36,39),white:P(37,39),gray:P(90,39),grey:P(90,39),bgBlack:P(40,49),bgRed:P(41,49),bgGreen:P(42,49),bgYellow:P(43,49),bgBlue:P(44,49),bgMagenta:P(45,49),bgCyan:P(46,49),bgWhite:P(47,49)};function Hi(n,e){let t=0,r,i="",s="";for(;t<n.length;t++)r=n[t],i+=r.open,s+=r.close,e.includes(r.close)&&(e=e.replace(r.rgx,r.close+r.open));return i+e+s}function e_(n,e){let t={has:n,keys:e};return t.reset=O.reset.bind(t),t.bold=O.bold.bind(t),t.dim=O.dim.bind(t),t.italic=O.italic.bind(t),t.underline=O.underline.bind(t),t.inverse=O.inverse.bind(t),t.hidden=O.hidden.bind(t),t.strikethrough=O.strikethrough.bind(t),t.black=O.black.bind(t),t.red=O.red.bind(t),t.green=O.green.bind(t),t.yellow=O.yellow.bind(t),t.blue=O.blue.bind(t),t.magenta=O.magenta.bind(t),t.cyan=O.cyan.bind(t),t.white=O.white.bind(t),t.gray=O.gray.bind(t),t.grey=O.grey.bind(t),t.bgBlack=O.bgBlack.bind(t),t.bgRed=O.bgRed.bind(t),t.bgGreen=O.bgGreen.bind(t),t.bgYellow=O.bgYellow.bind(t),t.bgBlue=O.bgBlue.bind(t),t.bgMagenta=O.bgMagenta.bind(t),t.bgCyan=O.bgCyan.bind(t),t.bgWhite=O.bgWhite.bind(t),t}function P(n,e){let t={open:`\x1B[${n}m`,close:`\x1B[${e}m`,rgx:new RegExp(`\\x1b\\[${e}m`,"g")};return function(r){return this!==void 0&&this.has!==void 0?(this.has.includes(n)||(this.has.push(n),this.keys.push(t)),r===void 0?this:O.enabled?Hi(this.keys,r+""):r+""):r===void 0?e_([n],[t]):O.enabled?Hi([t],r+""):r+""}}Wi.exports=O});var qi=f((s0,ki)=>{"use strict";ki.exports=(n,e)=>{if(!(n.meta&&n.name!=="escape")){if(n.ctrl){if(n.name==="a")return"first";if(n.name==="c"||n.name==="d")return"abort";if(n.name==="e")return"last";if(n.name==="g")return"reset"}if(e){if(n.name==="j")return"down";if(n.name==="k")return"up"}return n.name==="return"||n.name==="enter"?"submit":n.name==="backspace"?"delete":n.name==="delete"?"deleteForward":n.name==="abort"?"abort":n.name==="escape"?"exit":n.name==="tab"?"next":n.name==="pagedown"?"nextPage":n.name==="pageup"?"prevPage":n.name==="home"?"home":n.name==="end"?"end":n.name==="up"?"up":n.name==="down"?"down":n.name==="right"?"right":n.name==="left"?"left":!1}}});var vn=f((u0,Ui)=>{"use strict";Ui.exports=n=>{let e=["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)","(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PRZcf-ntqry=><~]))"].join("|"),t=new RegExp(e,"g");return typeof n=="string"?n.replace(t,""):n}});var W=f((o0,Gi)=>{"use strict";var gt={to(n,e){return e?`\x1B[${e+1};${n+1}H`:`\x1B[${n+1}G`},move(n,e){let t="";return n<0?t+=`\x1B[${-n}D`:n>0&&(t+=`\x1B[${n}C`),e<0?t+=`\x1B[${-e}A`:e>0&&(t+=`\x1B[${e}B`),t},up:(n=1)=>`\x1B[${n}A`,down:(n=1)=>`\x1B[${n}B`,forward:(n=1)=>`\x1B[${n}C`,backward:(n=1)=>`\x1B[${n}D`,nextLine:(n=1)=>"\x1B[E".repeat(n),prevLine:(n=1)=>"\x1B[F".repeat(n),left:"\x1B[G",hide:"\x1B[?25l",show:"\x1B[?25h",save:"\x1B7",restore:"\x1B8"},n_={up:(n=1)=>"\x1B[S".repeat(n),down:(n=1)=>"\x1B[T".repeat(n)},t_={screen:"\x1B[2J",up:(n=1)=>"\x1B[1J".repeat(n),down:(n=1)=>"\x1B[J".repeat(n),line:"\x1B[2K",lineEnd:"\x1B[K",lineStart:"\x1B[1K",lines(n){let e="";for(let t=0;t<n;t++)e+=this.line+(t<n-1?gt.up():"");return n&&(e+=gt.left),e}};Gi.exports={cursor:gt,scroll:n_,erase:t_,beep:"\x07"}});var zi=f((l0,Ki)=>{"use strict";function r_(n,e){var t=typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(!t){if(Array.isArray(n)||(t=i_(n))||e&&n&&typeof n.length=="number"){t&&(n=t);var r=0,i=function(){};return{s:i,n:function(){return r>=n.length?{done:!0}:{done:!1,value:n[r++]}},e:function(l){throw l},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var s=!0,u=!1,o;return{s:function(){t=t.call(n)},n:function(){var l=t.next();return s=l.done,l},e:function(l){u=!0,o=l},f:function(){try{!s&&t.return!=null&&t.return()}finally{if(u)throw o}}}}function i_(n,e){if(n){if(typeof n=="string")return ji(n,e);var t=Object.prototype.toString.call(n).slice(8,-1);if(t==="Object"&&n.constructor&&(t=n.constructor.name),t==="Map"||t==="Set")return Array.from(n);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return ji(n,e)}}function ji(n,e){(e==null||e>n.length)&&(e=n.length);for(var t=0,r=new Array(e);t<e;t++)r[t]=n[t];return r}var s_=vn(),Yi=W(),Vi=Yi.erase,u_=Yi.cursor,o_=n=>[...s_(n)].length;Ki.exports=function(n,e){if(!e)return Vi.line+u_.to(0);let t=0,r=n.split(/\r?\n/);var i=r_(r),s;try{for(i.s();!(s=i.n()).done;){let u=s.value;t+=1+Math.floor(Math.max(o_(u)-1,0)/e)}}catch(u){i.e(u)}finally{i.f()}return Vi.lines(t)}});var Lt=f((a0,Xi)=>{"use strict";var un={arrowUp:"\u2191",arrowDown:"\u2193",arrowLeft:"\u2190",arrowRight:"\u2192",radioOn:"\u25C9",radioOff:"\u25EF",tick:"\u2714",cross:"\u2716",ellipsis:"\u2026",pointerSmall:"\u203A",line:"\u2500",pointer:"\u276F"},l_={arrowUp:un.arrowUp,arrowDown:un.arrowDown,arrowLeft:un.arrowLeft,arrowRight:un.arrowRight,radioOn:"(*)",radioOff:"( )",tick:"\u221A",cross:"\xD7",ellipsis:"...",pointerSmall:"\xBB",line:"\u2500",pointer:">"},a_=process.platform==="win32"?l_:un;Xi.exports=a_});var Qi=f((h0,Ji)=>{"use strict";var je=H(),$e=Lt(),At=Object.freeze({password:{scale:1,render:n=>"*".repeat(n.length)},emoji:{scale:2,render:n=>"\u{1F603}".repeat(n.length)},invisible:{scale:0,render:n=>""},default:{scale:1,render:n=>`${n}`}}),h_=n=>At[n]||At.default,on=Object.freeze({aborted:je.red($e.cross),done:je.green($e.tick),exited:je.yellow($e.cross),default:je.cyan("?")}),__=(n,e,t)=>e?on.aborted:t?on.exited:n?on.done:on.default,c_=n=>je.gray(n?$e.ellipsis:$e.pointerSmall),d_=(n,e)=>je.gray(n?e?$e.pointerSmall:"+":$e.line);Ji.exports={styles:At,render:h_,symbols:on,symbol:__,delimiter:c_,item:d_}});var es=f((_0,Zi)=>{"use strict";var f_=vn();Zi.exports=function(n,e){let t=String(f_(n)||"").split(/\r?\n/);return e?t.map(r=>Math.ceil(r.length/e)).reduce((r,i)=>r+i):t.length}});var ts=f((c0,ns)=>{"use strict";ns.exports=(n,e={})=>{let t=Number.isSafeInteger(parseInt(e.margin))?new Array(parseInt(e.margin)).fill(" ").join(""):e.margin||"",r=e.width;return(n||"").split(/\r?\n/g).map(i=>i.split(/\s+/g).reduce((s,u)=>(u.length+t.length>=r||s[s.length-1].length+u.length+1<r?s[s.length-1]+=` ${u}`:s.push(`${t}${u}`),s),[t]).join(`
`)).join(`
`)}});var is=f((d0,rs)=>{"use strict";rs.exports=(n,e,t)=>{t=t||e;let r=Math.min(e-t,n-Math.floor(t/2));r<0&&(r=0);let i=Math.min(r+t,e);return{startIndex:r,endIndex:i}}});var re=f((f0,ss)=>{"use strict";ss.exports={action:qi(),clear:zi(),style:Qi(),strip:vn(),figures:Lt(),lines:es(),wrap:ts(),entriesToDisplay:is()}});var fe=f((D0,ls)=>{"use strict";var us=require("readline"),D_=re(),T_=D_.action,p_=require("events"),os=W(),E_=os.beep,g_=os.cursor,L_=H(),mt=class extends p_{constructor(e={}){super(),this.firstRender=!0,this.in=e.stdin||process.stdin,this.out=e.stdout||process.stdout,this.onRender=(e.onRender||(()=>{})).bind(this);let t=us.createInterface({input:this.in,escapeCodeTimeout:50});us.emitKeypressEvents(this.in,t),this.in.isTTY&&this.in.setRawMode(!0);let r=["SelectPrompt","MultiselectPrompt"].indexOf(this.constructor.name)>-1,i=(s,u)=>{let o=T_(u,r);o===!1?this._&&this._(s,u):typeof this[o]=="function"?this[o](u):this.bell()};this.close=()=>{this.out.write(g_.show),this.in.removeListener("keypress",i),this.in.isTTY&&this.in.setRawMode(!1),t.close(),this.emit(this.aborted?"abort":this.exited?"exit":"submit",this.value),this.closed=!0},this.in.on("keypress",i)}fire(){this.emit("state",{value:this.value,aborted:!!this.aborted,exited:!!this.exited})}bell(){this.out.write(E_)}render(){this.onRender(L_),this.firstRender&&(this.firstRender=!1)}};ls.exports=mt});var ds=f((T0,cs)=>{"use strict";function as(n,e,t,r,i,s,u){try{var o=n[s](u),a=o.value}catch(l){t(l);return}o.done?e(a):Promise.resolve(a).then(r,i)}function hs(n){return function(){var e=this,t=arguments;return new Promise(function(r,i){var s=n.apply(e,t);function u(a){as(s,r,i,u,o,"next",a)}function o(a){as(s,r,i,u,o,"throw",a)}u(void 0)})}}var Fn=H(),A_=fe(),_s=W(),m_=_s.erase,ln=_s.cursor,$n=re(),It=$n.style,Ct=$n.clear,I_=$n.lines,C_=$n.figures,bt=class extends A_{constructor(e={}){super(e),this.transform=It.render(e.style),this.scale=this.transform.scale,this.msg=e.message,this.initial=e.initial||"",this.validator=e.validate||(()=>!0),this.value="",this.errorMsg=e.error||"Please Enter A Valid Value",this.cursor=+!!this.initial,this.cursorOffset=0,this.clear=Ct("",this.out.columns),this.render()}set value(e){!e&&this.initial?(this.placeholder=!0,this.rendered=Fn.gray(this.transform.render(this.initial))):(this.placeholder=!1,this.rendered=this.transform.render(e)),this._value=e,this.fire()}get value(){return this._value}reset(){this.value="",this.cursor=+!!this.initial,this.cursorOffset=0,this.fire(),this.render()}exit(){this.abort()}abort(){this.value=this.value||this.initial,this.done=this.aborted=!0,this.error=!1,this.red=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}validate(){var e=this;return hs(function*(){let t=yield e.validator(e.value);typeof t=="string"&&(e.errorMsg=t,t=!1),e.error=!t})()}submit(){var e=this;return hs(function*(){if(e.value=e.value||e.initial,e.cursorOffset=0,e.cursor=e.rendered.length,yield e.validate(),e.error){e.red=!0,e.fire(),e.render();return}e.done=!0,e.aborted=!1,e.fire(),e.render(),e.out.write(`
`),e.close()})()}next(){if(!this.placeholder)return this.bell();this.value=this.initial,this.cursor=this.rendered.length,this.fire(),this.render()}moveCursor(e){this.placeholder||(this.cursor=this.cursor+e,this.cursorOffset+=e)}_(e,t){let r=this.value.slice(0,this.cursor),i=this.value.slice(this.cursor);this.value=`${r}${e}${i}`,this.red=!1,this.cursor=this.placeholder?0:r.length+1,this.render()}delete(){if(this.isCursorAtStart())return this.bell();let e=this.value.slice(0,this.cursor-1),t=this.value.slice(this.cursor);this.value=`${e}${t}`,this.red=!1,this.isCursorAtStart()?this.cursorOffset=0:(this.cursorOffset++,this.moveCursor(-1)),this.render()}deleteForward(){if(this.cursor*this.scale>=this.rendered.length||this.placeholder)return this.bell();let e=this.value.slice(0,this.cursor),t=this.value.slice(this.cursor+1);this.value=`${e}${t}`,this.red=!1,this.isCursorAtEnd()?this.cursorOffset=0:this.cursorOffset++,this.render()}first(){this.cursor=0,this.render()}last(){this.cursor=this.value.length,this.render()}left(){if(this.cursor<=0||this.placeholder)return this.bell();this.moveCursor(-1),this.render()}right(){if(this.cursor*this.scale>=this.rendered.length||this.placeholder)return this.bell();this.moveCursor(1),this.render()}isCursorAtStart(){return this.cursor===0||this.placeholder&&this.cursor===1}isCursorAtEnd(){return this.cursor===this.rendered.length||this.placeholder&&this.cursor===this.rendered.length+1}render(){this.closed||(this.firstRender||(this.outputError&&this.out.write(ln.down(I_(this.outputError,this.out.columns)-1)+Ct(this.outputError,this.out.columns)),this.out.write(Ct(this.outputText,this.out.columns))),super.render(),this.outputError="",this.outputText=[It.symbol(this.done,this.aborted),Fn.bold(this.msg),It.delimiter(this.done),this.red?Fn.red(this.rendered):this.rendered].join(" "),this.error&&(this.outputError+=this.errorMsg.split(`
`).reduce((e,t,r)=>e+`
${r?" ":C_.pointerSmall} ${Fn.red().italic(t)}`,"")),this.out.write(m_.line+ln.to(0)+this.outputText+ln.save+this.outputError+ln.restore+ln.move(this.cursorOffset,0)))}};cs.exports=bt});var ps=f((p0,Ts)=>{"use strict";var De=H(),b_=fe(),an=re(),fs=an.style,Ds=an.clear,xn=an.figures,R_=an.wrap,y_=an.entriesToDisplay,w_=W(),S_=w_.cursor,Rt=class extends b_{constructor(e={}){super(e),this.msg=e.message,this.hint=e.hint||"- Use arrow-keys. Return to submit.",this.warn=e.warn||"- This option is disabled",this.cursor=e.initial||0,this.choices=e.choices.map((t,r)=>(typeof t=="string"&&(t={title:t,value:r}),{title:t&&(t.title||t.value||t),value:t&&(t.value===void 0?r:t.value),description:t&&t.description,selected:t&&t.selected,disabled:t&&t.disabled})),this.optionsPerPage=e.optionsPerPage||10,this.value=(this.choices[this.cursor]||{}).value,this.clear=Ds("",this.out.columns),this.render()}moveCursor(e){this.cursor=e,this.value=this.choices[e].value,this.fire()}reset(){this.moveCursor(0),this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.selection.disabled?this.bell():(this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}first(){this.moveCursor(0),this.render()}last(){this.moveCursor(this.choices.length-1),this.render()}up(){this.cursor===0?this.moveCursor(this.choices.length-1):this.moveCursor(this.cursor-1),this.render()}down(){this.cursor===this.choices.length-1?this.moveCursor(0):this.moveCursor(this.cursor+1),this.render()}next(){this.moveCursor((this.cursor+1)%this.choices.length),this.render()}_(e,t){if(e===" ")return this.submit()}get selection(){return this.choices[this.cursor]}render(){if(this.closed)return;this.firstRender?this.out.write(S_.hide):this.out.write(Ds(this.outputText,this.out.columns)),super.render();let e=y_(this.cursor,this.choices.length,this.optionsPerPage),t=e.startIndex,r=e.endIndex;if(this.outputText=[fs.symbol(this.done,this.aborted),De.bold(this.msg),fs.delimiter(!1),this.done?this.selection.title:this.selection.disabled?De.yellow(this.warn):De.gray(this.hint)].join(" "),!this.done){this.outputText+=`
`;for(let i=t;i<r;i++){let s,u,o="",a=this.choices[i];i===t&&t>0?u=xn.arrowUp:i===r-1&&r<this.choices.length?u=xn.arrowDown:u=" ",a.disabled?(s=this.cursor===i?De.gray().underline(a.title):De.strikethrough().gray(a.title),u=(this.cursor===i?De.bold().gray(xn.pointer)+" ":"  ")+u):(s=this.cursor===i?De.cyan().underline(a.title):a.title,u=(this.cursor===i?De.cyan(xn.pointer)+" ":"  ")+u,a.description&&this.cursor===i&&(o=` - ${a.description}`,(u.length+s.length+o.length>=this.out.columns||a.description.split(/\r?\n/).length>1)&&(o=`
`+R_(a.description,{margin:3,width:this.out.columns})))),this.outputText+=`${u} ${s}${De.gray(o)}
`}}this.out.write(this.outputText)}};Ts.exports=Rt});var Is=f((E0,ms)=>{"use strict";var Nn=H(),v_=fe(),Ls=re(),Es=Ls.style,F_=Ls.clear,As=W(),gs=As.cursor,$_=As.erase,yt=class extends v_{constructor(e={}){super(e),this.msg=e.message,this.value=!!e.initial,this.active=e.active||"on",this.inactive=e.inactive||"off",this.initialValue=this.value,this.render()}reset(){this.value=this.initialValue,this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}deactivate(){if(this.value===!1)return this.bell();this.value=!1,this.render()}activate(){if(this.value===!0)return this.bell();this.value=!0,this.render()}delete(){this.deactivate()}left(){this.deactivate()}right(){this.activate()}down(){this.deactivate()}up(){this.activate()}next(){this.value=!this.value,this.fire(),this.render()}_(e,t){if(e===" ")this.value=!this.value;else if(e==="1")this.value=!0;else if(e==="0")this.value=!1;else return this.bell();this.render()}render(){this.closed||(this.firstRender?this.out.write(gs.hide):this.out.write(F_(this.outputText,this.out.columns)),super.render(),this.outputText=[Es.symbol(this.done,this.aborted),Nn.bold(this.msg),Es.delimiter(this.done),this.value?this.inactive:Nn.cyan().underline(this.inactive),Nn.gray("/"),this.value?Nn.cyan().underline(this.active):this.active].join(" "),this.out.write($_.line+gs.to(0)+this.outputText))}};ms.exports=yt});var ue=f((g0,Cs)=>{"use strict";var wt=class n{constructor({token:e,date:t,parts:r,locales:i}){this.token=e,this.date=t||new Date,this.parts=r||[this],this.locales=i||{}}up(){}down(){}next(){let e=this.parts.indexOf(this);return this.parts.find((t,r)=>r>e&&t instanceof n)}setTo(e){}prev(){let e=[].concat(this.parts).reverse(),t=e.indexOf(this);return e.find((r,i)=>i>t&&r instanceof n)}toString(){return String(this.date)}};Cs.exports=wt});var Rs=f((L0,bs)=>{"use strict";var x_=ue(),St=class extends x_{constructor(e={}){super(e)}up(){this.date.setHours((this.date.getHours()+12)%24)}down(){this.up()}toString(){let e=this.date.getHours()>12?"pm":"am";return/\A/.test(this.token)?e.toUpperCase():e}};bs.exports=St});var ws=f((A0,ys)=>{"use strict";var N_=ue(),M_=n=>(n=n%10,n===1?"st":n===2?"nd":n===3?"rd":"th"),vt=class extends N_{constructor(e={}){super(e)}up(){this.date.setDate(this.date.getDate()+1)}down(){this.date.setDate(this.date.getDate()-1)}setTo(e){this.date.setDate(parseInt(e.substr(-2)))}toString(){let e=this.date.getDate(),t=this.date.getDay();return this.token==="DD"?String(e).padStart(2,"0"):this.token==="Do"?e+M_(e):this.token==="d"?t+1:this.token==="ddd"?this.locales.weekdaysShort[t]:this.token==="dddd"?this.locales.weekdays[t]:e}};ys.exports=vt});var vs=f((m0,Ss)=>{"use strict";var O_=ue(),Ft=class extends O_{constructor(e={}){super(e)}up(){this.date.setHours(this.date.getHours()+1)}down(){this.date.setHours(this.date.getHours()-1)}setTo(e){this.date.setHours(parseInt(e.substr(-2)))}toString(){let e=this.date.getHours();return/h/.test(this.token)&&(e=e%12||12),this.token.length>1?String(e).padStart(2,"0"):e}};Ss.exports=Ft});var $s=f((I0,Fs)=>{"use strict";var B_=ue(),$t=class extends B_{constructor(e={}){super(e)}up(){this.date.setMilliseconds(this.date.getMilliseconds()+1)}down(){this.date.setMilliseconds(this.date.getMilliseconds()-1)}setTo(e){this.date.setMilliseconds(parseInt(e.substr(-this.token.length)))}toString(){return String(this.date.getMilliseconds()).padStart(4,"0").substr(0,this.token.length)}};Fs.exports=$t});var Ns=f((C0,xs)=>{"use strict";var P_=ue(),xt=class extends P_{constructor(e={}){super(e)}up(){this.date.setMinutes(this.date.getMinutes()+1)}down(){this.date.setMinutes(this.date.getMinutes()-1)}setTo(e){this.date.setMinutes(parseInt(e.substr(-2)))}toString(){let e=this.date.getMinutes();return this.token.length>1?String(e).padStart(2,"0"):e}};xs.exports=xt});var Os=f((b0,Ms)=>{"use strict";var H_=ue(),Nt=class extends H_{constructor(e={}){super(e)}up(){this.date.setMonth(this.date.getMonth()+1)}down(){this.date.setMonth(this.date.getMonth()-1)}setTo(e){e=parseInt(e.substr(-2))-1,this.date.setMonth(e<0?0:e)}toString(){let e=this.date.getMonth(),t=this.token.length;return t===2?String(e+1).padStart(2,"0"):t===3?this.locales.monthsShort[e]:t===4?this.locales.months[e]:String(e+1)}};Ms.exports=Nt});var Ps=f((R0,Bs)=>{"use strict";var W_=ue(),Mt=class extends W_{constructor(e={}){super(e)}up(){this.date.setSeconds(this.date.getSeconds()+1)}down(){this.date.setSeconds(this.date.getSeconds()-1)}setTo(e){this.date.setSeconds(parseInt(e.substr(-2)))}toString(){let e=this.date.getSeconds();return this.token.length>1?String(e).padStart(2,"0"):e}};Bs.exports=Mt});var Ws=f((y0,Hs)=>{"use strict";var k_=ue(),Ot=class extends k_{constructor(e={}){super(e)}up(){this.date.setFullYear(this.date.getFullYear()+1)}down(){this.date.setFullYear(this.date.getFullYear()-1)}setTo(e){this.date.setFullYear(e.substr(-4))}toString(){let e=String(this.date.getFullYear()).padStart(4,"0");return this.token.length===2?e.substr(-2):e}};Hs.exports=Ot});var qs=f((w0,ks)=>{"use strict";ks.exports={DatePart:ue(),Meridiem:Rs(),Day:ws(),Hours:vs(),Milliseconds:$s(),Minutes:Ns(),Month:Os(),Seconds:Ps(),Year:Ws()}});var Qs=f((S0,Js)=>{"use strict";function Us(n,e,t,r,i,s,u){try{var o=n[s](u),a=o.value}catch(l){t(l);return}o.done?e(a):Promise.resolve(a).then(r,i)}function Gs(n){return function(){var e=this,t=arguments;return new Promise(function(r,i){var s=n.apply(e,t);function u(a){Us(s,r,i,u,o,"next",a)}function o(a){Us(s,r,i,u,o,"throw",a)}u(void 0)})}}var Bt=H(),q_=fe(),Ht=re(),js=Ht.style,Vs=Ht.clear,U_=Ht.figures,Xs=W(),G_=Xs.erase,Ys=Xs.cursor,Te=qs(),Ks=Te.DatePart,j_=Te.Meridiem,V_=Te.Day,Y_=Te.Hours,K_=Te.Milliseconds,z_=Te.Minutes,X_=Te.Month,J_=Te.Seconds,Q_=Te.Year,Z_=/\\(.)|"((?:\\["\\]|[^"])+)"|(D[Do]?|d{3,4}|d)|(M{1,4})|(YY(?:YY)?)|([aA])|([Hh]{1,2})|(m{1,2})|(s{1,2})|(S{1,4})|./g,zs={1:({token:n})=>n.replace(/\\(.)/g,"$1"),2:n=>new V_(n),3:n=>new X_(n),4:n=>new Q_(n),5:n=>new j_(n),6:n=>new Y_(n),7:n=>new z_(n),8:n=>new J_(n),9:n=>new K_(n)},ec={months:"January,February,March,April,May,June,July,August,September,October,November,December".split(","),monthsShort:"Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec".split(","),weekdays:"Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday".split(","),weekdaysShort:"Sun,Mon,Tue,Wed,Thu,Fri,Sat".split(",")},Pt=class extends q_{constructor(e={}){super(e),this.msg=e.message,this.cursor=0,this.typed="",this.locales=Object.assign(ec,e.locales),this._date=e.initial||new Date,this.errorMsg=e.error||"Please Enter A Valid Value",this.validator=e.validate||(()=>!0),this.mask=e.mask||"YYYY-MM-DD HH:mm:ss",this.clear=Vs("",this.out.columns),this.render()}get value(){return this.date}get date(){return this._date}set date(e){e&&this._date.setTime(e.getTime())}set mask(e){let t;for(this.parts=[];t=Z_.exec(e);){let i=t.shift(),s=t.findIndex(u=>u!=null);this.parts.push(s in zs?zs[s]({token:t[s]||i,date:this.date,parts:this.parts,locales:this.locales}):t[s]||i)}let r=this.parts.reduce((i,s)=>(typeof s=="string"&&typeof i[i.length-1]=="string"?i[i.length-1]+=s:i.push(s),i),[]);this.parts.splice(0),this.parts.push(...r),this.reset()}moveCursor(e){this.typed="",this.cursor=e,this.fire()}reset(){this.moveCursor(this.parts.findIndex(e=>e instanceof Ks)),this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}validate(){var e=this;return Gs(function*(){let t=yield e.validator(e.value);typeof t=="string"&&(e.errorMsg=t,t=!1),e.error=!t})()}submit(){var e=this;return Gs(function*(){if(yield e.validate(),e.error){e.color="red",e.fire(),e.render();return}e.done=!0,e.aborted=!1,e.fire(),e.render(),e.out.write(`
`),e.close()})()}up(){this.typed="",this.parts[this.cursor].up(),this.render()}down(){this.typed="",this.parts[this.cursor].down(),this.render()}left(){let e=this.parts[this.cursor].prev();if(e==null)return this.bell();this.moveCursor(this.parts.indexOf(e)),this.render()}right(){let e=this.parts[this.cursor].next();if(e==null)return this.bell();this.moveCursor(this.parts.indexOf(e)),this.render()}next(){let e=this.parts[this.cursor].next();this.moveCursor(e?this.parts.indexOf(e):this.parts.findIndex(t=>t instanceof Ks)),this.render()}_(e){/\d/.test(e)&&(this.typed+=e,this.parts[this.cursor].setTo(this.typed),this.render())}render(){this.closed||(this.firstRender?this.out.write(Ys.hide):this.out.write(Vs(this.outputText,this.out.columns)),super.render(),this.outputText=[js.symbol(this.done,this.aborted),Bt.bold(this.msg),js.delimiter(!1),this.parts.reduce((e,t,r)=>e.concat(r===this.cursor&&!this.done?Bt.cyan().underline(t.toString()):t),[]).join("")].join(" "),this.error&&(this.outputText+=this.errorMsg.split(`
`).reduce((e,t,r)=>e+`
${r?" ":U_.pointerSmall} ${Bt.red().italic(t)}`,"")),this.out.write(G_.line+Ys.to(0)+this.outputText))}};Js.exports=Pt});var su=f((v0,iu)=>{"use strict";function Zs(n,e,t,r,i,s,u){try{var o=n[s](u),a=o.value}catch(l){t(l);return}o.done?e(a):Promise.resolve(a).then(r,i)}function eu(n){return function(){var e=this,t=arguments;return new Promise(function(r,i){var s=n.apply(e,t);function u(a){Zs(s,r,i,u,o,"next",a)}function o(a){Zs(s,r,i,u,o,"throw",a)}u(void 0)})}}var Mn=H(),nc=fe(),ru=W(),On=ru.cursor,tc=ru.erase,Bn=re(),Wt=Bn.style,rc=Bn.figures,nu=Bn.clear,ic=Bn.lines,sc=/[0-9]/,kt=n=>n!==void 0,tu=(n,e)=>{let t=Math.pow(10,e);return Math.round(n*t)/t},qt=class extends nc{constructor(e={}){super(e),this.transform=Wt.render(e.style),this.msg=e.message,this.initial=kt(e.initial)?e.initial:"",this.float=!!e.float,this.round=e.round||2,this.inc=e.increment||1,this.min=kt(e.min)?e.min:-1/0,this.max=kt(e.max)?e.max:1/0,this.errorMsg=e.error||"Please Enter A Valid Value",this.validator=e.validate||(()=>!0),this.color="cyan",this.value="",this.typed="",this.lastHit=0,this.render()}set value(e){!e&&e!==0?(this.placeholder=!0,this.rendered=Mn.gray(this.transform.render(`${this.initial}`)),this._value=""):(this.placeholder=!1,this.rendered=this.transform.render(`${tu(e,this.round)}`),this._value=tu(e,this.round)),this.fire()}get value(){return this._value}parse(e){return this.float?parseFloat(e):parseInt(e)}valid(e){return e==="-"||e==="."&&this.float||sc.test(e)}reset(){this.typed="",this.value="",this.fire(),this.render()}exit(){this.abort()}abort(){let e=this.value;this.value=e!==""?e:this.initial,this.done=this.aborted=!0,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}validate(){var e=this;return eu(function*(){let t=yield e.validator(e.value);typeof t=="string"&&(e.errorMsg=t,t=!1),e.error=!t})()}submit(){var e=this;return eu(function*(){if(yield e.validate(),e.error){e.color="red",e.fire(),e.render();return}let t=e.value;e.value=t!==""?t:e.initial,e.done=!0,e.aborted=!1,e.error=!1,e.fire(),e.render(),e.out.write(`
`),e.close()})()}up(){if(this.typed="",this.value===""&&(this.value=this.min-this.inc),this.value>=this.max)return this.bell();this.value+=this.inc,this.color="cyan",this.fire(),this.render()}down(){if(this.typed="",this.value===""&&(this.value=this.min+this.inc),this.value<=this.min)return this.bell();this.value-=this.inc,this.color="cyan",this.fire(),this.render()}delete(){let e=this.value.toString();if(e.length===0)return this.bell();this.value=this.parse(e=e.slice(0,-1))||"",this.value!==""&&this.value<this.min&&(this.value=this.min),this.color="cyan",this.fire(),this.render()}next(){this.value=this.initial,this.fire(),this.render()}_(e,t){if(!this.valid(e))return this.bell();let r=Date.now();if(r-this.lastHit>1e3&&(this.typed=""),this.typed+=e,this.lastHit=r,this.color="cyan",e===".")return this.fire();this.value=Math.min(this.parse(this.typed),this.max),this.value>this.max&&(this.value=this.max),this.value<this.min&&(this.value=this.min),this.fire(),this.render()}render(){this.closed||(this.firstRender||(this.outputError&&this.out.write(On.down(ic(this.outputError,this.out.columns)-1)+nu(this.outputError,this.out.columns)),this.out.write(nu(this.outputText,this.out.columns))),super.render(),this.outputError="",this.outputText=[Wt.symbol(this.done,this.aborted),Mn.bold(this.msg),Wt.delimiter(this.done),!this.done||!this.done&&!this.placeholder?Mn[this.color]().underline(this.rendered):this.rendered].join(" "),this.error&&(this.outputError+=this.errorMsg.split(`
`).reduce((e,t,r)=>e+`
${r?" ":rc.pointerSmall} ${Mn.red().italic(t)}`,"")),this.out.write(tc.line+On.to(0)+this.outputText+On.save+this.outputError+On.restore))}};iu.exports=qt});var Gt=f((F0,lu)=>{"use strict";var oe=H(),uc=W(),oc=uc.cursor,lc=fe(),hn=re(),uu=hn.clear,Ie=hn.figures,ou=hn.style,ac=hn.wrap,hc=hn.entriesToDisplay,Ut=class extends lc{constructor(e={}){super(e),this.msg=e.message,this.cursor=e.cursor||0,this.scrollIndex=e.cursor||0,this.hint=e.hint||"",this.warn=e.warn||"- This option is disabled -",this.minSelected=e.min,this.showMinError=!1,this.maxChoices=e.max,this.instructions=e.instructions,this.optionsPerPage=e.optionsPerPage||10,this.value=e.choices.map((t,r)=>(typeof t=="string"&&(t={title:t,value:r}),{title:t&&(t.title||t.value||t),description:t&&t.description,value:t&&(t.value===void 0?r:t.value),selected:t&&t.selected,disabled:t&&t.disabled})),this.clear=uu("",this.out.columns),e.overrideRender||this.render()}reset(){this.value.map(e=>!e.selected),this.cursor=0,this.fire(),this.render()}selected(){return this.value.filter(e=>e.selected)}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){let e=this.value.filter(t=>t.selected);this.minSelected&&e.length<this.minSelected?(this.showMinError=!0,this.render()):(this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}first(){this.cursor=0,this.render()}last(){this.cursor=this.value.length-1,this.render()}next(){this.cursor=(this.cursor+1)%this.value.length,this.render()}up(){this.cursor===0?this.cursor=this.value.length-1:this.cursor--,this.render()}down(){this.cursor===this.value.length-1?this.cursor=0:this.cursor++,this.render()}left(){this.value[this.cursor].selected=!1,this.render()}right(){if(this.value.filter(e=>e.selected).length>=this.maxChoices)return this.bell();this.value[this.cursor].selected=!0,this.render()}handleSpaceToggle(){let e=this.value[this.cursor];if(e.selected)e.selected=!1,this.render();else{if(e.disabled||this.value.filter(t=>t.selected).length>=this.maxChoices)return this.bell();e.selected=!0,this.render()}}toggleAll(){if(this.maxChoices!==void 0||this.value[this.cursor].disabled)return this.bell();let e=!this.value[this.cursor].selected;this.value.filter(t=>!t.disabled).forEach(t=>t.selected=e),this.render()}_(e,t){if(e===" ")this.handleSpaceToggle();else if(e==="a")this.toggleAll();else return this.bell()}renderInstructions(){return this.instructions===void 0||this.instructions?typeof this.instructions=="string"?this.instructions:`
Instructions:
    ${Ie.arrowUp}/${Ie.arrowDown}: Highlight option
    ${Ie.arrowLeft}/${Ie.arrowRight}/[space]: Toggle selection
`+(this.maxChoices===void 0?`    a: Toggle all
`:"")+"    enter/return: Complete answer":""}renderOption(e,t,r,i){let s=(t.selected?oe.green(Ie.radioOn):Ie.radioOff)+" "+i+" ",u,o;return t.disabled?u=e===r?oe.gray().underline(t.title):oe.strikethrough().gray(t.title):(u=e===r?oe.cyan().underline(t.title):t.title,e===r&&t.description&&(o=` - ${t.description}`,(s.length+u.length+o.length>=this.out.columns||t.description.split(/\r?\n/).length>1)&&(o=`
`+ac(t.description,{margin:s.length,width:this.out.columns})))),s+u+oe.gray(o||"")}paginateOptions(e){if(e.length===0)return oe.red("No matches for this query.");let t=hc(this.cursor,e.length,this.optionsPerPage),r=t.startIndex,i=t.endIndex,s,u=[];for(let o=r;o<i;o++)o===r&&r>0?s=Ie.arrowUp:o===i-1&&i<e.length?s=Ie.arrowDown:s=" ",u.push(this.renderOption(this.cursor,e[o],o,s));return`
`+u.join(`
`)}renderOptions(e){return this.done?"":this.paginateOptions(e)}renderDoneOrInstructions(){if(this.done)return this.value.filter(t=>t.selected).map(t=>t.title).join(", ");let e=[oe.gray(this.hint),this.renderInstructions()];return this.value[this.cursor].disabled&&e.push(oe.yellow(this.warn)),e.join(" ")}render(){if(this.closed)return;this.firstRender&&this.out.write(oc.hide),super.render();let e=[ou.symbol(this.done,this.aborted),oe.bold(this.msg),ou.delimiter(!1),this.renderDoneOrInstructions()].join(" ");this.showMinError&&(e+=oe.red(`You must select a minimum of ${this.minSelected} choices.`),this.showMinError=!1),e+=this.renderOptions(this.value),this.out.write(this.clear+e),this.clear=uu(e,this.out.columns)}};lu.exports=Ut});var Du=f(($0,fu)=>{"use strict";function au(n,e,t,r,i,s,u){try{var o=n[s](u),a=o.value}catch(l){t(l);return}o.done?e(a):Promise.resolve(a).then(r,i)}function _c(n){return function(){var e=this,t=arguments;return new Promise(function(r,i){var s=n.apply(e,t);function u(a){au(s,r,i,u,o,"next",a)}function o(a){au(s,r,i,u,o,"throw",a)}u(void 0)})}}var _n=H(),cc=fe(),du=W(),dc=du.erase,hu=du.cursor,cn=re(),jt=cn.style,_u=cn.clear,Vt=cn.figures,fc=cn.wrap,Dc=cn.entriesToDisplay,cu=(n,e)=>n[e]&&(n[e].value||n[e].title||n[e]),Tc=(n,e)=>n[e]&&(n[e].title||n[e].value||n[e]),pc=(n,e)=>{let t=n.findIndex(r=>r.value===e||r.title===e);return t>-1?t:void 0},Yt=class extends cc{constructor(e={}){super(e),this.msg=e.message,this.suggest=e.suggest,this.choices=e.choices,this.initial=typeof e.initial=="number"?e.initial:pc(e.choices,e.initial),this.select=this.initial||e.cursor||0,this.i18n={noMatches:e.noMatches||"no matches found"},this.fallback=e.fallback||this.initial,this.clearFirst=e.clearFirst||!1,this.suggestions=[],this.input="",this.limit=e.limit||10,this.cursor=0,this.transform=jt.render(e.style),this.scale=this.transform.scale,this.render=this.render.bind(this),this.complete=this.complete.bind(this),this.clear=_u("",this.out.columns),this.complete(this.render),this.render()}set fallback(e){this._fb=Number.isSafeInteger(parseInt(e))?parseInt(e):e}get fallback(){let e;return typeof this._fb=="number"?e=this.choices[this._fb]:typeof this._fb=="string"&&(e={title:this._fb}),e||this._fb||{title:this.i18n.noMatches}}moveSelect(e){this.select=e,this.suggestions.length>0?this.value=cu(this.suggestions,e):this.value=this.fallback.value,this.fire()}complete(e){var t=this;return _c(function*(){let r=t.completing=t.suggest(t.input,t.choices),i=yield r;if(t.completing!==r)return;t.suggestions=i.map((u,o,a)=>({title:Tc(a,o),value:cu(a,o),description:u.description})),t.completing=!1;let s=Math.max(i.length-1,0);t.moveSelect(Math.min(s,t.select)),e&&e()})()}reset(){this.input="",this.complete(()=>{this.moveSelect(this.initial!==void 0?this.initial:0),this.render()}),this.render()}exit(){this.clearFirst&&this.input.length>0?this.reset():(this.done=this.exited=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}abort(){this.done=this.aborted=!0,this.exited=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.done=!0,this.aborted=this.exited=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}_(e,t){let r=this.input.slice(0,this.cursor),i=this.input.slice(this.cursor);this.input=`${r}${e}${i}`,this.cursor=r.length+1,this.complete(this.render),this.render()}delete(){if(this.cursor===0)return this.bell();let e=this.input.slice(0,this.cursor-1),t=this.input.slice(this.cursor);this.input=`${e}${t}`,this.complete(this.render),this.cursor=this.cursor-1,this.render()}deleteForward(){if(this.cursor*this.scale>=this.rendered.length)return this.bell();let e=this.input.slice(0,this.cursor),t=this.input.slice(this.cursor+1);this.input=`${e}${t}`,this.complete(this.render),this.render()}first(){this.moveSelect(0),this.render()}last(){this.moveSelect(this.suggestions.length-1),this.render()}up(){this.select===0?this.moveSelect(this.suggestions.length-1):this.moveSelect(this.select-1),this.render()}down(){this.select===this.suggestions.length-1?this.moveSelect(0):this.moveSelect(this.select+1),this.render()}next(){this.select===this.suggestions.length-1?this.moveSelect(0):this.moveSelect(this.select+1),this.render()}nextPage(){this.moveSelect(Math.min(this.select+this.limit,this.suggestions.length-1)),this.render()}prevPage(){this.moveSelect(Math.max(this.select-this.limit,0)),this.render()}left(){if(this.cursor<=0)return this.bell();this.cursor=this.cursor-1,this.render()}right(){if(this.cursor*this.scale>=this.rendered.length)return this.bell();this.cursor=this.cursor+1,this.render()}renderOption(e,t,r,i){let s,u=r?Vt.arrowUp:i?Vt.arrowDown:" ",o=t?_n.cyan().underline(e.title):e.title;return u=(t?_n.cyan(Vt.pointer)+" ":"  ")+u,e.description&&(s=` - ${e.description}`,(u.length+o.length+s.length>=this.out.columns||e.description.split(/\r?\n/).length>1)&&(s=`
`+fc(e.description,{margin:3,width:this.out.columns}))),u+" "+o+_n.gray(s||"")}render(){if(this.closed)return;this.firstRender?this.out.write(hu.hide):this.out.write(_u(this.outputText,this.out.columns)),super.render();let e=Dc(this.select,this.choices.length,this.limit),t=e.startIndex,r=e.endIndex;if(this.outputText=[jt.symbol(this.done,this.aborted,this.exited),_n.bold(this.msg),jt.delimiter(this.completing),this.done&&this.suggestions[this.select]?this.suggestions[this.select].title:this.rendered=this.transform.render(this.input)].join(" "),!this.done){let i=this.suggestions.slice(t,r).map((s,u)=>this.renderOption(s,this.select===u+t,u===0&&t>0,u+t===r-1&&r<this.choices.length)).join(`
`);this.outputText+=`
`+(i||_n.gray(this.fallback.title))}this.out.write(dc.line+hu.to(0)+this.outputText)}};fu.exports=Yt});var gu=f((x0,Eu)=>{"use strict";var pe=H(),Ec=W(),gc=Ec.cursor,Lc=Gt(),zt=re(),Tu=zt.clear,pu=zt.style,Ve=zt.figures,Kt=class extends Lc{constructor(e={}){e.overrideRender=!0,super(e),this.inputValue="",this.clear=Tu("",this.out.columns),this.filteredOptions=this.value,this.render()}last(){this.cursor=this.filteredOptions.length-1,this.render()}next(){this.cursor=(this.cursor+1)%this.filteredOptions.length,this.render()}up(){this.cursor===0?this.cursor=this.filteredOptions.length-1:this.cursor--,this.render()}down(){this.cursor===this.filteredOptions.length-1?this.cursor=0:this.cursor++,this.render()}left(){this.filteredOptions[this.cursor].selected=!1,this.render()}right(){if(this.value.filter(e=>e.selected).length>=this.maxChoices)return this.bell();this.filteredOptions[this.cursor].selected=!0,this.render()}delete(){this.inputValue.length&&(this.inputValue=this.inputValue.substr(0,this.inputValue.length-1),this.updateFilteredOptions())}updateFilteredOptions(){let e=this.filteredOptions[this.cursor];this.filteredOptions=this.value.filter(r=>this.inputValue?!!(typeof r.title=="string"&&r.title.toLowerCase().includes(this.inputValue.toLowerCase())||typeof r.value=="string"&&r.value.toLowerCase().includes(this.inputValue.toLowerCase())):!0);let t=this.filteredOptions.findIndex(r=>r===e);this.cursor=t<0?0:t,this.render()}handleSpaceToggle(){let e=this.filteredOptions[this.cursor];if(e.selected)e.selected=!1,this.render();else{if(e.disabled||this.value.filter(t=>t.selected).length>=this.maxChoices)return this.bell();e.selected=!0,this.render()}}handleInputChange(e){this.inputValue=this.inputValue+e,this.updateFilteredOptions()}_(e,t){e===" "?this.handleSpaceToggle():this.handleInputChange(e)}renderInstructions(){return this.instructions===void 0||this.instructions?typeof this.instructions=="string"?this.instructions:`
Instructions:
    ${Ve.arrowUp}/${Ve.arrowDown}: Highlight option
    ${Ve.arrowLeft}/${Ve.arrowRight}/[space]: Toggle selection
    [a,b,c]/delete: Filter choices
    enter/return: Complete answer
`:""}renderCurrentInput(){return`
Filtered results for: ${this.inputValue?this.inputValue:pe.gray("Enter something to filter")}
`}renderOption(e,t,r){let i;return t.disabled?i=e===r?pe.gray().underline(t.title):pe.strikethrough().gray(t.title):i=e===r?pe.cyan().underline(t.title):t.title,(t.selected?pe.green(Ve.radioOn):Ve.radioOff)+"  "+i}renderDoneOrInstructions(){if(this.done)return this.value.filter(t=>t.selected).map(t=>t.title).join(", ");let e=[pe.gray(this.hint),this.renderInstructions(),this.renderCurrentInput()];return this.filteredOptions.length&&this.filteredOptions[this.cursor].disabled&&e.push(pe.yellow(this.warn)),e.join(" ")}render(){if(this.closed)return;this.firstRender&&this.out.write(gc.hide),super.render();let e=[pu.symbol(this.done,this.aborted),pe.bold(this.msg),pu.delimiter(!1),this.renderDoneOrInstructions()].join(" ");this.showMinError&&(e+=pe.red(`You must select a minimum of ${this.minSelected} choices.`),this.showMinError=!1),e+=this.renderOptions(this.filteredOptions),this.out.write(this.clear+e),this.clear=Tu(e,this.out.columns)}};Eu.exports=Kt});var Ru=f((N0,bu)=>{"use strict";var Lu=H(),Ac=fe(),Iu=re(),Au=Iu.style,mc=Iu.clear,Cu=W(),Ic=Cu.erase,mu=Cu.cursor,Xt=class extends Ac{constructor(e={}){super(e),this.msg=e.message,this.value=e.initial,this.initialValue=!!e.initial,this.yesMsg=e.yes||"yes",this.yesOption=e.yesOption||"(Y/n)",this.noMsg=e.no||"no",this.noOption=e.noOption||"(y/N)",this.render()}reset(){this.value=this.initialValue,this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.value=this.value||!1,this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}_(e,t){return e.toLowerCase()==="y"?(this.value=!0,this.submit()):e.toLowerCase()==="n"?(this.value=!1,this.submit()):this.bell()}render(){this.closed||(this.firstRender?this.out.write(mu.hide):this.out.write(mc(this.outputText,this.out.columns)),super.render(),this.outputText=[Au.symbol(this.done,this.aborted),Lu.bold(this.msg),Au.delimiter(this.done),this.done?this.value?this.yesMsg:this.noMsg:Lu.gray(this.initialValue?this.yesOption:this.noOption)].join(" "),this.out.write(Ic.line+mu.to(0)+this.outputText))}};bu.exports=Xt});var wu=f((M0,yu)=>{"use strict";yu.exports={TextPrompt:ds(),SelectPrompt:ps(),TogglePrompt:Is(),DatePrompt:Qs(),NumberPrompt:su(),MultiselectPrompt:Gt(),AutocompletePrompt:Du(),AutocompleteMultiselectPrompt:gu(),ConfirmPrompt:Ru()}});var vu=f(Su=>{"use strict";var K=Su,Cc=wu(),Pn=n=>n;function le(n,e,t={}){return new Promise((r,i)=>{let s=new Cc[n](e),u=t.onAbort||Pn,o=t.onSubmit||Pn,a=t.onExit||Pn;s.on("state",e.onState||Pn),s.on("submit",l=>r(o(l))),s.on("exit",l=>r(a(l))),s.on("abort",l=>i(u(l)))})}K.text=n=>le("TextPrompt",n);K.password=n=>(n.style="password",K.text(n));K.invisible=n=>(n.style="invisible",K.text(n));K.number=n=>le("NumberPrompt",n);K.date=n=>le("DatePrompt",n);K.confirm=n=>le("ConfirmPrompt",n);K.list=n=>{let e=n.separator||",";return le("TextPrompt",n,{onSubmit:t=>t.split(e).map(r=>r.trim())})};K.toggle=n=>le("TogglePrompt",n);K.select=n=>le("SelectPrompt",n);K.multiselect=n=>{n.choices=[].concat(n.choices||[]);let e=t=>t.filter(r=>r.selected).map(r=>r.value);return le("MultiselectPrompt",n,{onAbort:e,onSubmit:e})};K.autocompleteMultiselect=n=>{n.choices=[].concat(n.choices||[]);let e=t=>t.filter(r=>r.selected).map(r=>r.value);return le("AutocompleteMultiselectPrompt",n,{onAbort:e,onSubmit:e})};var bc=(n,e)=>Promise.resolve(e.filter(t=>t.title.slice(0,n.length).toLowerCase()===n.toLowerCase()));K.autocomplete=n=>(n.suggest=n.suggest||bc,n.choices=[].concat(n.choices||[]),le("AutocompletePrompt",n))});var Pu=f((B0,Bu)=>{"use strict";function Fu(n,e){var t=Object.keys(n);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(n);e&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(n,i).enumerable})),t.push.apply(t,r)}return t}function $u(n){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Fu(Object(t),!0).forEach(function(r){Rc(n,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(t)):Fu(Object(t)).forEach(function(r){Object.defineProperty(n,r,Object.getOwnPropertyDescriptor(t,r))})}return n}function Rc(n,e,t){return e in n?Object.defineProperty(n,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):n[e]=t,n}function yc(n,e){var t=typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(!t){if(Array.isArray(n)||(t=wc(n))||e&&n&&typeof n.length=="number"){t&&(n=t);var r=0,i=function(){};return{s:i,n:function(){return r>=n.length?{done:!0}:{done:!1,value:n[r++]}},e:function(l){throw l},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var s=!0,u=!1,o;return{s:function(){t=t.call(n)},n:function(){var l=t.next();return s=l.done,l},e:function(l){u=!0,o=l},f:function(){try{!s&&t.return!=null&&t.return()}finally{if(u)throw o}}}}function wc(n,e){if(n){if(typeof n=="string")return xu(n,e);var t=Object.prototype.toString.call(n).slice(8,-1);if(t==="Object"&&n.constructor&&(t=n.constructor.name),t==="Map"||t==="Set")return Array.from(n);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return xu(n,e)}}function xu(n,e){(e==null||e>n.length)&&(e=n.length);for(var t=0,r=new Array(e);t<e;t++)r[t]=n[t];return r}function Nu(n,e,t,r,i,s,u){try{var o=n[s](u),a=o.value}catch(l){t(l);return}o.done?e(a):Promise.resolve(a).then(r,i)}function Mu(n){return function(){var e=this,t=arguments;return new Promise(function(r,i){var s=n.apply(e,t);function u(a){Nu(s,r,i,u,o,"next",a)}function o(a){Nu(s,r,i,u,o,"throw",a)}u(void 0)})}}var Jt=vu(),Sc=["suggest","format","onState","validate","onRender","type"],Ou=()=>{};function Ce(){return Qt.apply(this,arguments)}function Qt(){return Qt=Mu(function*(n=[],{onSubmit:e=Ou,onCancel:t=Ou}={}){let r={},i=Ce._override||{};n=[].concat(n);let s,u,o,a,l,m,I=(function(){var y=Mu(function*(v,S,x=!1){if(!(!x&&v.validate&&v.validate(S)!==!0))return v.format?yield v.format(S,r):S});return function(S,x){return y.apply(this,arguments)}})();var w=yc(n),L;try{for(w.s();!(L=w.n()).done;){u=L.value;var E=u;if(a=E.name,l=E.type,typeof l=="function"&&(l=yield l(s,$u({},r),u),u.type=l),!!l){for(let y in u){if(Sc.includes(y))continue;let v=u[y];u[y]=typeof v=="function"?yield v(s,$u({},r),m):v}if(m=u,typeof u.message!="string")throw new Error("prompt message is required");var R=u;if(a=R.name,l=R.type,Jt[l]===void 0)throw new Error(`prompt type (${l}) is not defined`);if(i[u.name]!==void 0&&(s=yield I(u,i[u.name]),s!==void 0)){r[a]=s;continue}try{s=Ce._injected?vc(Ce._injected,u.initial):yield Jt[l](u),r[a]=s=yield I(u,s,!0),o=yield e(u,s,r)}catch{o=!(yield t(u,r))}if(o)return r}}}catch(y){w.e(y)}finally{w.f()}return r}),Qt.apply(this,arguments)}function vc(n,e){let t=n.shift();if(t instanceof Error)throw t;return t===void 0?e:t}function Fc(n){Ce._injected=(Ce._injected||[]).concat(n)}function $c(n){Ce._override=Object.assign({},n)}Bu.exports=Object.assign(Ce,{prompt:Ce,prompts:Jt,inject:Fc,override:$c})});var Wu=f((P0,Hu)=>{"use strict";Hu.exports=(n,e)=>{if(!(n.meta&&n.name!=="escape")){if(n.ctrl){if(n.name==="a")return"first";if(n.name==="c"||n.name==="d")return"abort";if(n.name==="e")return"last";if(n.name==="g")return"reset"}if(e){if(n.name==="j")return"down";if(n.name==="k")return"up"}return n.name==="return"||n.name==="enter"?"submit":n.name==="backspace"?"delete":n.name==="delete"?"deleteForward":n.name==="abort"?"abort":n.name==="escape"?"exit":n.name==="tab"?"next":n.name==="pagedown"?"nextPage":n.name==="pageup"?"prevPage":n.name==="home"?"home":n.name==="end"?"end":n.name==="up"?"up":n.name==="down"?"down":n.name==="right"?"right":n.name==="left"?"left":!1}}});var Hn=f((H0,ku)=>{"use strict";ku.exports=n=>{let e=["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)","(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PRZcf-ntqry=><~]))"].join("|"),t=new RegExp(e,"g");return typeof n=="string"?n.replace(t,""):n}});var Gu=f((W0,Uu)=>{"use strict";var xc=Hn(),{erase:qu,cursor:Nc}=W(),Mc=n=>[...xc(n)].length;Uu.exports=function(n,e){if(!e)return qu.line+Nc.to(0);let t=0,r=n.split(/\r?\n/);for(let i of r)t+=1+Math.floor(Math.max(Mc(i)-1,0)/e);return qu.lines(t)}});var Zt=f((k0,ju)=>{"use strict";var dn={arrowUp:"\u2191",arrowDown:"\u2193",arrowLeft:"\u2190",arrowRight:"\u2192",radioOn:"\u25C9",radioOff:"\u25EF",tick:"\u2714",cross:"\u2716",ellipsis:"\u2026",pointerSmall:"\u203A",line:"\u2500",pointer:"\u276F"},Oc={arrowUp:dn.arrowUp,arrowDown:dn.arrowDown,arrowLeft:dn.arrowLeft,arrowRight:dn.arrowRight,radioOn:"(*)",radioOff:"( )",tick:"\u221A",cross:"\xD7",ellipsis:"...",pointerSmall:"\xBB",line:"\u2500",pointer:">"},Bc=process.platform==="win32"?Oc:dn;ju.exports=Bc});var Yu=f((q0,Vu)=>{"use strict";var Ye=H(),xe=Zt(),er=Object.freeze({password:{scale:1,render:n=>"*".repeat(n.length)},emoji:{scale:2,render:n=>"\u{1F603}".repeat(n.length)},invisible:{scale:0,render:n=>""},default:{scale:1,render:n=>`${n}`}}),Pc=n=>er[n]||er.default,fn=Object.freeze({aborted:Ye.red(xe.cross),done:Ye.green(xe.tick),exited:Ye.yellow(xe.cross),default:Ye.cyan("?")}),Hc=(n,e,t)=>e?fn.aborted:t?fn.exited:n?fn.done:fn.default,Wc=n=>Ye.gray(n?xe.ellipsis:xe.pointerSmall),kc=(n,e)=>Ye.gray(n?e?xe.pointerSmall:"+":xe.line);Vu.exports={styles:er,render:Pc,symbols:fn,symbol:Hc,delimiter:Wc,item:kc}});var zu=f((U0,Ku)=>{"use strict";var qc=Hn();Ku.exports=function(n,e){let t=String(qc(n)||"").split(/\r?\n/);return e?t.map(r=>Math.ceil(r.length/e)).reduce((r,i)=>r+i):t.length}});var Ju=f((G0,Xu)=>{"use strict";Xu.exports=(n,e={})=>{let t=Number.isSafeInteger(parseInt(e.margin))?new Array(parseInt(e.margin)).fill(" ").join(""):e.margin||"",r=e.width;return(n||"").split(/\r?\n/g).map(i=>i.split(/\s+/g).reduce((s,u)=>(u.length+t.length>=r||s[s.length-1].length+u.length+1<r?s[s.length-1]+=` ${u}`:s.push(`${t}${u}`),s),[t]).join(`
`)).join(`
`)}});var Zu=f((j0,Qu)=>{"use strict";Qu.exports=(n,e,t)=>{t=t||e;let r=Math.min(e-t,n-Math.floor(t/2));r<0&&(r=0);let i=Math.min(r+t,e);return{startIndex:r,endIndex:i}}});var ie=f((V0,eo)=>{"use strict";eo.exports={action:Wu(),clear:Gu(),style:Yu(),strip:Hn(),figures:Zt(),lines:zu(),wrap:Ju(),entriesToDisplay:Zu()}});var Ee=f((Y0,to)=>{"use strict";var no=require("readline"),{action:Uc}=ie(),Gc=require("events"),{beep:jc,cursor:Vc}=W(),Yc=H(),nr=class extends Gc{constructor(e={}){super(),this.firstRender=!0,this.in=e.stdin||process.stdin,this.out=e.stdout||process.stdout,this.onRender=(e.onRender||(()=>{})).bind(this);let t=no.createInterface({input:this.in,escapeCodeTimeout:50});no.emitKeypressEvents(this.in,t),this.in.isTTY&&this.in.setRawMode(!0);let r=["SelectPrompt","MultiselectPrompt"].indexOf(this.constructor.name)>-1,i=(s,u)=>{let o=Uc(u,r);o===!1?this._&&this._(s,u):typeof this[o]=="function"?this[o](u):this.bell()};this.close=()=>{this.out.write(Vc.show),this.in.removeListener("keypress",i),this.in.isTTY&&this.in.setRawMode(!1),t.close(),this.emit(this.aborted?"abort":this.exited?"exit":"submit",this.value),this.closed=!0},this.in.on("keypress",i)}fire(){this.emit("state",{value:this.value,aborted:!!this.aborted,exited:!!this.exited})}bell(){this.out.write(jc)}render(){this.onRender(Yc),this.firstRender&&(this.firstRender=!1)}};to.exports=nr});var io=f((K0,ro)=>{var Wn=H(),Kc=Ee(),{erase:zc,cursor:Dn}=W(),{style:tr,clear:rr,lines:Xc,figures:Jc}=ie(),ir=class extends Kc{constructor(e={}){super(e),this.transform=tr.render(e.style),this.scale=this.transform.scale,this.msg=e.message,this.initial=e.initial||"",this.validator=e.validate||(()=>!0),this.value="",this.errorMsg=e.error||"Please Enter A Valid Value",this.cursor=+!!this.initial,this.cursorOffset=0,this.clear=rr("",this.out.columns),this.render()}set value(e){!e&&this.initial?(this.placeholder=!0,this.rendered=Wn.gray(this.transform.render(this.initial))):(this.placeholder=!1,this.rendered=this.transform.render(e)),this._value=e,this.fire()}get value(){return this._value}reset(){this.value="",this.cursor=+!!this.initial,this.cursorOffset=0,this.fire(),this.render()}exit(){this.abort()}abort(){this.value=this.value||this.initial,this.done=this.aborted=!0,this.error=!1,this.red=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}async validate(){let e=await this.validator(this.value);typeof e=="string"&&(this.errorMsg=e,e=!1),this.error=!e}async submit(){if(this.value=this.value||this.initial,this.cursorOffset=0,this.cursor=this.rendered.length,await this.validate(),this.error){this.red=!0,this.fire(),this.render();return}this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}next(){if(!this.placeholder)return this.bell();this.value=this.initial,this.cursor=this.rendered.length,this.fire(),this.render()}moveCursor(e){this.placeholder||(this.cursor=this.cursor+e,this.cursorOffset+=e)}_(e,t){let r=this.value.slice(0,this.cursor),i=this.value.slice(this.cursor);this.value=`${r}${e}${i}`,this.red=!1,this.cursor=this.placeholder?0:r.length+1,this.render()}delete(){if(this.isCursorAtStart())return this.bell();let e=this.value.slice(0,this.cursor-1),t=this.value.slice(this.cursor);this.value=`${e}${t}`,this.red=!1,this.isCursorAtStart()?this.cursorOffset=0:(this.cursorOffset++,this.moveCursor(-1)),this.render()}deleteForward(){if(this.cursor*this.scale>=this.rendered.length||this.placeholder)return this.bell();let e=this.value.slice(0,this.cursor),t=this.value.slice(this.cursor+1);this.value=`${e}${t}`,this.red=!1,this.isCursorAtEnd()?this.cursorOffset=0:this.cursorOffset++,this.render()}first(){this.cursor=0,this.render()}last(){this.cursor=this.value.length,this.render()}left(){if(this.cursor<=0||this.placeholder)return this.bell();this.moveCursor(-1),this.render()}right(){if(this.cursor*this.scale>=this.rendered.length||this.placeholder)return this.bell();this.moveCursor(1),this.render()}isCursorAtStart(){return this.cursor===0||this.placeholder&&this.cursor===1}isCursorAtEnd(){return this.cursor===this.rendered.length||this.placeholder&&this.cursor===this.rendered.length+1}render(){this.closed||(this.firstRender||(this.outputError&&this.out.write(Dn.down(Xc(this.outputError,this.out.columns)-1)+rr(this.outputError,this.out.columns)),this.out.write(rr(this.outputText,this.out.columns))),super.render(),this.outputError="",this.outputText=[tr.symbol(this.done,this.aborted),Wn.bold(this.msg),tr.delimiter(this.done),this.red?Wn.red(this.rendered):this.rendered].join(" "),this.error&&(this.outputError+=this.errorMsg.split(`
`).reduce((e,t,r)=>e+`
${r?" ":Jc.pointerSmall} ${Wn.red().italic(t)}`,"")),this.out.write(zc.line+Dn.to(0)+this.outputText+Dn.save+this.outputError+Dn.restore+Dn.move(this.cursorOffset,0)))}};ro.exports=ir});var lo=f((z0,oo)=>{"use strict";var ge=H(),Qc=Ee(),{style:so,clear:uo,figures:kn,wrap:Zc,entriesToDisplay:ed}=ie(),{cursor:nd}=W(),sr=class extends Qc{constructor(e={}){super(e),this.msg=e.message,this.hint=e.hint||"- Use arrow-keys. Return to submit.",this.warn=e.warn||"- This option is disabled",this.cursor=e.initial||0,this.choices=e.choices.map((t,r)=>(typeof t=="string"&&(t={title:t,value:r}),{title:t&&(t.title||t.value||t),value:t&&(t.value===void 0?r:t.value),description:t&&t.description,selected:t&&t.selected,disabled:t&&t.disabled})),this.optionsPerPage=e.optionsPerPage||10,this.value=(this.choices[this.cursor]||{}).value,this.clear=uo("",this.out.columns),this.render()}moveCursor(e){this.cursor=e,this.value=this.choices[e].value,this.fire()}reset(){this.moveCursor(0),this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.selection.disabled?this.bell():(this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}first(){this.moveCursor(0),this.render()}last(){this.moveCursor(this.choices.length-1),this.render()}up(){this.cursor===0?this.moveCursor(this.choices.length-1):this.moveCursor(this.cursor-1),this.render()}down(){this.cursor===this.choices.length-1?this.moveCursor(0):this.moveCursor(this.cursor+1),this.render()}next(){this.moveCursor((this.cursor+1)%this.choices.length),this.render()}_(e,t){if(e===" ")return this.submit()}get selection(){return this.choices[this.cursor]}render(){if(this.closed)return;this.firstRender?this.out.write(nd.hide):this.out.write(uo(this.outputText,this.out.columns)),super.render();let{startIndex:e,endIndex:t}=ed(this.cursor,this.choices.length,this.optionsPerPage);if(this.outputText=[so.symbol(this.done,this.aborted),ge.bold(this.msg),so.delimiter(!1),this.done?this.selection.title:this.selection.disabled?ge.yellow(this.warn):ge.gray(this.hint)].join(" "),!this.done){this.outputText+=`
`;for(let r=e;r<t;r++){let i,s,u="",o=this.choices[r];r===e&&e>0?s=kn.arrowUp:r===t-1&&t<this.choices.length?s=kn.arrowDown:s=" ",o.disabled?(i=this.cursor===r?ge.gray().underline(o.title):ge.strikethrough().gray(o.title),s=(this.cursor===r?ge.bold().gray(kn.pointer)+" ":"  ")+s):(i=this.cursor===r?ge.cyan().underline(o.title):o.title,s=(this.cursor===r?ge.cyan(kn.pointer)+" ":"  ")+s,o.description&&this.cursor===r&&(u=` - ${o.description}`,(s.length+i.length+u.length>=this.out.columns||o.description.split(/\r?\n/).length>1)&&(u=`
`+Zc(o.description,{margin:3,width:this.out.columns})))),this.outputText+=`${s} ${i}${ge.gray(u)}
`}}this.out.write(this.outputText)}};oo.exports=sr});var co=f((X0,_o)=>{var qn=H(),td=Ee(),{style:ao,clear:rd}=ie(),{cursor:ho,erase:id}=W(),ur=class extends td{constructor(e={}){super(e),this.msg=e.message,this.value=!!e.initial,this.active=e.active||"on",this.inactive=e.inactive||"off",this.initialValue=this.value,this.render()}reset(){this.value=this.initialValue,this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}deactivate(){if(this.value===!1)return this.bell();this.value=!1,this.render()}activate(){if(this.value===!0)return this.bell();this.value=!0,this.render()}delete(){this.deactivate()}left(){this.deactivate()}right(){this.activate()}down(){this.deactivate()}up(){this.activate()}next(){this.value=!this.value,this.fire(),this.render()}_(e,t){if(e===" ")this.value=!this.value;else if(e==="1")this.value=!0;else if(e==="0")this.value=!1;else return this.bell();this.render()}render(){this.closed||(this.firstRender?this.out.write(ho.hide):this.out.write(rd(this.outputText,this.out.columns)),super.render(),this.outputText=[ao.symbol(this.done,this.aborted),qn.bold(this.msg),ao.delimiter(this.done),this.value?this.inactive:qn.cyan().underline(this.inactive),qn.gray("/"),this.value?qn.cyan().underline(this.active):this.active].join(" "),this.out.write(id.line+ho.to(0)+this.outputText))}};_o.exports=ur});var ae=f((J0,fo)=>{"use strict";var or=class n{constructor({token:e,date:t,parts:r,locales:i}){this.token=e,this.date=t||new Date,this.parts=r||[this],this.locales=i||{}}up(){}down(){}next(){let e=this.parts.indexOf(this);return this.parts.find((t,r)=>r>e&&t instanceof n)}setTo(e){}prev(){let e=[].concat(this.parts).reverse(),t=e.indexOf(this);return e.find((r,i)=>i>t&&r instanceof n)}toString(){return String(this.date)}};fo.exports=or});var To=f((Q0,Do)=>{"use strict";var sd=ae(),lr=class extends sd{constructor(e={}){super(e)}up(){this.date.setHours((this.date.getHours()+12)%24)}down(){this.up()}toString(){let e=this.date.getHours()>12?"pm":"am";return/\A/.test(this.token)?e.toUpperCase():e}};Do.exports=lr});var Eo=f((Z0,po)=>{"use strict";var ud=ae(),od=n=>(n=n%10,n===1?"st":n===2?"nd":n===3?"rd":"th"),ar=class extends ud{constructor(e={}){super(e)}up(){this.date.setDate(this.date.getDate()+1)}down(){this.date.setDate(this.date.getDate()-1)}setTo(e){this.date.setDate(parseInt(e.substr(-2)))}toString(){let e=this.date.getDate(),t=this.date.getDay();return this.token==="DD"?String(e).padStart(2,"0"):this.token==="Do"?e+od(e):this.token==="d"?t+1:this.token==="ddd"?this.locales.weekdaysShort[t]:this.token==="dddd"?this.locales.weekdays[t]:e}};po.exports=ar});var Lo=f((eT,go)=>{"use strict";var ld=ae(),hr=class extends ld{constructor(e={}){super(e)}up(){this.date.setHours(this.date.getHours()+1)}down(){this.date.setHours(this.date.getHours()-1)}setTo(e){this.date.setHours(parseInt(e.substr(-2)))}toString(){let e=this.date.getHours();return/h/.test(this.token)&&(e=e%12||12),this.token.length>1?String(e).padStart(2,"0"):e}};go.exports=hr});var mo=f((nT,Ao)=>{"use strict";var ad=ae(),_r=class extends ad{constructor(e={}){super(e)}up(){this.date.setMilliseconds(this.date.getMilliseconds()+1)}down(){this.date.setMilliseconds(this.date.getMilliseconds()-1)}setTo(e){this.date.setMilliseconds(parseInt(e.substr(-this.token.length)))}toString(){return String(this.date.getMilliseconds()).padStart(4,"0").substr(0,this.token.length)}};Ao.exports=_r});var Co=f((tT,Io)=>{"use strict";var hd=ae(),cr=class extends hd{constructor(e={}){super(e)}up(){this.date.setMinutes(this.date.getMinutes()+1)}down(){this.date.setMinutes(this.date.getMinutes()-1)}setTo(e){this.date.setMinutes(parseInt(e.substr(-2)))}toString(){let e=this.date.getMinutes();return this.token.length>1?String(e).padStart(2,"0"):e}};Io.exports=cr});var Ro=f((rT,bo)=>{"use strict";var _d=ae(),dr=class extends _d{constructor(e={}){super(e)}up(){this.date.setMonth(this.date.getMonth()+1)}down(){this.date.setMonth(this.date.getMonth()-1)}setTo(e){e=parseInt(e.substr(-2))-1,this.date.setMonth(e<0?0:e)}toString(){let e=this.date.getMonth(),t=this.token.length;return t===2?String(e+1).padStart(2,"0"):t===3?this.locales.monthsShort[e]:t===4?this.locales.months[e]:String(e+1)}};bo.exports=dr});var wo=f((iT,yo)=>{"use strict";var cd=ae(),fr=class extends cd{constructor(e={}){super(e)}up(){this.date.setSeconds(this.date.getSeconds()+1)}down(){this.date.setSeconds(this.date.getSeconds()-1)}setTo(e){this.date.setSeconds(parseInt(e.substr(-2)))}toString(){let e=this.date.getSeconds();return this.token.length>1?String(e).padStart(2,"0"):e}};yo.exports=fr});var vo=f((sT,So)=>{"use strict";var dd=ae(),Dr=class extends dd{constructor(e={}){super(e)}up(){this.date.setFullYear(this.date.getFullYear()+1)}down(){this.date.setFullYear(this.date.getFullYear()-1)}setTo(e){this.date.setFullYear(e.substr(-4))}toString(){let e=String(this.date.getFullYear()).padStart(4,"0");return this.token.length===2?e.substr(-2):e}};So.exports=Dr});var $o=f((uT,Fo)=>{"use strict";Fo.exports={DatePart:ae(),Meridiem:To(),Day:Eo(),Hours:Lo(),Milliseconds:mo(),Minutes:Co(),Month:Ro(),Seconds:wo(),Year:vo()}});var Ho=f((oT,Po)=>{"use strict";var Tr=H(),fd=Ee(),{style:xo,clear:No,figures:Dd}=ie(),{erase:Td,cursor:Mo}=W(),{DatePart:Oo,Meridiem:pd,Day:Ed,Hours:gd,Milliseconds:Ld,Minutes:Ad,Month:md,Seconds:Id,Year:Cd}=$o(),bd=/\\(.)|"((?:\\["\\]|[^"])+)"|(D[Do]?|d{3,4}|d)|(M{1,4})|(YY(?:YY)?)|([aA])|([Hh]{1,2})|(m{1,2})|(s{1,2})|(S{1,4})|./g,Bo={1:({token:n})=>n.replace(/\\(.)/g,"$1"),2:n=>new Ed(n),3:n=>new md(n),4:n=>new Cd(n),5:n=>new pd(n),6:n=>new gd(n),7:n=>new Ad(n),8:n=>new Id(n),9:n=>new Ld(n)},Rd={months:"January,February,March,April,May,June,July,August,September,October,November,December".split(","),monthsShort:"Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec".split(","),weekdays:"Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday".split(","),weekdaysShort:"Sun,Mon,Tue,Wed,Thu,Fri,Sat".split(",")},pr=class extends fd{constructor(e={}){super(e),this.msg=e.message,this.cursor=0,this.typed="",this.locales=Object.assign(Rd,e.locales),this._date=e.initial||new Date,this.errorMsg=e.error||"Please Enter A Valid Value",this.validator=e.validate||(()=>!0),this.mask=e.mask||"YYYY-MM-DD HH:mm:ss",this.clear=No("",this.out.columns),this.render()}get value(){return this.date}get date(){return this._date}set date(e){e&&this._date.setTime(e.getTime())}set mask(e){let t;for(this.parts=[];t=bd.exec(e);){let i=t.shift(),s=t.findIndex(u=>u!=null);this.parts.push(s in Bo?Bo[s]({token:t[s]||i,date:this.date,parts:this.parts,locales:this.locales}):t[s]||i)}let r=this.parts.reduce((i,s)=>(typeof s=="string"&&typeof i[i.length-1]=="string"?i[i.length-1]+=s:i.push(s),i),[]);this.parts.splice(0),this.parts.push(...r),this.reset()}moveCursor(e){this.typed="",this.cursor=e,this.fire()}reset(){this.moveCursor(this.parts.findIndex(e=>e instanceof Oo)),this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}async validate(){let e=await this.validator(this.value);typeof e=="string"&&(this.errorMsg=e,e=!1),this.error=!e}async submit(){if(await this.validate(),this.error){this.color="red",this.fire(),this.render();return}this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}up(){this.typed="",this.parts[this.cursor].up(),this.render()}down(){this.typed="",this.parts[this.cursor].down(),this.render()}left(){let e=this.parts[this.cursor].prev();if(e==null)return this.bell();this.moveCursor(this.parts.indexOf(e)),this.render()}right(){let e=this.parts[this.cursor].next();if(e==null)return this.bell();this.moveCursor(this.parts.indexOf(e)),this.render()}next(){let e=this.parts[this.cursor].next();this.moveCursor(e?this.parts.indexOf(e):this.parts.findIndex(t=>t instanceof Oo)),this.render()}_(e){/\d/.test(e)&&(this.typed+=e,this.parts[this.cursor].setTo(this.typed),this.render())}render(){this.closed||(this.firstRender?this.out.write(Mo.hide):this.out.write(No(this.outputText,this.out.columns)),super.render(),this.outputText=[xo.symbol(this.done,this.aborted),Tr.bold(this.msg),xo.delimiter(!1),this.parts.reduce((e,t,r)=>e.concat(r===this.cursor&&!this.done?Tr.cyan().underline(t.toString()):t),[]).join("")].join(" "),this.error&&(this.outputText+=this.errorMsg.split(`
`).reduce((e,t,r)=>e+`
${r?" ":Dd.pointerSmall} ${Tr.red().italic(t)}`,"")),this.out.write(Td.line+Mo.to(0)+this.outputText))}};Po.exports=pr});var Uo=f((lT,qo)=>{var Un=H(),yd=Ee(),{cursor:Gn,erase:wd}=W(),{style:Er,figures:Sd,clear:Wo,lines:vd}=ie(),Fd=/[0-9]/,gr=n=>n!==void 0,ko=(n,e)=>{let t=Math.pow(10,e);return Math.round(n*t)/t},Lr=class extends yd{constructor(e={}){super(e),this.transform=Er.render(e.style),this.msg=e.message,this.initial=gr(e.initial)?e.initial:"",this.float=!!e.float,this.round=e.round||2,this.inc=e.increment||1,this.min=gr(e.min)?e.min:-1/0,this.max=gr(e.max)?e.max:1/0,this.errorMsg=e.error||"Please Enter A Valid Value",this.validator=e.validate||(()=>!0),this.color="cyan",this.value="",this.typed="",this.lastHit=0,this.render()}set value(e){!e&&e!==0?(this.placeholder=!0,this.rendered=Un.gray(this.transform.render(`${this.initial}`)),this._value=""):(this.placeholder=!1,this.rendered=this.transform.render(`${ko(e,this.round)}`),this._value=ko(e,this.round)),this.fire()}get value(){return this._value}parse(e){return this.float?parseFloat(e):parseInt(e)}valid(e){return e==="-"||e==="."&&this.float||Fd.test(e)}reset(){this.typed="",this.value="",this.fire(),this.render()}exit(){this.abort()}abort(){let e=this.value;this.value=e!==""?e:this.initial,this.done=this.aborted=!0,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}async validate(){let e=await this.validator(this.value);typeof e=="string"&&(this.errorMsg=e,e=!1),this.error=!e}async submit(){if(await this.validate(),this.error){this.color="red",this.fire(),this.render();return}let e=this.value;this.value=e!==""?e:this.initial,this.done=!0,this.aborted=!1,this.error=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}up(){if(this.typed="",this.value===""&&(this.value=this.min-this.inc),this.value>=this.max)return this.bell();this.value+=this.inc,this.color="cyan",this.fire(),this.render()}down(){if(this.typed="",this.value===""&&(this.value=this.min+this.inc),this.value<=this.min)return this.bell();this.value-=this.inc,this.color="cyan",this.fire(),this.render()}delete(){let e=this.value.toString();if(e.length===0)return this.bell();this.value=this.parse(e=e.slice(0,-1))||"",this.value!==""&&this.value<this.min&&(this.value=this.min),this.color="cyan",this.fire(),this.render()}next(){this.value=this.initial,this.fire(),this.render()}_(e,t){if(!this.valid(e))return this.bell();let r=Date.now();if(r-this.lastHit>1e3&&(this.typed=""),this.typed+=e,this.lastHit=r,this.color="cyan",e===".")return this.fire();this.value=Math.min(this.parse(this.typed),this.max),this.value>this.max&&(this.value=this.max),this.value<this.min&&(this.value=this.min),this.fire(),this.render()}render(){this.closed||(this.firstRender||(this.outputError&&this.out.write(Gn.down(vd(this.outputError,this.out.columns)-1)+Wo(this.outputError,this.out.columns)),this.out.write(Wo(this.outputText,this.out.columns))),super.render(),this.outputError="",this.outputText=[Er.symbol(this.done,this.aborted),Un.bold(this.msg),Er.delimiter(this.done),!this.done||!this.done&&!this.placeholder?Un[this.color]().underline(this.rendered):this.rendered].join(" "),this.error&&(this.outputError+=this.errorMsg.split(`
`).reduce((e,t,r)=>e+`
${r?" ":Sd.pointerSmall} ${Un.red().italic(t)}`,"")),this.out.write(wd.line+Gn.to(0)+this.outputText+Gn.save+this.outputError+Gn.restore))}};qo.exports=Lr});var mr=f((aT,Vo)=>{"use strict";var he=H(),{cursor:$d}=W(),xd=Ee(),{clear:Go,figures:be,style:jo,wrap:Nd,entriesToDisplay:Md}=ie(),Ar=class extends xd{constructor(e={}){super(e),this.msg=e.message,this.cursor=e.cursor||0,this.scrollIndex=e.cursor||0,this.hint=e.hint||"",this.warn=e.warn||"- This option is disabled -",this.minSelected=e.min,this.showMinError=!1,this.maxChoices=e.max,this.instructions=e.instructions,this.optionsPerPage=e.optionsPerPage||10,this.value=e.choices.map((t,r)=>(typeof t=="string"&&(t={title:t,value:r}),{title:t&&(t.title||t.value||t),description:t&&t.description,value:t&&(t.value===void 0?r:t.value),selected:t&&t.selected,disabled:t&&t.disabled})),this.clear=Go("",this.out.columns),e.overrideRender||this.render()}reset(){this.value.map(e=>!e.selected),this.cursor=0,this.fire(),this.render()}selected(){return this.value.filter(e=>e.selected)}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){let e=this.value.filter(t=>t.selected);this.minSelected&&e.length<this.minSelected?(this.showMinError=!0,this.render()):(this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}first(){this.cursor=0,this.render()}last(){this.cursor=this.value.length-1,this.render()}next(){this.cursor=(this.cursor+1)%this.value.length,this.render()}up(){this.cursor===0?this.cursor=this.value.length-1:this.cursor--,this.render()}down(){this.cursor===this.value.length-1?this.cursor=0:this.cursor++,this.render()}left(){this.value[this.cursor].selected=!1,this.render()}right(){if(this.value.filter(e=>e.selected).length>=this.maxChoices)return this.bell();this.value[this.cursor].selected=!0,this.render()}handleSpaceToggle(){let e=this.value[this.cursor];if(e.selected)e.selected=!1,this.render();else{if(e.disabled||this.value.filter(t=>t.selected).length>=this.maxChoices)return this.bell();e.selected=!0,this.render()}}toggleAll(){if(this.maxChoices!==void 0||this.value[this.cursor].disabled)return this.bell();let e=!this.value[this.cursor].selected;this.value.filter(t=>!t.disabled).forEach(t=>t.selected=e),this.render()}_(e,t){if(e===" ")this.handleSpaceToggle();else if(e==="a")this.toggleAll();else return this.bell()}renderInstructions(){return this.instructions===void 0||this.instructions?typeof this.instructions=="string"?this.instructions:`
Instructions:
    ${be.arrowUp}/${be.arrowDown}: Highlight option
    ${be.arrowLeft}/${be.arrowRight}/[space]: Toggle selection
`+(this.maxChoices===void 0?`    a: Toggle all
`:"")+"    enter/return: Complete answer":""}renderOption(e,t,r,i){let s=(t.selected?he.green(be.radioOn):be.radioOff)+" "+i+" ",u,o;return t.disabled?u=e===r?he.gray().underline(t.title):he.strikethrough().gray(t.title):(u=e===r?he.cyan().underline(t.title):t.title,e===r&&t.description&&(o=` - ${t.description}`,(s.length+u.length+o.length>=this.out.columns||t.description.split(/\r?\n/).length>1)&&(o=`
`+Nd(t.description,{margin:s.length,width:this.out.columns})))),s+u+he.gray(o||"")}paginateOptions(e){if(e.length===0)return he.red("No matches for this query.");let{startIndex:t,endIndex:r}=Md(this.cursor,e.length,this.optionsPerPage),i,s=[];for(let u=t;u<r;u++)u===t&&t>0?i=be.arrowUp:u===r-1&&r<e.length?i=be.arrowDown:i=" ",s.push(this.renderOption(this.cursor,e[u],u,i));return`
`+s.join(`
`)}renderOptions(e){return this.done?"":this.paginateOptions(e)}renderDoneOrInstructions(){if(this.done)return this.value.filter(t=>t.selected).map(t=>t.title).join(", ");let e=[he.gray(this.hint),this.renderInstructions()];return this.value[this.cursor].disabled&&e.push(he.yellow(this.warn)),e.join(" ")}render(){if(this.closed)return;this.firstRender&&this.out.write($d.hide),super.render();let e=[jo.symbol(this.done,this.aborted),he.bold(this.msg),jo.delimiter(!1),this.renderDoneOrInstructions()].join(" ");this.showMinError&&(e+=he.red(`You must select a minimum of ${this.minSelected} choices.`),this.showMinError=!1),e+=this.renderOptions(this.value),this.out.write(this.clear+e),this.clear=Go(e,this.out.columns)}};Vo.exports=Ar});var Jo=f((hT,Xo)=>{"use strict";var Tn=H(),Od=Ee(),{erase:Bd,cursor:Yo}=W(),{style:Ir,clear:Ko,figures:Cr,wrap:Pd,entriesToDisplay:Hd}=ie(),zo=(n,e)=>n[e]&&(n[e].value||n[e].title||n[e]),Wd=(n,e)=>n[e]&&(n[e].title||n[e].value||n[e]),kd=(n,e)=>{let t=n.findIndex(r=>r.value===e||r.title===e);return t>-1?t:void 0},br=class extends Od{constructor(e={}){super(e),this.msg=e.message,this.suggest=e.suggest,this.choices=e.choices,this.initial=typeof e.initial=="number"?e.initial:kd(e.choices,e.initial),this.select=this.initial||e.cursor||0,this.i18n={noMatches:e.noMatches||"no matches found"},this.fallback=e.fallback||this.initial,this.clearFirst=e.clearFirst||!1,this.suggestions=[],this.input="",this.limit=e.limit||10,this.cursor=0,this.transform=Ir.render(e.style),this.scale=this.transform.scale,this.render=this.render.bind(this),this.complete=this.complete.bind(this),this.clear=Ko("",this.out.columns),this.complete(this.render),this.render()}set fallback(e){this._fb=Number.isSafeInteger(parseInt(e))?parseInt(e):e}get fallback(){let e;return typeof this._fb=="number"?e=this.choices[this._fb]:typeof this._fb=="string"&&(e={title:this._fb}),e||this._fb||{title:this.i18n.noMatches}}moveSelect(e){this.select=e,this.suggestions.length>0?this.value=zo(this.suggestions,e):this.value=this.fallback.value,this.fire()}async complete(e){let t=this.completing=this.suggest(this.input,this.choices),r=await t;if(this.completing!==t)return;this.suggestions=r.map((s,u,o)=>({title:Wd(o,u),value:zo(o,u),description:s.description})),this.completing=!1;let i=Math.max(r.length-1,0);this.moveSelect(Math.min(i,this.select)),e&&e()}reset(){this.input="",this.complete(()=>{this.moveSelect(this.initial!==void 0?this.initial:0),this.render()}),this.render()}exit(){this.clearFirst&&this.input.length>0?this.reset():(this.done=this.exited=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close())}abort(){this.done=this.aborted=!0,this.exited=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.done=!0,this.aborted=this.exited=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}_(e,t){let r=this.input.slice(0,this.cursor),i=this.input.slice(this.cursor);this.input=`${r}${e}${i}`,this.cursor=r.length+1,this.complete(this.render),this.render()}delete(){if(this.cursor===0)return this.bell();let e=this.input.slice(0,this.cursor-1),t=this.input.slice(this.cursor);this.input=`${e}${t}`,this.complete(this.render),this.cursor=this.cursor-1,this.render()}deleteForward(){if(this.cursor*this.scale>=this.rendered.length)return this.bell();let e=this.input.slice(0,this.cursor),t=this.input.slice(this.cursor+1);this.input=`${e}${t}`,this.complete(this.render),this.render()}first(){this.moveSelect(0),this.render()}last(){this.moveSelect(this.suggestions.length-1),this.render()}up(){this.select===0?this.moveSelect(this.suggestions.length-1):this.moveSelect(this.select-1),this.render()}down(){this.select===this.suggestions.length-1?this.moveSelect(0):this.moveSelect(this.select+1),this.render()}next(){this.select===this.suggestions.length-1?this.moveSelect(0):this.moveSelect(this.select+1),this.render()}nextPage(){this.moveSelect(Math.min(this.select+this.limit,this.suggestions.length-1)),this.render()}prevPage(){this.moveSelect(Math.max(this.select-this.limit,0)),this.render()}left(){if(this.cursor<=0)return this.bell();this.cursor=this.cursor-1,this.render()}right(){if(this.cursor*this.scale>=this.rendered.length)return this.bell();this.cursor=this.cursor+1,this.render()}renderOption(e,t,r,i){let s,u=r?Cr.arrowUp:i?Cr.arrowDown:" ",o=t?Tn.cyan().underline(e.title):e.title;return u=(t?Tn.cyan(Cr.pointer)+" ":"  ")+u,e.description&&(s=` - ${e.description}`,(u.length+o.length+s.length>=this.out.columns||e.description.split(/\r?\n/).length>1)&&(s=`
`+Pd(e.description,{margin:3,width:this.out.columns}))),u+" "+o+Tn.gray(s||"")}render(){if(this.closed)return;this.firstRender?this.out.write(Yo.hide):this.out.write(Ko(this.outputText,this.out.columns)),super.render();let{startIndex:e,endIndex:t}=Hd(this.select,this.choices.length,this.limit);if(this.outputText=[Ir.symbol(this.done,this.aborted,this.exited),Tn.bold(this.msg),Ir.delimiter(this.completing),this.done&&this.suggestions[this.select]?this.suggestions[this.select].title:this.rendered=this.transform.render(this.input)].join(" "),!this.done){let r=this.suggestions.slice(e,t).map((i,s)=>this.renderOption(i,this.select===s+e,s===0&&e>0,s+e===t-1&&t<this.choices.length)).join(`
`);this.outputText+=`
`+(r||Tn.gray(this.fallback.title))}this.out.write(Bd.line+Yo.to(0)+this.outputText)}};Xo.exports=br});var nl=f((_T,el)=>{"use strict";var Le=H(),{cursor:qd}=W(),Ud=mr(),{clear:Qo,style:Zo,figures:Ke}=ie(),Rr=class extends Ud{constructor(e={}){e.overrideRender=!0,super(e),this.inputValue="",this.clear=Qo("",this.out.columns),this.filteredOptions=this.value,this.render()}last(){this.cursor=this.filteredOptions.length-1,this.render()}next(){this.cursor=(this.cursor+1)%this.filteredOptions.length,this.render()}up(){this.cursor===0?this.cursor=this.filteredOptions.length-1:this.cursor--,this.render()}down(){this.cursor===this.filteredOptions.length-1?this.cursor=0:this.cursor++,this.render()}left(){this.filteredOptions[this.cursor].selected=!1,this.render()}right(){if(this.value.filter(e=>e.selected).length>=this.maxChoices)return this.bell();this.filteredOptions[this.cursor].selected=!0,this.render()}delete(){this.inputValue.length&&(this.inputValue=this.inputValue.substr(0,this.inputValue.length-1),this.updateFilteredOptions())}updateFilteredOptions(){let e=this.filteredOptions[this.cursor];this.filteredOptions=this.value.filter(r=>this.inputValue?!!(typeof r.title=="string"&&r.title.toLowerCase().includes(this.inputValue.toLowerCase())||typeof r.value=="string"&&r.value.toLowerCase().includes(this.inputValue.toLowerCase())):!0);let t=this.filteredOptions.findIndex(r=>r===e);this.cursor=t<0?0:t,this.render()}handleSpaceToggle(){let e=this.filteredOptions[this.cursor];if(e.selected)e.selected=!1,this.render();else{if(e.disabled||this.value.filter(t=>t.selected).length>=this.maxChoices)return this.bell();e.selected=!0,this.render()}}handleInputChange(e){this.inputValue=this.inputValue+e,this.updateFilteredOptions()}_(e,t){e===" "?this.handleSpaceToggle():this.handleInputChange(e)}renderInstructions(){return this.instructions===void 0||this.instructions?typeof this.instructions=="string"?this.instructions:`
Instructions:
    ${Ke.arrowUp}/${Ke.arrowDown}: Highlight option
    ${Ke.arrowLeft}/${Ke.arrowRight}/[space]: Toggle selection
    [a,b,c]/delete: Filter choices
    enter/return: Complete answer
`:""}renderCurrentInput(){return`
Filtered results for: ${this.inputValue?this.inputValue:Le.gray("Enter something to filter")}
`}renderOption(e,t,r){let i;return t.disabled?i=e===r?Le.gray().underline(t.title):Le.strikethrough().gray(t.title):i=e===r?Le.cyan().underline(t.title):t.title,(t.selected?Le.green(Ke.radioOn):Ke.radioOff)+"  "+i}renderDoneOrInstructions(){if(this.done)return this.value.filter(t=>t.selected).map(t=>t.title).join(", ");let e=[Le.gray(this.hint),this.renderInstructions(),this.renderCurrentInput()];return this.filteredOptions.length&&this.filteredOptions[this.cursor].disabled&&e.push(Le.yellow(this.warn)),e.join(" ")}render(){if(this.closed)return;this.firstRender&&this.out.write(qd.hide),super.render();let e=[Zo.symbol(this.done,this.aborted),Le.bold(this.msg),Zo.delimiter(!1),this.renderDoneOrInstructions()].join(" ");this.showMinError&&(e+=Le.red(`You must select a minimum of ${this.minSelected} choices.`),this.showMinError=!1),e+=this.renderOptions(this.filteredOptions),this.out.write(this.clear+e),this.clear=Qo(e,this.out.columns)}};el.exports=Rr});var ul=f((cT,sl)=>{var tl=H(),Gd=Ee(),{style:rl,clear:jd}=ie(),{erase:Vd,cursor:il}=W(),yr=class extends Gd{constructor(e={}){super(e),this.msg=e.message,this.value=e.initial,this.initialValue=!!e.initial,this.yesMsg=e.yes||"yes",this.yesOption=e.yesOption||"(Y/n)",this.noMsg=e.no||"no",this.noOption=e.noOption||"(y/N)",this.render()}reset(){this.value=this.initialValue,this.fire(),this.render()}exit(){this.abort()}abort(){this.done=this.aborted=!0,this.fire(),this.render(),this.out.write(`
`),this.close()}submit(){this.value=this.value||!1,this.done=!0,this.aborted=!1,this.fire(),this.render(),this.out.write(`
`),this.close()}_(e,t){return e.toLowerCase()==="y"?(this.value=!0,this.submit()):e.toLowerCase()==="n"?(this.value=!1,this.submit()):this.bell()}render(){this.closed||(this.firstRender?this.out.write(il.hide):this.out.write(jd(this.outputText,this.out.columns)),super.render(),this.outputText=[rl.symbol(this.done,this.aborted),tl.bold(this.msg),rl.delimiter(this.done),this.done?this.value?this.yesMsg:this.noMsg:tl.gray(this.initialValue?this.yesOption:this.noOption)].join(" "),this.out.write(Vd.line+il.to(0)+this.outputText))}};sl.exports=yr});var ll=f((dT,ol)=>{"use strict";ol.exports={TextPrompt:io(),SelectPrompt:lo(),TogglePrompt:co(),DatePrompt:Ho(),NumberPrompt:Uo(),MultiselectPrompt:mr(),AutocompletePrompt:Jo(),AutocompleteMultiselectPrompt:nl(),ConfirmPrompt:ul()}});var hl=f(al=>{"use strict";var z=al,Yd=ll(),jn=n=>n;function _e(n,e,t={}){return new Promise((r,i)=>{let s=new Yd[n](e),u=t.onAbort||jn,o=t.onSubmit||jn,a=t.onExit||jn;s.on("state",e.onState||jn),s.on("submit",l=>r(o(l))),s.on("exit",l=>r(a(l))),s.on("abort",l=>i(u(l)))})}z.text=n=>_e("TextPrompt",n);z.password=n=>(n.style="password",z.text(n));z.invisible=n=>(n.style="invisible",z.text(n));z.number=n=>_e("NumberPrompt",n);z.date=n=>_e("DatePrompt",n);z.confirm=n=>_e("ConfirmPrompt",n);z.list=n=>{let e=n.separator||",";return _e("TextPrompt",n,{onSubmit:t=>t.split(e).map(r=>r.trim())})};z.toggle=n=>_e("TogglePrompt",n);z.select=n=>_e("SelectPrompt",n);z.multiselect=n=>{n.choices=[].concat(n.choices||[]);let e=t=>t.filter(r=>r.selected).map(r=>r.value);return _e("MultiselectPrompt",n,{onAbort:e,onSubmit:e})};z.autocompleteMultiselect=n=>{n.choices=[].concat(n.choices||[]);let e=t=>t.filter(r=>r.selected).map(r=>r.value);return _e("AutocompleteMultiselectPrompt",n,{onAbort:e,onSubmit:e})};var Kd=(n,e)=>Promise.resolve(e.filter(t=>t.title.slice(0,n.length).toLowerCase()===n.toLowerCase()));z.autocomplete=n=>(n.suggest=n.suggest||Kd,n.choices=[].concat(n.choices||[]),_e("AutocompletePrompt",n))});var dl=f((DT,cl)=>{"use strict";var wr=hl(),zd=["suggest","format","onState","validate","onRender","type"],_l=()=>{};async function Re(n=[],{onSubmit:e=_l,onCancel:t=_l}={}){let r={},i=Re._override||{};n=[].concat(n);let s,u,o,a,l,m,I=async(w,L,E=!1)=>{if(!(!E&&w.validate&&w.validate(L)!==!0))return w.format?await w.format(L,r):L};for(u of n)if({name:a,type:l}=u,typeof l=="function"&&(l=await l(s,{...r},u),u.type=l),!!l){for(let w in u){if(zd.includes(w))continue;let L=u[w];u[w]=typeof L=="function"?await L(s,{...r},m):L}if(m=u,typeof u.message!="string")throw new Error("prompt message is required");if({name:a,type:l}=u,wr[l]===void 0)throw new Error(`prompt type (${l}) is not defined`);if(i[u.name]!==void 0&&(s=await I(u,i[u.name]),s!==void 0)){r[a]=s;continue}try{s=Re._injected?Xd(Re._injected,u.initial):await wr[l](u),r[a]=s=await I(u,s,!0),o=await e(u,s,r)}catch{o=!await t(u,r)}if(o)return r}return r}function Xd(n,e){let t=n.shift();if(t instanceof Error)throw t;return t===void 0?e:t}function Jd(n){Re._injected=(Re._injected||[]).concat(n)}function Qd(n){Re._override=Object.assign({},n)}cl.exports=Object.assign(Re,{prompt:Re,prompts:wr,inject:Jd,override:Qd})});var Dl=f((TT,fl)=>{function Zd(n){n=(Array.isArray(n)?n:n.split(".")).map(Number);let e=0,t=process.versions.node.split(".").map(Number);for(;e<n.length;e++){if(t[e]>n[e])return!1;if(n[e]>t[e])return!0}return!1}fl.exports=Zd("8.6.0")?Pu():dl()});var Tl=f((pT,ef)=>{ef.exports={name:"GRACJAN",tagline:"Software Developer \xB7 Working at Leaning Technologies",about:[["Role","Software Developer"],["Status","Web Developer @ Leaning Technologies"],["Location","Leeds, United Kingdom"],["Email","personal@baryla.co.uk"],["GitHub","github.com/ceriumin"]],stack:[["Languages","TypeScript, C++, C, JavaScript, Java, SQL"],["Databases","SQLite, MySQL, Redis"],["Frameworks","Node, Hono, React, Express, Svelte, SvelteKit, Astro"],["Tools","Vite, Docker, Git, Cloudflare"]]}});var pl=f((ET,nf)=>{nf.exports={paragraphs:["Hi. I am a Software Developer from an uninteresting place in Poland. I've lived in the UK all my life and graduated with a Bachelor's in Computer Science, currently working as a Web Developer at Leaning Technologies who make some cool stuff with WebAssembly. I made the product sites and web applications for BrowserPod. In-fact this demo is running using BrowserPod! Pretty awesome right?","I like making cool unique stuff, most of my projects are made to scratch my own itch, maybe one day I can convince people to use them. A lot of them are hardware related. I tend to gravitate towards more electronics side of things and bare metal, just interests me more. Would be a bit boring if all I liked was just computer stuff so I tend to also find solace in listening to vynil records and playing guitar. In-fact one of my projects is related to helping me stop procrastinating when playing Guitar or letting it collect dust.","You can check out some of my projects on the projects page, and if you want to chat you can shoot me an email at personal@baryla.co.uk ;)"]}});var El=f((gT,tf)=>{tf.exports=[{name:"\u2605 Project Treble",summary:"Smart Bluetooth device for musical instruments",tech:"React Native, TypeScript, Redux, Arduino, C++",details:"Treble is an ongoing project designed as a smart device aimed to be placed on the instrument nicely and passively collect information such as playtime, climate, and other musical metrics. This will connect to a mobile phone via an application to display this data using Bluetooth BLE. I have created a prototype and aim to researcn and expand the capabilities and functionalities, with the aim of one day selling it to other customers. For now it contains an ESP32 wired up to a Clock Module, Humidity + Temperature module and currently a piezoelectric sensor wired up to a non-inverting op-amp. The ESP32 simply runs a Fast-Fourier Transform on the sensor data to extract the musical metrics and use that data to show tuning information and log when the user beings playing etc. It has been a major passion project of mine, as well as a way to scratch my own itch, as I tend to procrastinate playing on the Guitar and sometimes forget to or am unmotivated, and need a way to hold myself accountable. I really like fitness trackers and other IOT devices similar to the likes of this, and thought about creating such a device, and one day looking at customer feedback and gauging demand to sell it one day. Sometimes it seems too much of a drag, and I need someone to hold me accountable for this too ironically."},{name:"\u2605 NFC Student ID",summary:"NFC Student ID application + Reader",tech:"React Native, Kotlin, React, JavaScript, Node.JS, Express.JS, MySQL, Redis, Jest",details:"This project was a project as part of my undergraduate dissertation on understanding benefits and drawbacks of replacing plastic RFID cards at my university with on-device NFC credentials. To support the research paper I have also created a demo of the device using React Native as a mock-up of a wallet application on Android (NFC APIs not available for developers on iOS), and took advantage of Native Bridging with Kotlin. This was also supported by a reader created with a PN532 NFC chip, as well as an ESP32 microcontroller and some other additions like LEDs for feedback, as well as an RTC module. When a phone is tapped against the reader, the reader would verify the transaction to make sure it matches the required payload, and send it over HTTP to a RESTful API server running on my machine, which would do all the required validation and then compare it against a mock database with mock data to determine the students' attendance status. I really liked the project and have decided to add onto it, with a work-in-progress dashboard using React and exploring other tools like caching using Redis. "},{name:"  BrowserCode",summary:"Web Application for running frameworks and tooling in the browser",tech:"Svelte, Astro, Vite, Node.js, BrowserPod",details:`Part of my work portfolio of projects. This one is incredibly awesome and initially created a foundation for it and proved the possibilities the team imagined. The concept of BrowserCode involves using runtimes, as of writing the portfolio, node.js, to boot different types of JavaScript frameworks, Agent CLIs interacting with the filesystem such as Claude Code, and other tooling such as the likes of git. The interesting part of this is the 'portals' functionality as part of BrowserPod. This involves a link which renders the port and updates as part of Hot Module Reloading. This creates an excellent tool for sandboxing frameworks in the browser, AI Agents and many other uses, all without leaving the browser.

You can test it for yourself here: https://browsercode.io`},{name:"  Whiskey Journal",summary:"Laravel App to track you whiskey collection",tech:"Laravel, Breeze, Vue.JS, PHP, MySQL",details:`Experimental Web Application for a Whiskey Tasting journal designed for enthusiasts who would like to record and store a digital collection of their drams they have collected and tried, as well as reflect on each ones flavours and experiences. The web app allows users to log key information such as the name, distillery, country of origin, age, notes, tasting date as well as a rating system. The purpose of the project was an experimental application to get familiar with the PHP ecosystem and Laravel. I tend to enjoy sipping on whiskey but it becomes difficult to keep track of the ones I have bought and tasted overtime and this app was designed to solve that problem. It includes authentication, MVC design patterns, RESTful routing and laravel concepts such as Eloquent ORM and Factories.

I will try to get it hosted on a platform so it can be utilised at some point.`},{name:"  My Portfolio",summary:"Terminal-based portfolio using BrowserPod",tech:"Node.js, JavaScript, BrowserPod",details:"This is the interactive terminal-based portfolio you are interacting through now. The thing which separates this one from others is this is an actual working terminal. It is pretty cool tech, created by the awesome folks at Leaning Technologies. The way works is it through BrowserPod which boots a Linux VM in the browser via WebAssembly, then this CLI is written into its filesystem and run with node. You can check it out in-detail at browserpod.io. You can view the contents of the CLI application by running the 'cat' command followed by the path to the file you want to view. It is a very simple node.js application, and you can even modify it and launch the modified version through bash!"}]});var Sr=f((LT,gl)=>{var rf=Tl(),sf=pl(),uf=El(),of=rf,lf=sf.paragraphs.join(`

`),af=uf;gl.exports={PROFILE:of,ABOUT:lf,PROJECTS:af}});var Al=f((AT,Ll)=>{"use strict";Ll.exports=({onlyFirst:n=!1}={})=>{let e=["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)","(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))"].join("|");return new RegExp(e,n?void 0:"g")}});var vr=f((mT,ml)=>{"use strict";var hf=Al();ml.exports=n=>typeof n=="string"?n.replace(hf(),""):n});var Cl=f((IT,Fr)=>{"use strict";var Il=n=>Number.isNaN(n)?!1:n>=4352&&(n<=4447||n===9001||n===9002||11904<=n&&n<=12871&&n!==12351||12880<=n&&n<=19903||19968<=n&&n<=42182||43360<=n&&n<=43388||44032<=n&&n<=55203||63744<=n&&n<=64255||65040<=n&&n<=65049||65072<=n&&n<=65131||65281<=n&&n<=65376||65504<=n&&n<=65510||110592<=n&&n<=110593||127488<=n&&n<=127569||131072<=n&&n<=262141);Fr.exports=Il;Fr.exports.default=Il});var Rl=f((CT,bl)=>{"use strict";bl.exports=function(){return/\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73)\uDB40\uDC7F|\uD83D\uDC68(?:\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68\uD83C\uDFFB|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFE])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D[\uDC66\uDC67])|[\u2695\u2696\u2708]\uFE0F|\uD83D[\uDC66\uDC67]|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|(?:\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708])\uFE0F|\uD83C\uDFFB\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C[\uDFFB-\uDFFF])|(?:\uD83E\uDDD1\uD83C\uDFFB\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)\uD83C\uDFFB|\uD83E\uDDD1(?:\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1)|(?:\uD83E\uDDD1\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69]))(?:\uD83C[\uDFFB-\uDFFE])|(?:\uD83E\uDDD1\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB\uDFFC])|\uD83D\uDC69(?:\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFB\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFC-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD]))|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|(?:\uD83E\uDDD1\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB-\uDFFD])|\uD83D\uDC69\u200D\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|(?:(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)\uFE0F|\uD83D\uDC6F|\uD83E[\uDD3C\uDDDE\uDDDF])\u200D[\u2640\u2642]|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|\u200D[\u2640\u2642])|\uD83C\uDFF4\u200D\u2620)\uFE0F|\uD83D\uDC69\u200D\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|\uD83D\uDC15\u200D\uD83E\uDDBA|\uD83D\uDC69\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC67|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDF6\uD83C\uDDE6|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDB5\uDDB6\uDDBB\uDDD2-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDED5\uDEEB\uDEEC\uDEF4-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])\uFE0F|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDC8F\uDC91\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1F\uDD26\uDD30-\uDD39\uDD3C-\uDD3E\uDDB5\uDDB6\uDDB8\uDDB9\uDDBB\uDDCD-\uDDCF\uDDD1-\uDDDD])/g}});var ze=f((bT,$r)=>{"use strict";var _f=vr(),cf=Cl(),df=Rl(),yl=n=>{if(typeof n!="string"||n.length===0||(n=_f(n),n.length===0))return 0;n=n.replace(df(),"  ");let e=0;for(let t=0;t<n.length;t++){let r=n.codePointAt(t);r<=31||r>=127&&r<=159||r>=768&&r<=879||(r>65535&&t++,e+=cf(r)?2:1)}return e};$r.exports=yl;$r.exports.default=yl});var Sl=f((RT,xr)=>{"use strict";var ff=ze(),wl=n=>{let e=0;for(let t of n.split(`
`))e=Math.max(e,ff(t));return e};xr.exports=wl;xr.exports.default=wl});var vl=f((yT,Df)=>{Df.exports={single:{topLeft:"\u250C",topRight:"\u2510",bottomRight:"\u2518",bottomLeft:"\u2514",vertical:"\u2502",horizontal:"\u2500"},double:{topLeft:"\u2554",topRight:"\u2557",bottomRight:"\u255D",bottomLeft:"\u255A",vertical:"\u2551",horizontal:"\u2550"},round:{topLeft:"\u256D",topRight:"\u256E",bottomRight:"\u256F",bottomLeft:"\u2570",vertical:"\u2502",horizontal:"\u2500"},bold:{topLeft:"\u250F",topRight:"\u2513",bottomRight:"\u251B",bottomLeft:"\u2517",vertical:"\u2503",horizontal:"\u2501"},singleDouble:{topLeft:"\u2553",topRight:"\u2556",bottomRight:"\u255C",bottomLeft:"\u2559",vertical:"\u2551",horizontal:"\u2500"},doubleSingle:{topLeft:"\u2552",topRight:"\u2555",bottomRight:"\u255B",bottomLeft:"\u2558",vertical:"\u2502",horizontal:"\u2550"},classic:{topLeft:"+",topRight:"+",bottomRight:"+",bottomLeft:"+",vertical:"|",horizontal:"-"}}});var $l=f((wT,Nr)=>{"use strict";var Fl=vl();Nr.exports=Fl;Nr.exports.default=Fl});var Hl=f((ST,Mr)=>{"use strict";var Tf=/[\p{Lu}]/u,pf=/[\p{Ll}]/u,xl=/^[\p{Lu}](?![\p{Lu}])/gu,Ol=/([\p{Alpha}\p{N}_]|$)/u,Bl=/[_.\- ]+/,Ef=new RegExp("^"+Bl.source),Nl=new RegExp(Bl.source+Ol.source,"gu"),Ml=new RegExp("\\d+"+Ol.source,"gu"),gf=(n,e,t)=>{let r=!1,i=!1,s=!1;for(let u=0;u<n.length;u++){let o=n[u];r&&Tf.test(o)?(n=n.slice(0,u)+"-"+n.slice(u),r=!1,s=i,i=!0,u++):i&&s&&pf.test(o)?(n=n.slice(0,u-1)+"-"+n.slice(u-1),s=i,i=!1,r=!0):(r=e(o)===o&&t(o)!==o,s=i,i=t(o)===o&&e(o)!==o)}return n},Lf=(n,e)=>(xl.lastIndex=0,n.replace(xl,t=>e(t))),Af=(n,e)=>(Nl.lastIndex=0,Ml.lastIndex=0,n.replace(Nl,(t,r)=>e(r)).replace(Ml,t=>e(t))),Pl=(n,e)=>{if(!(typeof n=="string"||Array.isArray(n)))throw new TypeError("Expected the input to be `string | string[]`");if(e={pascalCase:!1,preserveConsecutiveUppercase:!1,...e},Array.isArray(n)?n=n.map(s=>s.trim()).filter(s=>s.length).join("-"):n=n.trim(),n.length===0)return"";let t=e.locale===!1?s=>s.toLowerCase():s=>s.toLocaleLowerCase(e.locale),r=e.locale===!1?s=>s.toUpperCase():s=>s.toLocaleUpperCase(e.locale);return n.length===1?e.pascalCase?r(n):t(n):(n!==t(n)&&(n=gf(n,t,r)),n=n.replace(Ef,""),e.preserveConsecutiveUppercase?n=Lf(n,t):n=t(n),e.pascalCase&&(n=r(n.charAt(0))+n.slice(1)),Af(n,r))};Mr.exports=Pl;Mr.exports.default=Pl});var kl=f((vT,Wl)=>{"use strict";var mf=ze();function Ne(n,e){if(!n)return n;e=e||{};let t=e.align||"center";if(t==="left")return n;let r=e.split||`
`,i=e.pad||" ",s=t!=="right"?If:Cf,u=!1;Array.isArray(n)||(u=!0,n=String(n).split(r));let o,a=0;return n=n.map(function(l){return l=String(l),o=mf(l),a=Math.max(o,a),{str:l,width:o}}).map(function(l){return new Array(s(a,l.width)+1).join(i)+l.str}),u?n.join(r):n}Ne.left=function(e){return Ne(e,{align:"left"})};Ne.center=function(e){return Ne(e,{align:"center"})};Ne.right=function(e){return Ne(e,{align:"right"})};Wl.exports=Ne;function If(n,e){return Math.floor((n-e)/2)}function Cf(n,e){return n-e}});var Yl=f((FT,Vl)=>{"use strict";var pn=ze(),bf=vr(),Rf=ot(),Vn=new Set(["\x1B","\x9B"]),yf=39,Br="\x07",Gl="[",wf="]",jl="m",Pr=`${wf}8;;`,ql=n=>`${Vn.values().next().value}${Gl}${n}${jl}`,Ul=n=>`${Vn.values().next().value}${Pr}${n}${Br}`,Sf=n=>n.split(" ").map(e=>pn(e)),Or=(n,e,t)=>{let r=[...e],i=!1,s=!1,u=pn(bf(n[n.length-1]));for(let[o,a]of r.entries()){let l=pn(a);if(u+l<=t?n[n.length-1]+=a:(n.push(a),u=0),Vn.has(a)&&(i=!0,s=r.slice(o+1).join("").startsWith(Pr)),i){s?a===Br&&(i=!1,s=!1):a===jl&&(i=!1);continue}u+=l,u===t&&o<r.length-1&&(n.push(""),u=0)}!u&&n[n.length-1].length>0&&n.length>1&&(n[n.length-2]+=n.pop())},vf=n=>{let e=n.split(" "),t=e.length;for(;t>0&&!(pn(e[t-1])>0);)t--;return t===e.length?n:e.slice(0,t).join(" ")+e.slice(t).join("")},Ff=(n,e,t={})=>{if(t.trim!==!1&&n.trim()==="")return"";let r="",i,s,u=Sf(n),o=[""];for(let[l,m]of n.split(" ").entries()){t.trim!==!1&&(o[o.length-1]=o[o.length-1].trimStart());let I=pn(o[o.length-1]);if(l!==0&&(I>=e&&(t.wordWrap===!1||t.trim===!1)&&(o.push(""),I=0),(I>0||t.trim===!1)&&(o[o.length-1]+=" ",I++)),t.hard&&u[l]>e){let w=e-I,L=1+Math.floor((u[l]-w-1)/e);Math.floor((u[l]-1)/e)<L&&o.push(""),Or(o,m,e);continue}if(I+u[l]>e&&I>0&&u[l]>0){if(t.wordWrap===!1&&I<e){Or(o,m,e);continue}o.push("")}if(I+u[l]>e&&t.wordWrap===!1){Or(o,m,e);continue}o[o.length-1]+=m}t.trim!==!1&&(o=o.map(vf));let a=[...o.join(`
`)];for(let[l,m]of a.entries()){if(r+=m,Vn.has(m)){let{groups:w}=new RegExp(`(?:\\${Gl}(?<code>\\d+)m|\\${Pr}(?<uri>.*)${Br})`).exec(a.slice(l).join(""))||{groups:{}};if(w.code!==void 0){let L=Number.parseFloat(w.code);i=L===yf?void 0:L}else w.uri!==void 0&&(s=w.uri.length===0?void 0:w.uri)}let I=Rf.codes.get(Number(i));a[l+1]===`
`?(s&&(r+=Ul("")),i&&I&&(r+=ql(I))):m===`
`&&(i&&I&&(r+=ql(i)),s&&(r+=Ul(s)))}return r};Vl.exports=(n,e,t)=>String(n).normalize().replace(/\r\n/g,`
`).split(`
`).map(r=>Ff(r,e,t)).join(`
`)});var ea=f(($T,Wr)=>{"use strict";var ye=ze(),Je=ke(),Jl=Sl(),Ql=$l(),$f=Hl(),Kl=kl(),Zl=Yl(),Xe=`
`,X=" ",xf=()=>{let{env:n,stdout:e,stderr:t}=process;return e&&e.columns?e.columns:t&&t.columns?t.columns:n.COLUMNS?Number.parseInt(n.COLUMNS,10):80},zl=n=>typeof n=="number"?{top:n,right:n*3,bottom:n,left:n*3}:{top:0,right:0,bottom:0,left:0,...n},Nf=n=>{let e=["topLeft","topRight","bottomRight","bottomLeft","vertical","horizontal"],t;if(typeof n=="string"){if(t=Ql[n],!t)throw new TypeError(`Invalid border style: ${n}`)}else{for(let r of e)if(!n[r]||typeof n[r]!="string")throw new TypeError(`Invalid border style: ${r}`);t=n}return t},Mf=(n,e,t)=>{let r="",i=ye(n);switch(t){case"left":r=n+e.slice(i);break;case"right":r=e.slice(i)+n;break;default:e=e.slice(i),e.length%2===1?(e=e.slice(Math.floor(e.length/2)),r=e.slice(1)+n+e):(e=e.slice(e.length/2),r=e+n+e);break}return r},Of=(n,e,t,r)=>{n=Kl(n,{align:r});let i=n.split(Xe),s=Jl(n),u=t-e.left-e.right;if(s>u){let l=[];for(let m of i){let I=Zl(m,u,{hard:!0}),L=Kl(I,{align:r}).split(`
`),E=Math.max(...L.map(R=>ye(R)));for(let R of L){let y;switch(r){case"center":y=X.repeat((u-E)/2)+R;break;case"right":y=X.repeat(u-E)+R;break;default:y=R;break}l.push(y)}}i=l}r==="center"&&s<u?i=i.map(l=>X.repeat((u-s)/2)+l):r==="right"&&s<u&&(i=i.map(l=>X.repeat(u-s)+l));let o=X.repeat(e.left),a=X.repeat(e.right);return i=i.map(l=>o+l+a),i=i.map(l=>{if(t-ye(l)>0)switch(r){case"center":return l+X.repeat(t-ye(l));case"right":return l+X.repeat(t-ye(l));default:return l+X.repeat(t-ye(l))}return l}),e.top>0&&(i=new Array(e.top).fill(X.repeat(t)).concat(i)),e.bottom>0&&(i=i.concat(new Array(e.bottom).fill(X.repeat(t)))),i.join(Xe)},Hr=n=>n.match(/^#(?:[0-f]{3}){1,2}$/i),Xl=n=>typeof n=="string"&&(Je[n]||Hr(n)),Bf=n=>Hr(n)?Je.hex(n):Je[n],Pf=n=>Hr(n)?Je.bgHex(n):Je[$f(["bg",n])];Wr.exports=(n,e)=>{e={padding:0,borderStyle:"single",dimBorder:!1,textAlignment:"left",float:"left",titleAlignment:"left",...e},e.align&&(e.textAlignment=e.align);let t=2;if(e.borderColor&&!Xl(e.borderColor))throw new Error(`${e.borderColor} is not a valid borderColor`);if(e.backgroundColor&&!Xl(e.backgroundColor))throw new Error(`${e.backgroundColor} is not a valid backgroundColor`);let r=Nf(e.borderStyle),i=zl(e.padding),s=zl(e.margin),u=x=>{let k=e.borderColor?Bf(e.borderColor)(x):x;return e.dimBorder?Je.dim(k):k},o=x=>e.backgroundColor?Pf(e.backgroundColor)(x):x,a=xf(),l=Jl(Zl(n,a-t,{hard:!0,trim:!1}))+i.left+i.right,m=e.title&&e.title.slice(0,a-4-s.left-s.right);if(m&&(m=` ${m} `,ye(m)>l&&(l=ye(m))),s.left&&s.right&&l+t+s.left+s.right>a){let k=(a-l-t)/(s.left+s.right);s.left=Math.max(0,Math.floor(s.left*k)),s.right=Math.max(0,Math.floor(s.right*k))}l=Math.min(l,a-t-s.left-s.right),n=Of(n,i,l,e.textAlignment);let I=X.repeat(s.left);if(e.float==="center"){let x=Math.max((a-l-t)/2,0);I=X.repeat(x)}else if(e.float==="right"){let x=Math.max(a-l-s.right-t,0);I=X.repeat(x)}let w=r.horizontal.repeat(l),L=u(Xe.repeat(s.top)+I+r.topLeft+(m?Mf(m,w,e.titleAlignment):w)+r.topRight),E=u(I+r.bottomLeft+w+r.bottomRight+Xe.repeat(s.bottom)),R=u(r.vertical),y=l+t+s.left>=a?"":Xe,S=n.split(Xe).map(x=>I+R+o(x)+R).join(y);return L+y+S+y+E};Wr.exports._borderStyles=Ql});var Yn=f((xT,ta)=>{var kr=[],na=0,j=(n,e)=>{na>=e&&kr.push(n)};j.WARN=1;j.INFO=2;j.DEBUG=3;j.reset=()=>{kr=[]};j.setDebugLevel=n=>{na=n};j.warn=n=>j(n,j.WARN);j.info=n=>j(n,j.INFO);j.debug=n=>j(n,j.DEBUG);j.debugMessages=()=>kr;ta.exports=j});var qr=f((NT,ua)=>{var ra=ze();function Kn(n){return n?/\u001b\[((?:\d*;){0,5}\d*)m/g:/\u001b\[(?:\d*;){0,5}\d*m/g}function ce(n){let e=Kn();return(""+n).replace(e,"").split(`
`).reduce(function(i,s){return ra(s)>i?ra(s):i},0)}function En(n,e){return Array(e+1).join(n)}function Hf(n,e,t,r){let i=ce(n);if(e+1>=i){let s=e-i;switch(r){case"right":{n=En(t,s)+n;break}case"center":{let u=Math.ceil(s/2),o=s-u;n=En(t,o)+n+En(t,u);break}default:{n=n+En(t,s);break}}}return n}var Qe={};function gn(n,e,t){e="\x1B["+e+"m",t="\x1B["+t+"m",Qe[e]={set:n,to:!0},Qe[t]={set:n,to:!1},Qe[n]={on:e,off:t}}gn("bold",1,22);gn("italics",3,23);gn("underline",4,24);gn("inverse",7,27);gn("strikethrough",9,29);function ia(n,e){let t=e[1]?parseInt(e[1].split(";")[0]):0;if(t>=30&&t<=39||t>=90&&t<=97){n.lastForegroundAdded=e[0];return}if(t>=40&&t<=49||t>=100&&t<=107){n.lastBackgroundAdded=e[0];return}if(t===0){for(let i in n)Object.prototype.hasOwnProperty.call(n,i)&&delete n[i];return}let r=Qe[e[0]];r&&(n[r.set]=r.to)}function Wf(n){let e=Kn(!0),t=e.exec(n),r={};for(;t!==null;)ia(r,t),t=e.exec(n);return r}function sa(n,e){let t=n.lastBackgroundAdded,r=n.lastForegroundAdded;return delete n.lastBackgroundAdded,delete n.lastForegroundAdded,Object.keys(n).forEach(function(i){n[i]&&(e+=Qe[i].off)}),t&&t!="\x1B[49m"&&(e+="\x1B[49m"),r&&r!="\x1B[39m"&&(e+="\x1B[39m"),e}function kf(n,e){let t=n.lastBackgroundAdded,r=n.lastForegroundAdded;return delete n.lastBackgroundAdded,delete n.lastForegroundAdded,Object.keys(n).forEach(function(i){n[i]&&(e=Qe[i].on+e)}),t&&t!="\x1B[49m"&&(e=t+e),r&&r!="\x1B[39m"&&(e=r+e),e}function qf(n,e){if(n.length===ce(n))return n.substr(0,e);for(;ce(n)>e;)n=n.slice(0,-1);return n}function Uf(n,e){let t=Kn(!0),r=n.split(Kn()),i=0,s=0,u="",o,a={};for(;s<e;){o=t.exec(n);let l=r[i];if(i++,s+ce(l)>e&&(l=qf(l,e-s)),u+=l,s+=ce(l),s<e){if(!o)break;u+=o[0],ia(a,o)}}return sa(a,u)}function Gf(n,e,t){if(t=t||"\u2026",ce(n)<=e)return n;e-=ce(t);let i=Uf(n,e);i+=t;let s="\x1B]8;;\x07";return n.includes(s)&&!i.includes(s)&&(i+=s),i}function jf(){return{chars:{top:"\u2500","top-mid":"\u252C","top-left":"\u250C","top-right":"\u2510",bottom:"\u2500","bottom-mid":"\u2534","bottom-left":"\u2514","bottom-right":"\u2518",left:"\u2502","left-mid":"\u251C",mid:"\u2500","mid-mid":"\u253C",right:"\u2502","right-mid":"\u2524",middle:"\u2502"},truncate:"\u2026",colWidths:[],rowHeights:[],colAligns:[],rowAligns:[],style:{"padding-left":1,"padding-right":1,head:["red"],border:["grey"],compact:!1},head:[]}}function Vf(n,e){n=n||{},e=e||jf();let t=Object.assign({},e,n);return t.chars=Object.assign({},e.chars,n.chars),t.style=Object.assign({},e.style,n.style),t}function Yf(n,e){let t=[],r=e.split(/(\s+)/g),i=[],s=0,u;for(let o=0;o<r.length;o+=2){let a=r[o],l=s+ce(a);s>0&&u&&(l+=u.length),l>n?(s!==0&&t.push(i.join("")),i=[a],s=ce(a)):(i.push(u||"",a),s=l),u=r[o+1]}return s&&t.push(i.join("")),t}function Kf(n,e){let t=[],r="";function i(u,o){for(r.length&&o&&(r+=o),r+=u;r.length>n;)t.push(r.slice(0,n)),r=r.slice(n)}let s=e.split(/(\s+)/g);for(let u=0;u<s.length;u+=2)i(s[u],u&&s[u-1]);return r.length&&t.push(r),t}function zf(n,e,t=!0){let r=[];e=e.split(`
`);let i=t?Yf:Kf;for(let s=0;s<e.length;s++)r.push.apply(r,i(n,e[s]));return r}function Xf(n){let e={},t=[];for(let r=0;r<n.length;r++){let i=kf(e,n[r]);e=Wf(i);let s=Object.assign({},e);t.push(sa(s,i))}return t}function Jf(n,e){return["\x1B]","8",";",";",n||e,"\x07",e,"\x1B]","8",";",";","\x07"].join("")}ua.exports={strlen:ce,repeat:En,pad:Hf,truncate:Gf,mergeOptions:Vf,wordWrap:zf,colorizeLines:Xf,hyperlink:Jf}});var ha=f((MT,aa)=>{var la={};aa.exports=la;var oa={reset:[0,0],bold:[1,22],dim:[2,22],italic:[3,23],underline:[4,24],inverse:[7,27],hidden:[8,28],strikethrough:[9,29],black:[30,39],red:[31,39],green:[32,39],yellow:[33,39],blue:[34,39],magenta:[35,39],cyan:[36,39],white:[37,39],gray:[90,39],grey:[90,39],brightRed:[91,39],brightGreen:[92,39],brightYellow:[93,39],brightBlue:[94,39],brightMagenta:[95,39],brightCyan:[96,39],brightWhite:[97,39],bgBlack:[40,49],bgRed:[41,49],bgGreen:[42,49],bgYellow:[43,49],bgBlue:[44,49],bgMagenta:[45,49],bgCyan:[46,49],bgWhite:[47,49],bgGray:[100,49],bgGrey:[100,49],bgBrightRed:[101,49],bgBrightGreen:[102,49],bgBrightYellow:[103,49],bgBrightBlue:[104,49],bgBrightMagenta:[105,49],bgBrightCyan:[106,49],bgBrightWhite:[107,49],blackBG:[40,49],redBG:[41,49],greenBG:[42,49],yellowBG:[43,49],blueBG:[44,49],magentaBG:[45,49],cyanBG:[46,49],whiteBG:[47,49]};Object.keys(oa).forEach(function(n){var e=oa[n],t=la[n]=[];t.open="\x1B["+e[0]+"m",t.close="\x1B["+e[1]+"m"})});var ca=f((OT,_a)=>{"use strict";_a.exports=function(n,e){e=e||process.argv;var t=e.indexOf("--"),r=/^-{1,2}/.test(n)?"":"--",i=e.indexOf(r+n);return i!==-1&&(t===-1?!0:i<t)}});var fa=f((BT,da)=>{"use strict";var Qf=require("os"),se=ca(),V=process.env,Ze=void 0;se("no-color")||se("no-colors")||se("color=false")?Ze=!1:(se("color")||se("colors")||se("color=true")||se("color=always"))&&(Ze=!0);"FORCE_COLOR"in V&&(Ze=V.FORCE_COLOR.length===0||parseInt(V.FORCE_COLOR,10)!==0);function Zf(n){return n===0?!1:{level:n,hasBasic:!0,has256:n>=2,has16m:n>=3}}function eD(n){if(Ze===!1)return 0;if(se("color=16m")||se("color=full")||se("color=truecolor"))return 3;if(se("color=256"))return 2;if(n&&!n.isTTY&&Ze!==!0)return 0;var e=Ze?1:0;if(process.platform==="win32"){var t=Qf.release().split(".");return Number(process.versions.node.split(".")[0])>=8&&Number(t[0])>=10&&Number(t[2])>=10586?Number(t[2])>=14931?3:2:1}if("CI"in V)return["TRAVIS","CIRCLECI","APPVEYOR","GITLAB_CI"].some(function(i){return i in V})||V.CI_NAME==="codeship"?1:e;if("TEAMCITY_VERSION"in V)return/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(V.TEAMCITY_VERSION)?1:0;if("TERM_PROGRAM"in V){var r=parseInt((V.TERM_PROGRAM_VERSION||"").split(".")[0],10);switch(V.TERM_PROGRAM){case"iTerm.app":return r>=3?3:2;case"Hyper":return 3;case"Apple_Terminal":return 2}}return/-256(color)?$/i.test(V.TERM)?2:/^screen|^xterm|^vt100|^rxvt|color|ansi|cygwin|linux/i.test(V.TERM)||"COLORTERM"in V?1:(V.TERM==="dumb",e)}function Ur(n){var e=eD(n);return Zf(e)}da.exports={supportsColor:Ur,stdout:Ur(process.stdout),stderr:Ur(process.stderr)}});var Ta=f((PT,Da)=>{Da.exports=function(e,t){var r="";e=e||"Run the trap, drop the bass",e=e.split("");var i={a:["@","\u0104","\u023A","\u0245","\u0394","\u039B","\u0414"],b:["\xDF","\u0181","\u0243","\u026E","\u03B2","\u0E3F"],c:["\xA9","\u023B","\u03FE"],d:["\xD0","\u018A","\u0500","\u0501","\u0502","\u0503"],e:["\xCB","\u0115","\u018E","\u0258","\u03A3","\u03BE","\u04BC","\u0A6C"],f:["\u04FA"],g:["\u0262"],h:["\u0126","\u0195","\u04A2","\u04BA","\u04C7","\u050A"],i:["\u0F0F"],j:["\u0134"],k:["\u0138","\u04A0","\u04C3","\u051E"],l:["\u0139"],m:["\u028D","\u04CD","\u04CE","\u0520","\u0521","\u0D69"],n:["\xD1","\u014B","\u019D","\u0376","\u03A0","\u048A"],o:["\xD8","\xF5","\xF8","\u01FE","\u0298","\u047A","\u05DD","\u06DD","\u0E4F"],p:["\u01F7","\u048E"],q:["\u09CD"],r:["\xAE","\u01A6","\u0210","\u024C","\u0280","\u042F"],s:["\xA7","\u03DE","\u03DF","\u03E8"],t:["\u0141","\u0166","\u0373"],u:["\u01B1","\u054D"],v:["\u05D8"],w:["\u0428","\u0460","\u047C","\u0D70"],x:["\u04B2","\u04FE","\u04FC","\u04FD"],y:["\xA5","\u04B0","\u04CB"],z:["\u01B5","\u0240"]};return e.forEach(function(s){s=s.toLowerCase();var u=i[s]||[" "],o=Math.floor(Math.random()*u.length);typeof i[s]<"u"?r+=i[s][o]:r+=s}),r}});var Ea=f((HT,pa)=>{pa.exports=function(e,t){e=e||"   he is here   ";var r={up:["\u030D","\u030E","\u0304","\u0305","\u033F","\u0311","\u0306","\u0310","\u0352","\u0357","\u0351","\u0307","\u0308","\u030A","\u0342","\u0313","\u0308","\u034A","\u034B","\u034C","\u0303","\u0302","\u030C","\u0350","\u0300","\u0301","\u030B","\u030F","\u0312","\u0313","\u0314","\u033D","\u0309","\u0363","\u0364","\u0365","\u0366","\u0367","\u0368","\u0369","\u036A","\u036B","\u036C","\u036D","\u036E","\u036F","\u033E","\u035B","\u0346","\u031A"],down:["\u0316","\u0317","\u0318","\u0319","\u031C","\u031D","\u031E","\u031F","\u0320","\u0324","\u0325","\u0326","\u0329","\u032A","\u032B","\u032C","\u032D","\u032E","\u032F","\u0330","\u0331","\u0332","\u0333","\u0339","\u033A","\u033B","\u033C","\u0345","\u0347","\u0348","\u0349","\u034D","\u034E","\u0353","\u0354","\u0355","\u0356","\u0359","\u035A","\u0323"],mid:["\u0315","\u031B","\u0300","\u0301","\u0358","\u0321","\u0322","\u0327","\u0328","\u0334","\u0335","\u0336","\u035C","\u035D","\u035E","\u035F","\u0360","\u0362","\u0338","\u0337","\u0361"," \u0489"]},i=[].concat(r.up,r.down,r.mid);function s(a){var l=Math.floor(Math.random()*a);return l}function u(a){var l=!1;return i.filter(function(m){l=m===a}),l}function o(a,l){var m="",I,w;l=l||{},l.up=typeof l.up<"u"?l.up:!0,l.mid=typeof l.mid<"u"?l.mid:!0,l.down=typeof l.down<"u"?l.down:!0,l.size=typeof l.size<"u"?l.size:"maxi",a=a.split("");for(w in a)if(!u(w)){switch(m=m+a[w],I={up:0,down:0,mid:0},l.size){case"mini":I.up=s(8),I.mid=s(2),I.down=s(8);break;case"maxi":I.up=s(16)+3,I.mid=s(4)+1,I.down=s(64)+3;break;default:I.up=s(8)+1,I.mid=s(6)/2,I.down=s(8)+1;break}var L=["up","mid","down"];for(var E in L)for(var R=L[E],y=0;y<=I[R];y++)l[R]&&(m=m+r[R][s(r[R].length)])}return m}return o(e,t)}});var La=f((WT,ga)=>{ga.exports=function(n){return function(e,t,r){if(e===" ")return e;switch(t%3){case 0:return n.red(e);case 1:return n.white(e);case 2:return n.blue(e)}}}});var ma=f((kT,Aa)=>{Aa.exports=function(n){return function(e,t,r){return t%2===0?e:n.inverse(e)}}});var Ca=f((qT,Ia)=>{Ia.exports=function(n){var e=["red","yellow","green","blue","magenta"];return function(t,r,i){return t===" "?t:n[e[r++%e.length]](t)}}});var Ra=f((UT,ba)=>{ba.exports=function(n){var e=["underline","inverse","grey","yellow","red","green","blue","white","cyan","magenta","brightYellow","brightRed","brightGreen","brightBlue","brightWhite","brightCyan","brightMagenta"];return function(t,r,i){return t===" "?t:n[e[Math.round(Math.random()*(e.length-2))]](t)}}});var $a=f((jT,Fa)=>{var N={};Fa.exports=N;N.themes={};var nD=require("util"),Me=N.styles=ha(),wa=Object.defineProperties,tD=new RegExp(/[\r\n]+/g);N.supportsColor=fa().supportsColor;typeof N.enabled>"u"&&(N.enabled=N.supportsColor()!==!1);N.enable=function(){N.enabled=!0};N.disable=function(){N.enabled=!1};N.stripColors=N.strip=function(n){return(""+n).replace(/\x1B\[\d+m/g,"")};var GT=N.stylize=function(e,t){if(!N.enabled)return e+"";var r=Me[t];return!r&&t in N?N[t](e):r.open+e+r.close},rD=/[|\\{}()[\]^$+*?.]/g,iD=function(n){if(typeof n!="string")throw new TypeError("Expected a string");return n.replace(rD,"\\$&")};function Sa(n){var e=function t(){return uD.apply(t,arguments)};return e._styles=n,e.__proto__=sD,e}var va=(function(){var n={};return Me.grey=Me.gray,Object.keys(Me).forEach(function(e){Me[e].closeRe=new RegExp(iD(Me[e].close),"g"),n[e]={get:function(){return Sa(this._styles.concat(e))}}}),n})(),sD=wa(function(){},va);function uD(){var n=Array.prototype.slice.call(arguments),e=n.map(function(u){return u!=null&&u.constructor===String?u:nD.inspect(u)}).join(" ");if(!N.enabled||!e)return e;for(var t=e.indexOf(`
`)!=-1,r=this._styles,i=r.length;i--;){var s=Me[r[i]];e=s.open+e.replace(s.closeRe,s.open)+s.close,t&&(e=e.replace(tD,function(u){return s.close+u+s.open}))}return e}N.setTheme=function(n){if(typeof n=="string"){console.log("colors.setTheme now only accepts an object, not a string.  If you are trying to set a theme from a file, it is now your (the caller's) responsibility to require the file.  The old syntax looked like colors.setTheme(__dirname + '/../themes/generic-logging.js'); The new syntax looks like colors.setTheme(require(__dirname + '/../themes/generic-logging.js'));");return}for(var e in n)(function(t){N[t]=function(r){if(typeof n[t]=="object"){var i=r;for(var s in n[t])i=N[n[t][s]](i);return i}return N[n[t]](r)}})(e)};function oD(){var n={};return Object.keys(va).forEach(function(e){n[e]={get:function(){return Sa([e])}}}),n}var lD=function(e,t){var r=t.split("");return r=r.map(e),r.join("")};N.trap=Ta();N.zalgo=Ea();N.maps={};N.maps.america=La()(N);N.maps.zebra=ma()(N);N.maps.rainbow=Ca()(N);N.maps.random=Ra()(N);for(ya in N.maps)(function(n){N[n]=function(e){return lD(N.maps[n],e)}})(ya);var ya;wa(N,oD())});var Na=f((VT,xa)=>{var aD=$a();xa.exports=aD});var Pa=f((YT,zn)=>{var{info:hD,debug:Ba}=Yn(),Q=qr(),jr=class n{constructor(e){this.setOptions(e),this.x=null,this.y=null}setOptions(e){["boolean","number","bigint","string"].indexOf(typeof e)!==-1&&(e={content:""+e}),e=e||{},this.options=e;let t=e.content;if(["boolean","number","bigint","string"].indexOf(typeof t)!==-1)this.content=String(t);else if(!t)this.content=this.options.href||"";else throw new Error("Content needs to be a primitive, got: "+typeof t);this.colSpan=e.colSpan||1,this.rowSpan=e.rowSpan||1,this.options.href&&Object.defineProperty(this,"href",{get(){return this.options.href}})}mergeTableOptions(e,t){this.cells=t;let r=this.options.chars||{},i=e.chars,s=this.chars={};cD.forEach(function(a){Gr(r,i,a,s)}),this.truncate=this.options.truncate||e.truncate;let u=this.options.style=this.options.style||{},o=e.style;Gr(u,o,"padding-left",this),Gr(u,o,"padding-right",this),this.head=u.head||o.head,this.border=u.border||o.border,this.fixedWidth=e.colWidths[this.x],this.lines=this.computeLines(e),this.desiredWidth=Q.strlen(this.content)+this.paddingLeft+this.paddingRight,this.desiredHeight=this.lines.length}computeLines(e){let t=e.wordWrap||e.textWrap,{wordWrap:r=t}=this.options;if(this.fixedWidth&&r){if(this.fixedWidth-=this.paddingLeft+this.paddingRight,this.colSpan){let u=1;for(;u<this.colSpan;)this.fixedWidth+=e.colWidths[this.x+u],u++}let{wrapOnWordBoundary:i=!0}=e,{wrapOnWordBoundary:s=i}=this.options;return this.wrapLines(Q.wordWrap(this.fixedWidth,this.content,s))}return this.wrapLines(this.content.split(`
`))}wrapLines(e){let t=Q.colorizeLines(e);return this.href?t.map(r=>Q.hyperlink(this.href,r)):t}init(e){let t=this.x,r=this.y;this.widths=e.colWidths.slice(t,t+this.colSpan),this.heights=e.rowHeights.slice(r,r+this.rowSpan),this.width=this.widths.reduce(Oa,-1),this.height=this.heights.reduce(Oa,-1),this.hAlign=this.options.hAlign||e.colAligns[t],this.vAlign=this.options.vAlign||e.rowAligns[r],this.drawRight=t+this.colSpan==e.colWidths.length}draw(e,t){if(e=="top")return this.drawTop(this.drawRight);if(e=="bottom")return this.drawBottom(this.drawRight);let r=Q.truncate(this.content,10,this.truncate);e||hD(`${this.y}-${this.x}: ${this.rowSpan-e}x${this.colSpan} Cell ${r}`);let i=Math.max(this.height-this.lines.length,0),s;switch(this.vAlign){case"center":s=Math.ceil(i/2);break;case"bottom":s=i;break;default:s=0}if(e<s||e>=s+this.lines.length)return this.drawEmpty(this.drawRight,t);let u=this.lines.length>this.height&&e+1>=this.height;return this.drawLine(e-s,this.drawRight,u,t)}drawTop(e){let t=[];return this.cells?this.widths.forEach(function(r,i){t.push(this._topLeftChar(i)),t.push(Q.repeat(this.chars[this.y==0?"top":"mid"],r))},this):(t.push(this._topLeftChar(0)),t.push(Q.repeat(this.chars[this.y==0?"top":"mid"],this.width))),e&&t.push(this.chars[this.y==0?"topRight":"rightMid"]),this.wrapWithStyleColors("border",t.join(""))}_topLeftChar(e){let t=this.x+e,r;if(this.y==0)r=t==0?"topLeft":e==0?"topMid":"top";else if(t==0)r="leftMid";else if(r=e==0?"midMid":"bottomMid",this.cells&&(this.cells[this.y-1][t]instanceof n.ColSpanCell&&(r=e==0?"topMid":"mid"),e==0)){let s=1;for(;this.cells[this.y][t-s]instanceof n.ColSpanCell;)s++;this.cells[this.y][t-s]instanceof n.RowSpanCell&&(r="leftMid")}return this.chars[r]}wrapWithStyleColors(e,t){if(this[e]&&this[e].length)try{let r=Na();for(let i=this[e].length-1;i>=0;i--)r=r[this[e][i]];return r(t)}catch{return t}else return t}drawLine(e,t,r,i){let s=this.chars[this.x==0?"left":"middle"];if(this.x&&i&&this.cells){let w=this.cells[this.y+i][this.x-1];for(;w instanceof Ln;)w=this.cells[w.y][w.x-1];w instanceof An||(s=this.chars.rightMid)}let u=Q.repeat(" ",this.paddingLeft),o=t?this.chars.right:"",a=Q.repeat(" ",this.paddingRight),l=this.lines[e],m=this.width-(this.paddingLeft+this.paddingRight);r&&(l+=this.truncate||"\u2026");let I=Q.truncate(l,m,this.truncate);return I=Q.pad(I,m," ",this.hAlign),I=u+I+a,this.stylizeLine(s,I,o)}stylizeLine(e,t,r){return e=this.wrapWithStyleColors("border",e),r=this.wrapWithStyleColors("border",r),this.y===0&&(t=this.wrapWithStyleColors("head",t)),e+t+r}drawBottom(e){let t=this.chars[this.x==0?"bottomLeft":"bottomMid"],r=Q.repeat(this.chars.bottom,this.width),i=e?this.chars.bottomRight:"";return this.wrapWithStyleColors("border",t+r+i)}drawEmpty(e,t){let r=this.chars[this.x==0?"left":"middle"];if(this.x&&t&&this.cells){let u=this.cells[this.y+t][this.x-1];for(;u instanceof Ln;)u=this.cells[u.y][u.x-1];u instanceof An||(r=this.chars.rightMid)}let i=e?this.chars.right:"",s=Q.repeat(" ",this.width);return this.stylizeLine(r,s,i)}},Ln=class{constructor(){}draw(e){return typeof e=="number"&&Ba(`${this.y}-${this.x}: 1x1 ColSpanCell`),""}init(){}mergeTableOptions(){}},An=class{constructor(e){this.originalCell=e}init(e){let t=this.y,r=this.originalCell.y;this.cellOffset=t-r,this.offset=_D(e.rowHeights,r,this.cellOffset)}draw(e){return e=="top"?this.originalCell.draw(this.offset,this.cellOffset):e=="bottom"?this.originalCell.draw("bottom"):(Ba(`${this.y}-${this.x}: 1x${this.colSpan} RowSpanCell for ${this.originalCell.content}`),this.originalCell.draw(this.offset+1+e))}mergeTableOptions(){}};function Ma(...n){return n.filter(e=>e!=null).shift()}function Gr(n,e,t,r){let i=t.split("-");i.length>1?(i[1]=i[1].charAt(0).toUpperCase()+i[1].substr(1),i=i.join(""),r[i]=Ma(n[i],n[t],e[i],e[t])):r[t]=Ma(n[t],e[t])}function _D(n,e,t){let r=n[e];for(let i=1;i<t;i++)r+=1+n[e+i];return r}function Oa(n,e){return n+e+1}var cD=["top","top-mid","top-left","top-right","bottom","bottom-mid","bottom-left","bottom-right","left","left-mid","mid","mid-mid","right","right-mid","middle"];zn.exports=jr;zn.exports.ColSpanCell=Ln;zn.exports.RowSpanCell=An});var ka=f((KT,Wa)=>{var{warn:dD,debug:fD}=Yn(),Vr=Pa(),{ColSpanCell:DD,RowSpanCell:TD}=Vr;(function(){function n(L,E){return L[E]>0?n(L,E+1):E}function e(L){let E={};L.forEach(function(R,y){let v=0;R.forEach(function(S){S.y=y,S.x=y?n(E,v):v;let x=S.rowSpan||1,k=S.colSpan||1;if(x>1)for(let Se=0;Se<k;Se++)E[S.x+Se]=x;v=S.x+k}),Object.keys(E).forEach(S=>{E[S]--,E[S]<1&&delete E[S]})})}function t(L){let E=0;return L.forEach(function(R){R.forEach(function(y){E=Math.max(E,y.x+(y.colSpan||1))})}),E}function r(L){return L.length}function i(L,E){let R=L.y,y=L.y-1+(L.rowSpan||1),v=E.y,S=E.y-1+(E.rowSpan||1),x=!(R>S||v>y),k=L.x,Se=L.x-1+(L.colSpan||1),nt=E.x,tt=E.x-1+(E.colSpan||1),In=!(k>tt||nt>Se);return x&&In}function s(L,E,R){let y=Math.min(L.length-1,R),v={x:E,y:R};for(let S=0;S<=y;S++){let x=L[S];for(let k=0;k<x.length;k++)if(i(v,x[k]))return!0}return!1}function u(L,E,R,y){for(let v=R;v<y;v++)if(s(L,v,E))return!1;return!0}function o(L){L.forEach(function(E,R){E.forEach(function(y){for(let v=1;v<y.rowSpan;v++){let S=new TD(y);S.x=y.x,S.y=y.y+v,S.colSpan=y.colSpan,l(S,L[R+v])}})})}function a(L){for(let E=L.length-1;E>=0;E--){let R=L[E];for(let y=0;y<R.length;y++){let v=R[y];for(let S=1;S<v.colSpan;S++){let x=new DD;x.x=v.x+S,x.y=v.y,R.splice(y+1,0,x)}}}}function l(L,E){let R=0;for(;R<E.length&&E[R].x<L.x;)R++;E.splice(R,0,L)}function m(L){let E=r(L),R=t(L);fD(`Max rows: ${E}; Max cols: ${R}`);for(let y=0;y<E;y++)for(let v=0;v<R;v++)if(!s(L,v,y)){let S={x:v,y,colSpan:1,rowSpan:1};for(v++;v<R&&!s(L,v,y);)S.colSpan++,v++;let x=y+1;for(;x<E&&u(L,x,S.x,S.x+S.colSpan);)S.rowSpan++,x++;let k=new Vr(S);k.x=S.x,k.y=S.y,dD(`Missing cell at ${k.y}-${k.x}.`),l(k,L[y])}}function I(L){return L.map(function(E){if(!Array.isArray(E)){let R=Object.keys(E)[0];E=E[R],Array.isArray(E)?(E=E.slice(),E.unshift(R)):E=[R,E]}return E.map(function(R){return new Vr(R)})})}function w(L){let E=I(L);return e(E),m(E),o(E),a(E),E}Wa.exports={makeTableLayout:w,layoutTable:e,addRowSpanCells:o,maxWidth:t,fillInTable:m,computeWidths:Ha("colSpan","desiredWidth","x",1),computeHeights:Ha("rowSpan","desiredHeight","y",1)}})();function Ha(n,e,t,r){return function(i,s){let u=[],o=[],a={};s.forEach(function(l){l.forEach(function(m){(m[n]||1)>1?o.push(m):u[m[t]]=Math.max(u[m[t]]||0,m[e]||0,r)})}),i.forEach(function(l,m){typeof l=="number"&&(u[m]=l)});for(let l=o.length-1;l>=0;l--){let m=o[l],I=m[n],w=m[t],L=u[w],E=typeof i[w]=="number"?0:1;if(typeof L=="number")for(let R=1;R<I;R++)L+=1+u[w+R],typeof i[w+R]!="number"&&E++;else L=e==="desiredWidth"?m.desiredWidth-1:1,(!a[w]||a[w]<L)&&(a[w]=L);if(m[e]>L){let R=0;for(;E>0&&m[e]>L;){if(typeof i[w+R]!="number"){let y=Math.round((m[e]-L)/E);L+=y,u[w+R]+=y,E--}R++}}}Object.assign(i,u,a);for(let l=0;l<i.length;l++)i[l]=Math.max(r,i[l]||0)}}});var Ua=f((zT,qa)=>{var Ae=Yn(),pD=qr(),Yr=ka(),Xn=class extends Array{constructor(e){super();let t=pD.mergeOptions(e);if(Object.defineProperty(this,"options",{value:t,enumerable:t.debug}),t.debug){switch(typeof t.debug){case"boolean":Ae.setDebugLevel(Ae.WARN);break;case"number":Ae.setDebugLevel(t.debug);break;case"string":Ae.setDebugLevel(parseInt(t.debug,10));break;default:Ae.setDebugLevel(Ae.WARN),Ae.warn(`Debug option is expected to be boolean, number, or string. Received a ${typeof t.debug}`)}Object.defineProperty(this,"messages",{get(){return Ae.debugMessages()}})}}toString(){let e=this,t=this.options.head&&this.options.head.length;t?(e=[this.options.head],this.length&&e.push.apply(e,this)):this.options.style.head=[];let r=Yr.makeTableLayout(e);r.forEach(function(s){s.forEach(function(u){u.mergeTableOptions(this.options,r)},this)},this),Yr.computeWidths(this.options.colWidths,r),Yr.computeHeights(this.options.rowHeights,r),r.forEach(function(s){s.forEach(function(u){u.init(this.options)},this)},this);let i=[];for(let s=0;s<r.length;s++){let u=r[s],o=this.options.rowHeights[s];(s===0||!this.options.style.compact||s==1&&t)&&Kr(u,"top",i);for(let a=0;a<o;a++)Kr(u,a,i);s+1==r.length&&Kr(u,"bottom",i)}return i.join(`
`)}get width(){return this.toString().split(`
`)[0].length}};Xn.reset=()=>Ae.reset();function Kr(n,e,t){let r=[];n.forEach(function(s){r.push(s.draw(e))});let i=r.join("");i.length&&t.push(i)}qa.exports=Xn});var ja=f((XT,Ga)=>{Ga.exports=Ua()});var Ja=f((JT,Xa)=>{var de=ke(),ED=Et(),Qn=ea(),gD=ja(),{PROFILE:Jn,ABOUT:LD}=Sr(),zr="cyan";function Va(n,e=["ANSI Shadow","Standard","Small","Mini"]){let t=process.stdout.columns||80;for(let r of e){let i=ED.textSync(n,{font:r});if(Math.max(...i.split(`
`).map(u=>u.length))<=t-2)return i.replace(/\s+$/,"")}return de.bold(n)}function AD(n,e){return n.split(/\n{2,}/).map(t=>{let r=[],i="";for(let s of t.split(/\s+/).filter(Boolean))i&&(i+" "+s).length>e?(r.push(i),i=s):i=i?`${i} ${s}`:s;return i&&r.push(i),r.join(`
`)}).join(`

`)}var Zn=n=>({title:n,padding:1,margin:{top:0,bottom:0,left:2,right:0},borderStyle:"round",borderColor:"gray"});function Xr(n){let e=new gD({chars:{top:"","top-mid":"","top-left":"","top-right":"",bottom:"","bottom-mid":"","bottom-left":"","bottom-right":"",left:"","left-mid":"",mid:"","mid-mid":"",right:"","right-mid":"",middle:"  "},style:{"padding-left":0,"padding-right":0}});for(let[t,r]of n)e.push([de.gray(t),de.white(r)]);return e.toString()}function Ya(){process.stdout.write("\x1B[2J\x1B[3J\x1B[H")}function mD(){let n=Math.min(process.stdout.columns||80,92)-4;return de.gray("   "+"\u2500".repeat(Math.max(n,10)))}function Ka(){Ya(),console.log(),console.log(de[zr](Va(Jn.name))),console.log(),console.log(de.white(`   ${Jn.tagline}`)),console.log(mD()),console.log()}function za(){console.log(Qn(Xr(Jn.about),Zn("about")))}function ID(){let n=Math.max((process.stdout.columns||80)-12,30);console.log(Qn(de.white(AD(LD,n)),Zn("about me")))}function CD(n){console.log(de[zr](Va(n,["Small","Mini"])))}function bD(){console.log(Qn(Xr(Jn.stack),Zn("stack")))}function RD(){Ka(),za(),console.log()}function yD(n,e,t){let r=[de.white(n.summary),"",Xr([["Tech",n.tech]]),"",de.gray(n.details)].join(`
`);console.log(Qn(r,Zn(`${n.name}  (${e}/${t})`)))}Xa.exports={renderHome:RD,renderHeader:Ka,renderAbout:za,renderStack:bD,renderProject:yD,renderDescription:ID,renderSectionBanner:CD,clearScreen:Ya,ACCENT:zr}});var Za=f((QT,Qa)=>{var{spawn:wD}=require("child_process"),we=ke();function SD(){return new Promise(n=>{console.log(we.cyan("   Dropping into bash \u2014 type ")+we.white("exit")+we.cyan(` to come back.
`)),console.log(we.gray("   You can do anything, including running npm commands.")),console.log(we.gray("   By anything this means also breaking the application.")),process.stdin.isTTY&&process.stdin.setRawMode(!1),process.stdin.pause();let e=wD("bash",["-i"],{stdio:"inherit"});e.on("error",t=>{console.log(we.red("   \u2716 ")+we.gray(`could not start bash: ${t.message}`)),n()}),e.on("close",()=>{console.log(we.cyan(`
   Back to the menu.
`)),n()})})}Qa.exports={runBash:SD}});var rh=f((ZT,th)=>{var vD=Dl(),mn=ke(),{PROJECTS:en}=Sr(),{renderHome:eh,renderDescription:FD,renderStack:$D,renderProject:xD,renderSectionBanner:ND,clearScreen:nh}=Ja(),{runBash:MD}=Za(),et="__back__";async function Jr(n,e,t){let{value:r}=await vD({type:"select",name:"value",message:n,hint:"\u2191\u2193 navigate \xB7 \u21B5 select",warn:t||"- This option is disabled",choices:e,limit:e.length});return r}async function OD(n){let e=n;for(;;){let t=en.length;nh(),console.log(),xD(en[e],e+1,t);let r=en[(e+1)%t],i=en[(e-1+t)%t],s=await Jr(mn.white(en[e].name),[{title:"Next project",value:1,description:r.name},{title:"Previous project",value:-1,description:i.name},{title:"\u2190 Back to project list",value:et}]);if(s===void 0||s===et)return;e=(e+s+t)%t}}async function BD(){for(;;){nh(),console.log(),ND("Projects"),console.log();let n=en.map((t,r)=>({title:t.name,value:r,description:t.summary}));n.push({title:"\u2190 Back to home",value:et});let e=await Jr(mn.white("Pick a project"),n);if(e===void 0||e===et)return;await OD(e)}}async function PD(){for(eh();;){let n=await Jr(mn.white("Where to?"),[{title:"About me",value:"about",description:"Who I am"},{title:"My Projects",value:"projects",description:"Browse my work"},{title:"My Stack",value:"stack",description:"Tools I reach for"},{title:mn.strikethrough("Blog"),value:"blog",disabled:!0},{title:"Shell",value:"shell",description:"Drop into bash inside the browser"}],mn.yellow("Coming soon \u2014 the blog is not available yet"));switch(console.log(),n){case"about":FD();break;case"stack":$D();break;case"shell":await MD();break;case"projects":await BD(),eh();break;default:return}console.log()}}th.exports={homeMenu:PD}});var ih=ke();Pi();var{homeMenu:HD}=rh();process.stdout.isTTY&&ih.level<2&&(ih.level=2);async function WD(){await HD()}WD();
