/* Khung demo dùng chung: thanh DEMO, ghim ghi chú, nút ẩn ghi chú.
   Mã ghim HTML-xx ứng với dòng 87 "Có tính năng HTML cho văn bản", tab "2.1 Checklist Mới". */
const NOTES={
 'HTML-01':'Tab HTML: xem và sửa mã của cả bài. Bấm lại Soạn thảo thì nội dung cập nhật vào bài.',
 'HTML-02':'Chèn một khối HTML riêng vào giữa bài, phần còn lại vẫn soạn bình thường. Có xem trước, có 3 mẫu: hộp lưu ý, bảng gộp ô, nút đặt lịch.',
 'HTML-03':'Kiểm tra mã khi gõ: thẻ chưa đóng thì báo đúng dòng và chưa cho áp dụng vào bài.',
 'HTML-04':'Lọc mã không an toàn khi áp dụng: script, thuộc tính onclick, iframe lạ bị gỡ. iframe YouTube và Vimeo được giữ.',
 'HTML-05':'Sắp lại mã: xuống dòng và thụt lề lại cho dễ đọc, dùng khi dán mã bị dính thành một dòng dài. Chỉ đổi cách trình bày mã, không đổi nội dung bài.'
};
const PAGES=[['index.html','Mục lục'],['soan-bai.html','1. Soạn bài: HTML cho văn bản']];
window.DEMO_PINS=()=>document.querySelectorAll('.pin').forEach(p=>{const id=p.dataset.id;if(p.textContent)return;p.textContent=id;p.dataset.note=id+': '+(NOTES[id]||'');p.tabIndex=0;p.setAttribute('role','note');p.setAttribute('aria-label',p.dataset.note)});
document.addEventListener('DOMContentLoaded',()=>{
 const b=document.body,cur=b.dataset.page,d=document.createElement('div');d.className='demo-bar';
 d.innerHTML=`<div class="wrap"><b>DEMO</b>${PAGES.map(p=>`<a href="${p[0]}" class="${p[0]===cur?'on':''}">${p[1]}</a>`).join('')}<span>Ghim tím = điểm bổ sung (rê chuột để xem)</span></div>`;b.prepend(d);
 DEMO_PINS();
 if(new URLSearchParams(location.search).get('pins')==='0')b.classList.add('nopins');
 const t=document.createElement('button');t.className='pin-toggle';const lab=()=>t.textContent=b.classList.contains('nopins')?'Hiện ghi chú demo':'Ẩn ghi chú demo';lab();
 t.onclick=()=>{b.classList.toggle('nopins');lab()};b.append(t);
});
