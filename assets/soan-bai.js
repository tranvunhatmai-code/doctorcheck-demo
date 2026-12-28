{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,70);
const tpl=h=>{const t=document.createElement('template');t.innerHTML=h;return t.content};
const str=f=>{const d=document.createElement('div');d.append(f.cloneNode(true));return d.innerHTML};

/* ---------- ảnh mẫu vẽ bằng SVG ---------- */
const person=(x,y,s,c,hat)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 130q0-80 60-80t60 80z" fill="${c}"/><path d="M-16 40h32v24q-16 14-32 0z" fill="#d99f78"/><ellipse cy="14" rx="29" ry="34" fill="#efbd98"/><path d="M-31 8q0-42 31-42t31 42q-12-18-31-18t-31 18z" fill="${hat||'#33231d'}"/></g>`;
const scenes={
soi:()=>`<rect width="800" height="500" fill="#cfe6ea"/><rect y="400" width="800" height="100" fill="#a9ccd3"/><rect x="60" y="50" width="330" height="220" rx="12" fill="#143c49"/><circle cx="225" cy="160" r="88" fill="#d96f5f"/><circle cx="235" cy="168" r="52" fill="#b74a45"/><circle cx="240" cy="172" r="22" fill="#5c1f22"/><rect x="205" y="270" width="40" height="130" fill="#7a969e"/><rect x="130" y="390" width="190" height="24" rx="8" fill="#5d7a83"/>${person(590,190,1.9,'#4bb7c4','#2c94a2')}<path d="M520 330q-90 110-200 40" fill="none" stroke="#1d2f36" stroke-width="13" stroke-linecap="round"/>`,
chao:()=>`<rect width="800" height="500" fill="#f8d98c"/><path d="M0 330h800v170H0z" fill="#d9954a"/><ellipse cx="400" cy="400" rx="260" ry="34" fill="#b87632"/><path d="M190 230h420q-10 170-210 170t-210-170z" fill="#fff"/><path d="M400 400q200 0 210-170h-90q-10 150-120 170z" fill="#dbe7ea"/><ellipse cx="400" cy="230" rx="210" ry="48" fill="#eef4f5"/><ellipse cx="400" cy="234" rx="180" ry="36" fill="#fbeecb"/><path d="M330 226l24-8M400 244l28 5M450 222l22 9M370 240l-20 9" stroke="#4f9a4e" stroke-width="8" stroke-linecap="round"/><path d="M340 150q-24-34 0-66M420 150q-24-34 0-66" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`,
nuoc:()=>`<rect width="800" height="500" fill="#8fd0df"/><path d="M0 380h800v120H0z" fill="#f4f9fa"/><ellipse cx="330" cy="430" rx="120" ry="18" fill="#c5d9de"/><path d="M230 110h200l-24 320H254z" fill="#fff" opacity=".65"/><path d="M239 220h182l-16 200H255z" fill="#2a93b0"/><path d="M370 220h51l-16 200h-40z" fill="#1c7892"/><circle cx="590" cy="220" r="104" fill="#fff"/><circle cx="590" cy="220" r="104" fill="none" stroke="#005570" stroke-width="14"/><path d="M590 150v70l48 30" stroke="#005570" stroke-width="13" fill="none" stroke-linecap="round"/>`
};
const art=(k,i=0)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">${scenes[k](i)}</svg>`);


/* ---------- bài mẫu ---------- */
const H1A='Trước khi nội soi dạ dày cần kiêng gì?';
const fig=(n,alt,cap,hide)=>`<figure${hide?' class="an-chu-thich"':''}><img src="/media/${n}" alt="${esc(alt)}">${cap?`<figcaption>${esc(cap)}</figcaption>`:''}</figure>`;
const h=(l,t)=>`<h${l} id="${slug(t.replace(/^\d+\.\s*/,''))}">${t}</h${l}>`;
const HTMLS={
'Hộp lưu ý':'<div style="background:#fff4d9;color:#3a2600;border-radius:12px;padding:16px 20px">\n  <strong>Lưu ý trước khi nội soi</strong>\n  <p style="margin:6px 0 0">Mang theo danh sách thuốc đang dùng và kết quả khám gần nhất.</p>\n</div>',
'Bảng gộp ô':'<table>\n  <tr><th rowspan="2">Loại</th><th colspan="2">Mốc dừng trước nội soi</th></tr>\n  <tr><th>Giờ</th><th>Ghi chú</th></tr>\n  <tr><td>Thức ăn đặc</td><td>8 tiếng</td><td>Gồm cả sữa</td></tr>\n  <tr><td>Nước lọc</td><td>2 tiếng</td><td>Uống từng ngụm</td></tr>\n</table>',
'Nút đặt lịch':'<p style="text-align:center">\n  <a href="https://www.doctorcheck.vn/" style="display:inline-block;background:#ffb500;color:#2a1c00;padding:12px 26px;border-radius:26px">Đặt lịch nội soi</a>\n</p>'};
const B=k=>`<div class="khoi-html">${HTMLS[k]}</div>`;
const BODY=`<p>Chuẩn bị đúng trước nội soi giúp bác sĩ quan sát rõ niêm mạc và hạn chế phải soi lại. Bài mẫu này tóm tắt những điều cần kiêng.</p>
${B('Hộp lưu ý')}
${h(2,'1. Kiêng ăn thức ăn đặc ít nhất 8 tiếng trước nội soi')}
<p>Dạ dày còn thức ăn sẽ che niêm mạc và làm tăng nguy cơ sặc khi gây mê.</p>
${fig('bat-chao-loang.webp','Bát cháo loãng cho bữa cuối trước mốc nhịn ăn','Bữa cuối nên chọn món mềm và ăn trước mốc 8 tiếng')}
${h(2,'2. Kiêng uống nước trong 2 tiếng trước nội soi')}
<p>Trước mốc này có thể uống từng ngụm nước lọc nếu cơ sở y tế không dặn khác.</p>
${B('Bảng gộp ô')}
${fig('ly-nuoc-loc.webp','Ly nước lọc cạnh đồng hồ','Ngừng uống nước trước giờ soi 2 tiếng')}
${h(2,'3. Kiêng tự ý ngưng hoặc tiếp tục thuốc chống đông, kháng tiểu cầu')}
<p>Báo bác sĩ mọi thuốc đang dùng để được hướng dẫn riêng.</p>
${h(2,'4. Kiêng tự lái xe, đi một mình khi nội soi gây mê')}
<p>Nên có người thân đi cùng và đưa về.</p>
${h(2,'5. Câu hỏi thường gặp về trước khi nội soi dạ dày cần kiêng gì')}
${h(3,'Câu 1: Sáng hôm nội soi có được uống sữa, cà phê sữa không?')}
<p>Không. Sữa và đồ uống có bã được tính như thức ăn.</p>
${h(3,'Câu 2: Lỡ ăn sáng rồi có nội soi dạ dày được không?')}
<p>Hãy báo ngay cho cơ sở y tế để được sắp xếp lại giờ.</p>
${B('Nút đặt lịch')}`;

const LIB=[['bat-chao-loang.webp','chao','Bát cháo loãng trên bàn','Món mềm, dễ tiêu'],['ly-nuoc-loc.webp','nuoc','Ly nước lọc cạnh đồng hồ','Uống nước đúng mốc giờ'],['phong-noi-soi.webp','soi','Bác sĩ đang nội soi tiêu hóa','Phòng nội soi']].map(x=>({n:x[0],k:x[1],alt:x[2],cap:x[3]}));
const L=n=>LIB.find(x=>x.n===n),src=n=>art(L(n)?.k||'soi'),name=x=>decodeURIComponent((x||'').split('/').pop());

/* ---------- trạng thái ---------- */
const KEY='dc-cms-demo-3';let S={title:H1A,body:BODY},html=false,hist=[],hi=-1,rng=null,sel=null,deb,tt;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const toast=m=>{$('#toast').textContent=m;clearTimeout(tt);tt=setTimeout(()=>$('#toast').textContent='',5000)};

/* ---------- HTML: làm sạch, kiểm tra ---------- */
function clean(html,paste){
 const f=tpl(html),out=[];
 $$('script,style,object,embed,form,link,meta,base',f).forEach(e=>{out.push('<'+e.localName+'>');e.remove()});
 $$('iframe',f).forEach(e=>{const u=e.getAttribute('src')||'';if(/^https:\/\/(www\.)?(youtube(-nocookie)?\.com|player\.vimeo\.com)\//.test(u)){const d=document.createElement('div');d.className='video';d.dataset.url=u;e.replaceWith(d)}else{out.push('<iframe> ngoài YouTube/Vimeo');e.remove()}});
 $$('*',f).forEach(e=>{for(const a of [...e.attributes]){if(/^on/i.test(a.name)||(/^(href|src|xlink:href|action)$/i.test(a.name)&&/^\s*(javascript|vbscript|data:text)/i.test(a.value))){out.push(a.name);e.removeAttribute(a.name)}else if(paste&&!['href','colspan','rowspan'].includes(a.name))e.removeAttribute(a.name)}});
 if(paste){$$('img',f).forEach(e=>e.remove());$$('span,font,b[style],div',f).forEach(e=>e.replaceWith(...e.childNodes))}
 return{html:str(f),out:[...new Set(out)]};
}
function check(html){
 const v='area base br col embed hr img input link meta source track wbr'.split(' '),st=[],er=[],line=i=>html.slice(0,i).split('\n').length;
 for(const m of html.matchAll(/<!--[\s\S]*?-->|<(\/?)([a-z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi)){if(!m[2])continue;const t=m[2].toLowerCase();if(v.includes(t)||/\/$/.test(m[3]))continue;
 if(!m[1])st.push([t,line(m.index)]);else if(st.length&&st.at(-1)[0]===t)st.pop();else{const k=st.findLastIndex(x=>x[0]===t);if(k<0)er.push(`Dòng ${line(m.index)}: thừa thẻ đóng </${t}>`);else{st.splice(k).slice(1).forEach(x=>er.push(`Dòng ${x[1]}: thẻ <${x[0]}> chưa đóng`))}}}
 st.forEach(x=>er.push(`Dòng ${x[1]}: thẻ <${x[0]}> chưa đóng`));return er;
}
function ids(f){const seen={};$$('h2,h3,h4',f).forEach(e=>{let i=e.id||slug(e.textContent.replace(/^\s*\d+[.)]\s*/,''))||'muc';const b=i;let k=2;while(seen[i])i=b+'-'+k++;seen[i]=1;e.id=i})}

/* lưu <-> khung soạn thảo */
function toEdit(html){
 const f=tpl(html);
 $$('.khoi-html',f).forEach(e=>{e.dataset.raw=e.innerHTML.trim();e.contentEditable='false';e.tabIndex=0});
 $$('.video',f).forEach(e=>{e.contentEditable='false';e.tabIndex=0;e.textContent='Video: '+(e.dataset.url||'')});
 $$('figure',f).forEach(e=>{if(e.closest('.khoi-html'))return;const im=$('img',e);if(!im)return;const n=name(im.getAttribute('src'));
  const g=document.createElement('figure');g.dataset.n=n;g.dataset.alt=im.getAttribute('alt')||'';g.dataset.cap=$('figcaption',e)?.textContent||'';g.dataset.hide=e.classList.contains('an-chu-thich')?1:'';g.contentEditable='false';g.tabIndex=0;paint(g);e.replaceWith(g)});
 $$('img',f).forEach(e=>{const s=e.getAttribute('src')||'';if(s.startsWith('/media/')){e.dataset.s=s;e.src=src(name(s))}});
 return f;
}
function paint(g){
 const x=L(g.dataset.n)||{},d=g.dataset,cap=d.cap||x.cap||'',alt=d.alt||x.alt||'';
 if(!$('img',g))g.innerHTML='<img><figcaption></figcaption>';
 $('img',g).src=src(d.n);$('img',g).alt=alt;
 const c=$('figcaption',g);c.hidden=!!d.hide;if(document.activeElement!==c)c.textContent=cap;
}
function fromEdit(root){
 const r=root.cloneNode(true);
 $$('figure[data-n]',r).forEach(g=>g.replaceWith(tpl(fig(g.dataset.n,g.dataset.alt,g.dataset.cap,g.dataset.hide))));
 $$('.khoi-html',r).forEach(e=>{e.innerHTML=e.dataset.raw});
 $$('.video',r).forEach(e=>e.innerHTML='');
 $$('[data-s]',r).forEach(e=>{e.setAttribute('src',e.dataset.s);e.removeAttribute('data-s')});
 $$('.sel',r).forEach(e=>e.classList.remove('sel'));
 $$('.khoi-html,.video',r).forEach(e=>['contenteditable','tabindex','data-raw'].forEach(a=>e.removeAttribute(a)));
 $$('[class=""]',r).forEach(e=>e.removeAttribute('class'));$$('[style=""]',r).forEach(e=>e.removeAttribute('style'));ids(r);
 return r.innerHTML.replace(/\n{2,}/g,'\n').trim();
}
const pretty=s=>s.replace(/\s*(<(?:h[2-4]|p|figure|ul|ol|table|blockquote|div)\b)/g,'\n$1').replace(/(<\/(?:h[2-4]|p|figure|ul|ol|table|blockquote|div)>)\s*/g,'$1\n').replace(/\s*(<(?:li|tr)\b)/g,'\n  $1').replace(/\n{2,}/g,'\n').trim();

function paintSrc(){const t=$('#src');$('#pre').innerHTML=t.value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/(&lt;\/?[a-z][\w-]*)((?:"[^"]*"|(?!&gt;)[^"])*)(&gt;)/gi,(m,a,b,c)=>`<span class="g">${a}</span>${b.replace(/"[^"]*"/g,'<span class="q">$&</span>')}<span class="g">${c}</span>`)+'\n';const e=check(t.value);$('#er').innerHTML=e.length?`<span class="t x">${e.length} lỗi thẻ</span> ${esc(e.slice(0,3).join('. '))}`:'<span class="t ok">Thẻ hợp lệ</span>'}


/* ---------- thao tác ---------- */
const same=(a,b)=>a!=null&&pretty(a).replace(/\s+/g,' ')===pretty(b).replace(/\s+/g,' ');
function push(b){if(!same(hist[hi],b)){hist=hist.slice(0,hi+1);hist.push(b);if(hist.length>60)hist.shift();hi=hist.length-1}}
function pull(){if(html)return;S.body=fromEdit($('#edit'));push(S.body);save()}
function show(){
 $('#h1').value=S.title;$('#edit').hidden=$('#bar').hidden=$('#side').hidden=html;$('#code').hidden=$('#info').hidden=!html;
 $$('#modes button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.v==='html')===html));
 if(html){$('#src').value=pretty(S.body);paintSrc()}else{$('#edit').replaceChildren(toEdit(S.body));rng=null;if(hi<0)push(S.body);pick(null)}
}
function apply(){
 const v=$('#src').value,e=check(v);if(e.length){toast('Chưa áp dụng được. '+e[0]);return false}
 const c=clean(v),f=tpl(c.html);ids(f);S.body=str(f).trim();push(S.body);save();
 if(c.out.length)toast('Đã gỡ phần không an toàn: '+c.out.join(', '));return true;
}
function block(b){const e=$('#edit'),f=toEdit(b),n=f.firstElementChild;let t=rng&&e.contains(rng.startContainer)?rng.startContainer:null;while(t&&t.parentNode!==e)t=t.parentNode;t?t.after(f):e.append(f);pull();if(n.tabIndex===0)pick(n);n.scrollIntoView({block:'center'})}
function pick(n){$$('#edit .sel').forEach(x=>x.classList.remove('sel'));sel=n;n?.classList.add('sel');side()}
function side(){
 setTimeout(()=>window.DEMO_PINS?.());
 const e=$('#side'),g=sel,mv='<button class="b s" data-a="mv" data-v="up">Lên</button><button class="b s" data-a="mv" data-v="dn">Xuống</button><button class="b s d" data-a="del">Bỏ</button>';
 e.innerHTML= g?.matches?.('.khoi-html')?`<h2>Khối HTML đang chọn</h2><div class="row" style="margin-top:10px"><button class="b s p" data-a="hedit">Sửa mã</button>${mv}</div>`:
 g?.matches?.('figure')?`<h2>Ảnh đang chọn</h2><div class="row" style="margin-top:10px"><button class="b s" data-a="swap">Thay ảnh</button>${mv}</div>`:
 g?.matches?.('.video')?`<h2>Video đang chọn</h2><div class="row" style="margin-top:10px">${mv}</div>`:
 `<h2>Chèn khối HTML <span class="pin r" data-id="HTML-02"></span></h2><p class="n" style="margin:6px 0 12px">Đặt con trỏ vào chỗ cần chèn, rồi chọn mẫu hoặc dán mã riêng.</p><div style="display:grid;gap:8px">${Object.keys(HTMLS).map(k=>`<button class="b" data-a="hblock" data-v="${k}">${k}</button>`).join('')}<button class="b p" data-a="hblock">Dán mã HTML</button></div><p class="n" style="margin-top:12px">Bấm vào khối HTML có sẵn trong bài để sửa mã.</p>`;
}
function htmlDlg(raw,node){
 dlg(`<h2>${node?'Sửa':'Chèn'} khối HTML</h2><p class="n" style="margin:6px 0 10px">Chọn mẫu hoặc dán mã riêng.</p><div class="row">${Object.keys(HTMLS).map(k=>`<button class="b s" data-a="hm" data-v="${k}">${k}</button>`).join('')}</div><label class="f">Mã HTML<textarea id="hx" rows="9" spellcheck="false" style="font-family:monospace">${esc(raw)}</textarea></label><p id="he" style="color:var(--bad);margin:8px 0"></p><h2>Xem trước</h2><div id="hp" class="doc card" style="margin:8px 0 16px"></div><div class="row"><button class="b p" data-a="hok">${node?'Cập nhật khối':'Chèn vào bài'}</button><button class="b" data-a="close">Hủy</button></div>`);
 const up=()=>{const c=clean($('#hx').value),e=check($('#hx').value);$('#hp').innerHTML=c.html;$('#he').textContent=[...e,...c.out.map(x=>'Sẽ bị gỡ vì không an toàn: '+x)].join('. ')};
 $('#hx').oninput=up;up();A.hm=k=>{$('#hx').value=HTMLS[k];up()};
 A.hok=()=>{const r=$('#hx').value;if(!r.trim()){toast('Chưa có mã HTML.');return}if(check(r).length){toast('Sửa lỗi thẻ trước khi chèn.');return}const b=`<div class="khoi-html">${clean(r).html}</div>`;$('#dlg').close();if(node){const n=toEdit(b).firstElementChild;node.replaceWith(n);pull();pick(n)}else block(b)};
}

const dlg=x=>{const g=$('#dlg');g.innerHTML=x;if(!g.open)g.showModal()};
const form=(t,l,b)=>dlg(`<h2>${t}</h2><label class="f">${l}<input type="text" id="u"></label><div class="row" style="margin-top:16px"><button class="b p" data-a="go">${b}</button><button class="b" data-a="close">Hủy</button></div>`);
const go=b=>{S.body=b;save();show()};
const ins=i=>{const x=LIB[i];$('#dlg').close();block(fig(x.n,x.alt,x.cap))};
const A={
 mode(v){if((v==='html')===html)return;if(html){if(!apply())return;html=false}else{pull();html=true}show()},
 hblock(v){htmlDlg(v?HTMLS[v]:'',null)},hedit(){htmlDlg(sel.dataset.raw,sel)},
 mv(v){const g=sel,t=v==='up'?g.previousElementSibling:g.nextElementSibling;if(!t)return;v==='up'?t.before(g):t.after(g);pull();g.scrollIntoView({block:'center'})},
 del(){sel.remove();pick(null);pull();toast('Đã bỏ khỏi bài. Bấm Hoàn tác để lấy lại.')},
 swap(){A.img();A.pick=i=>{const x=LIB[i];Object.assign(sel.dataset,{n:x.n,alt:x.alt,cap:x.cap});paint(sel);pull();$('#dlg').close()}},
 cmd(v){$('#edit').focus();document.execCommand(v,false);pull()},
 h(v){$('#edit').focus();document.execCommand('formatBlock',false,v);pull()},
 undo(){if(hi>0)go(hist[--hi])},redo(){if(hi<hist.length-1)go(hist[++hi])},
 link(){const r=rng;if(!r||r.collapsed){toast('Bôi đen cụm từ cần gắn link trước.');return}form('Gắn đường dẫn','URL','Gắn link');A.go=()=>{const u=$('#u').value.trim();if(!/^(https?:\/\/|\/)/.test(u)){toast('URL cần bắt đầu bằng https:// hoặc /');return}$('#dlg').close();const e=document.createElement('a');e.setAttribute('href',u);e.append(r.extractContents());r.insertNode(e);pull()}},
 img(){A.pick=ins;dlg(`<h2>Chọn ảnh mẫu</h2><div class="grid" style="margin:14px 0">${LIB.map((x,i)=>`<button class="pic" data-a="pick" data-v="${i}"><img src="${src(x.n)}" alt="">${x.n}</button>`).join('')}</div><button class="b" data-a="close">Hủy</button>`)},
 vid(){form('Nhúng video','Link YouTube hoặc Vimeo','Nhúng');A.go=()=>{const u=$('#u').value.trim();if(!/^https:\/\/(www\.|m\.)?(youtube\.com|youtu\.be|vimeo\.com|player\.vimeo\.com)\//.test(u)){toast('Chỉ nhận link YouTube hoặc Vimeo.');return}$('#dlg').close();block(`<div class="video" data-url="${esc(u)}"></div>`)}},
 tbl(){block('<table><tr><th>Tiêu chí</th><th>Nội dung</th></tr><tr><td>Mục 1</td><td>Nhập nội dung</td></tr><tr><td>Mục 2</td><td>Nhập nội dung</td></tr></table>')},
 fmt(){$('#src').value=pretty($('#src').value);paintSrc()},
 save(){if(html){if(!apply())return}else pull();toast('Đã lưu bài.')},
 reset(){dlg('<h2>Đặt lại bài mẫu?</h2><p style="margin:10px 0 18px">Các thay đổi bạn vừa thử sẽ mất.</p><div class="row"><button class="b p" data-a="reset2">Đặt lại</button><button class="b" data-a="close">Hủy</button></div>')},
 reset2(){S={title:H1A,body:BODY};html=false;hist=[];hi=-1;$('#dlg').close();save();show()},
 close(){$('#dlg').close()}
};

/* ---------- sự kiện ---------- */
document.addEventListener('mousedown',e=>{if(e.target.closest('#bar button'))e.preventDefault()});
document.addEventListener('click',e=>{
 if(e.target.closest('#edit')){if(e.target.closest('a'))e.preventDefault();const n=e.target.closest('figure[data-n],.khoi-html,.video');if(n!==sel)pick(n);return}
 const b=e.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset.v);
});
document.addEventListener('selectionchange',()=>{const s=getSelection(),e=$('#edit');if(s.rangeCount&&e.contains(s.anchorNode))rng=s.getRangeAt(0).cloneRange()});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='h1'){S.title=t.value;save()}else if(t.id==='src')paintSrc();else if(t.closest('#edit')){clearTimeout(deb);deb=setTimeout(pull,350)}});
document.addEventListener('keydown',e=>{if(!e.target.closest?.('#edit'))return;if(e.key==='Enter'&&e.target.matches('.khoi-html')){e.preventDefault();pick(e.target);A.hedit()}else if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){e.preventDefault();clearTimeout(deb);pull();e.key.toLowerCase()==='y'||e.shiftKey?A.redo():A.undo()}});
document.addEventListener('paste',e=>{if(!e.target.closest?.('#edit'))return;e.preventDefault();const h=e.clipboardData.getData('text/html');h?document.execCommand('insertHTML',false,clean(h,true).html):document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))});
document.execCommand('defaultParagraphSeparator',false,'p');
const hot=window.claude?.hot;hot?.snapshot?.(()=>{pull();return{S,code:html?$('#src').value:null}});
const boot=x=>{let o=x?.S;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(o?.body)S=o;show();if(x?.code!=null){html=true;show();$('#src').value=x.code;paintSrc()}};
hot?.ready?hot.ready(boot):boot(hot?.data);
}
