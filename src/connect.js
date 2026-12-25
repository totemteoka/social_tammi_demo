/* ============================================================
   TAMMI CONNECT
   Lớp mở rộng nạp SAU script của file mẫu. Thêm: Trò chuyện / Danh bạ /
   Cuộc gọi, và biến các nút còn là "vỏ" của mẫu thành thao tác thật.
   Dữ liệu lưu ở localStorage, không gửi đi đâu. AI, eKYC, cuộc gọi và
   phản hồi của người khác đều là MÔ PHỎNG.
   ============================================================ */
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').trim();
const pick=a=>a[Math.floor(Math.random()*a.length)];
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const MIN=6e4,HR=36e5,DAY=864e5;

const IC={
 search:'<circle cx="11" cy="11" r="7"/><path d="m19.5 19.5-3.2-3.2"/>',plus:'<path d="M12 5.5v13M5.5 12h13"/>',
 back:'<path d="M14.5 19 8 12l6.5-7"/>',x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
 phone:'<path d="M6.2 3.8h2.6l1.6 4.2-2 1.5a12.5 12.5 0 0 0 6 6l1.5-2 4.2 1.6v2.6a2.2 2.2 0 0 1-2.4 2.2A16.4 16.4 0 0 1 4 6.2a2.2 2.2 0 0 1 2.2-2.4Z"/>',
 video:'<rect x="2.8" y="6" width="12.8" height="12" rx="3.6"/><path d="m15.6 10.6 5.6-3.2v9.2l-5.6-3.2"/>',
 more:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.4"/>',
 smile:'<circle cx="12" cy="12" r="8.8"/><path d="M8.4 14.2c1.8 2.4 5.4 2.4 7.2 0M9 9.6v.2M15 9.6v.2"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
 micoff:'<path d="M3.5 3.5l17 17M9 9v2a3 3 0 0 0 5 2.2M15 10V6a3 3 0 0 0-5.7-1.3M5.5 11.5a6.5 6.5 0 0 0 10.5 5M12 18v3"/>',
 image:'<rect x="3.2" y="4" width="17.6" height="16" rx="4.4"/><circle cx="8.8" cy="9.4" r="1.5"/><path d="m4 17 4.8-4.4 3.4 3 3-2.8 5 4.4"/>',
 grid:'<circle cx="12" cy="12" r="8.8"/><path d="M12 8v8M8 12h8"/>',
 send:'<path d="M21 3 10.5 13.5M21 3l-6.6 18-3.9-7.5L3 9.6 21 3Z"/>',
 pin:'<path d="M12 21s-6.8-5.6-6.8-11a6.8 6.8 0 0 1 13.6 0c0 5.4-6.8 11-6.8 11Z"/><circle cx="12" cy="10" r="2.4"/>',
 user:'<circle cx="12" cy="8.2" r="3.8"/><path d="M4.8 20a7.2 7.2 0 0 1 14.4 0"/>',
 adduser:'<circle cx="10" cy="8.2" r="3.8"/><path d="M3 20a7 7 0 0 1 13-3.6M19 14v6M16 17h6"/>',
 users:'<circle cx="9" cy="8" r="3.4"/><circle cx="17" cy="9.5" r="2.5"/><path d="M3 19a6 6 0 0 1 12 0M16 15.4a4.2 4.2 0 0 1 5 3.6"/>',
 bag:'<path d="M5.4 8h13.2l1 11.2a1.6 1.6 0 0 1-1.6 1.8H6a1.6 1.6 0 0 1-1.6-1.8L5.4 8Z"/><path d="M8.8 10.6V7a3.2 3.2 0 0 1 6.4 0v3.6"/>',
 poll:'<path d="M5 20V11M12 20V4M19 20v-6" stroke-width="3"/>',
 bell:'<path d="M6 10a6 6 0 0 1 12 0c0 4.4 1.6 5.6 1.6 5.6H4.4S6 14.4 6 10Z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
 qr:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><path d="M14 14h3v3h-3zM20.5 14v3.4M14 20.5h6.5"/>',
 shield:'<path d="M12 3 4.8 5.8v5.4c0 4.6 3 8 7.2 9.8 4.2-1.8 7.2-5.2 7.2-9.8V5.8L12 3Z"/><path d="m8.8 12 2.3 2.3 4.2-4.4"/>',
 tune:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
 reply:'<path d="M9.5 6 4 11.2l5.5 5.2v-3.2c5.2 0 8.4 1.4 10.5 4.8-.6-6-4.2-9-10.5-9.2V6Z"/>',
 fwd:'<path d="M14.5 6 20 11.2l-5.5 5.2v-3.2c-5.2 0-8.4 1.4-10.5 4.8.6-6 4.2-9 10.5-9.2V6Z"/>',
 copy:'<rect x="8.5" y="8.5" width="12" height="12" rx="3.4"/><path d="M15.5 5.6A2.4 2.4 0 0 0 13.2 3.5H6A2.5 2.5 0 0 0 3.5 6v7.2a2.4 2.4 0 0 0 2.1 2.3"/>',
 undo:'<path d="M8.5 5 4 9.4l4.5 4.4M4.5 9.4h9a5.4 5.4 0 0 1 0 10.8H8"/>',trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.2a1.6 1.6 0 0 0 1.6 1.3h6.2a1.6 1.6 0 0 0 1.6-1.3L17.5 7"/>',
 flag:'<path d="M5.5 21V4.5s2-1.2 5-.4 5 1.4 8 .2v9.4c-3 1.2-5 .6-8-.2s-5 .4-5 .4"/>',check:'<path d="M5 12.5 9.8 17.3 19 7.5"/>',
 play:'<path d="M8 5.6c0-1 1.1-1.7 2-1.1l8.4 5.5c.8.5.8 1.7 0 2.2L10 17.7c-.9.6-2-.1-2-1.1V5.6Z" fill="currentColor" stroke="none"/>',
 pause:'<path d="M9 6v12M15 6v12" stroke-width="3.2"/>',hide:'<path d="M3 3l18 18M10.6 6.3A9.6 9.6 0 0 1 12 6c6 0 9 6 9 6a15 15 0 0 1-3 3.8M6.2 8.2A15 15 0 0 0 3 12s3 6 9 6c1.3 0 2.4-.3 3.4-.7"/>',
 info:'<circle cx="12" cy="12" r="8.8"/><path d="M12 11.4v5M12 7.6v.2"/>',speaker:'<path d="M4 9.5v5h3.4l4.6 4V5.5l-4.6 4H4ZM15.5 9a4.2 4.2 0 0 1 0 6M18 6.4a8 8 0 0 1 0 11.2"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="3.6"/><circle cx="8.6" cy="10.8" r="1.9"/><path d="M5.6 16a3.1 3.1 0 0 1 6 0M14.4 10h3.6M14.4 13.6h3.6"/>'
};
const I=(n,s)=>`<svg width="${s||20}" height="${s||20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const BLUE_TICK=`<span class="cx-tick" title="Đã xác thực">${TICK.replace('#EE0033','currentColor')}</span>`;
const RED_TICK=TICK;

/* ============ NGƯỜI DÙNG ============ */
Object.assign(AV,{
 mami:{bg1:'#FFF0D2',bg2:'#FFC9A8',skin:'#F6CBA8',skinD:'#E0A97F',hair:'#3A3030',hairD:'#1A1414',shirt:'#C084FC',shirtD:'#7E22CE',long:1,glass:1},
 bopa:{bg1:'#DDE9F7',bg2:'#A9C3E6',skin:'#EEBE95',skinD:'#D69C6E',hair:'#6B6B70',hairD:'#3E3E44',shirt:'#64748B',shirtD:'#334155',glass:1},
 phuong:{bg1:'#D7F6E6',bg2:'#9FE3CF',skin:'#FFE0CC',skinD:'#F0BC9E',hair:'#4A3328',hairD:'#241812',shirt:'#14B8A6',shirtD:'#0F766E',long:1},
 khoa:{bg1:'#E4E7FF',bg2:'#B0B8FF',skin:'#F3C9A3',skinD:'#DDA678',hair:'#1F1A15',hairD:'#0B0907',shirt:'#6366F1',shirtD:'#3730A3'},
 huy:{bg1:'#FFE3D6',bg2:'#FFB795',skin:'#F6CBA8',skinD:'#E0A97F',hair:'#2A2119',hairD:'#100C08',shirt:'#F59E0B',shirtD:'#B45309',glass:1},
 unk:{bg1:'#ECEEF1',bg2:'#CDD2D9',skin:'#D9DDE3',skinD:'#BFC5CD',hair:'#8B929C',hairD:'#6B727C',shirt:'#A3AAB4',shirtD:'#7C838D'}
});
AVP.vstore=uns('photo-1441986300917-64674bd600d8',200,200);
AVP.ward=uns('photo-1524758631624-e2822e304c36',200,200);
const P={
 me:{n:'Nguyễn Quỳnh Anh'},thuha:{n:'Thu Hà',on:1},minhduc:{n:'Minh Đức',on:1,v:1},baongoc:{n:'Bảo Ngọc'},haanh:{n:'Hà Anh',on:1},
 tuankiet:{n:'Tuấn Kiệt'},mami:{n:'Mẹ',on:1},bopa:{n:'Bố'},phuong:{n:'Lan Phương',on:1},khoa:{n:'Đăng Khoa'},huy:{n:'Gia Huy'},unk:{n:'0987 xxx 214'},
 vstore:{n:'Viettel Store',oa:1},pqtravel:{n:'Phú Quốc Travel',oa:1,k:'phuquoc'},nbtravel:{n:'Ninh Bình Travel',oa:1,k:'ninhbinh'},ward:{n:'Phường Bình An',oa:1}
};
const FRIENDS0=['thuha','minhduc','baongoc','haanh','tuankiet','mami','bopa'];
/* những người mẫu chỉ hiện "toast" nay có trang cá nhân thật */
Object.assign(PEOPLE,{
 baongoc:{n:'Bảo Ngọc',av:'baongoc',h:'@baongoc.daily · Hà Nội',f:'18,2K',v:0,badge:'⭐ Hội viên Bạc',cover:uns('photo-1493809842364-78817add7ffb',900,460,80),bio:'🛋️ Góc nhà nhỏ, sách và cà phê. Ghi lại những ngày bình thường.'},
 haanh:{n:'Hà Anh',av:'haanh',h:'@haanh · Đà Lạt',f:'9,4K',v:0,badge:'⭐ Hội viên Bạc',cover:uns('photo-1470071459604-3b5ec3a7fe05',900,460,80),bio:'🎬 Quay phim bằng điện thoại, hát acoustic tối thứ bảy.'},
 tuankiet:{n:'Tuấn Kiệt',av:'tuankiet',h:'@tuankiet.moto · Hà Giang',f:'6,1K',v:0,badge:'⭐ Thành viên',cover:uns('photo-1583417319070-4a69db38a482',900,460,80),bio:'🏍️ Phượt cuối tuần, sửa xe ngày thường.'}
});
ACCOUNTS.forEach(a=>{if(!a.go&&PEOPLE[a.k]&&PEOPLE[a.k].n===a.n)a.go=a.k;});

/* ============ TRẠNG THÁI ============ */
const KEY='tammi-connect-1';
function seed0(){
  const now=Date.now(),t=(ms)=>now-ms;
  const m=(f,x,ago,o)=>Object.assign({id:nid(),f,k:'text',x,t:t(ago)},o);
  return {
   convs:[
    {id:'mami',type:'dm',who:'mami',un:1,pin:1,streak:128,msgs:[
      m('me','Con tới công ty rồi mẹ nhé',26*HR),m('mami','Ừ, trưa nhớ ăn cơm đầy đủ nghe con',25.8*HR),
      m('me',null,25.7*HR,{k:'stk',s:'cat-happy'}),m('mami','Cuối tuần này có về ăn cơm không con?',9*MIN)]},
    {id:'g-pq',type:'group',name:'Phú Quốc tháng 4 🏝️',mem:['me','thuha','minhduc','haanh','tuankiet'],un:3,pin:1,pinMsg:'Vé máy bay chốt trước thứ Sáu nhé mọi người',msgs:[
      m('minhduc',null,28*HR,{k:'sys',x:'Minh Đức đã tạo nhóm và thêm 4 người'}),
      m('minhduc','Mình gom lịch trình 4N3Đ rồi, mọi người xem qua nhé',27*HR),
      m('minhduc',null,26.9*HR,{k:'post',title:'Lịch tàu ra Hòn Thơm tháng này đã cập nhật',by:'Phú Quốc Travel',img:uns('photo-1519046904884-53103b34b206',500,300),act:['oa','phuquoc']}),
      m('thuha','Hải sản để mình lo, mình có list quán ăn thật nói thật 😎',26.5*HR,{re:{'❤️':3}}),
      m('minhduc',null,52*MIN,{k:'poll',q:'Chốt ngày đi nhé?',o:[{x:'10/4 – 13/4',v:['minhduc','thuha']},{x:'17/4 – 20/4',v:['haanh']},{x:'Cuối tháng 4',v:[]}]}),
      m('haanh','Mình xin được nghỉ từ 17/4 thôi 🥲',40*MIN),m('tuankiet','Ngày nào cũng được, miễn có biển',31*MIN)]},
    {id:'thuha',type:'dm',who:'thuha',un:2,streak:46,msgs:[
      m('me','Quán bún chả hôm qua bà review ở đâu đấy?',3*HR),m('thuha','Ngõ gần Cầu Giấy á, 45k một suất',2.9*HR),
      m('thuha',null,2.88*HR,{k:'img',src:uns('photo-1555126634-323283e090fa',600,600)}),
      m('me','Nhìn đói quá 😭',2.8*HR,{re:{'😆':1}}),m('thuha',null,24*MIN,{k:'voice',d:9}),m('thuha','Trưa mai đi luôn không?',23*MIN)]},
    {id:'vstore',type:'oa',who:'vstore',un:1,msgs:[
      m('vstore','Chào Quỳnh Anh, cảm ơn bạn đã quan tâm Viettel Store. Bạn cần hỗ trợ gì hôm nay?',30*HR),
      m('vstore','Ưu đãi hội viên Thân Thiết: giảm thêm 15% cho Tammi Buds Pro đến hết Chủ nhật.',2*HR),m('vstore',null,1.99*HR,{k:'prod',p:'buds'})]},
    {id:'minhduc',type:'dm',who:'minhduc',un:0,streak:12,msgs:[
      m('minhduc','Ảnh Tà Xùa mình gửi bản gốc nhé',30*HR),m('minhduc',null,29.9*HR,{k:'img',src:uns('photo-1464822759023-fed622ff2c3b',700,520)}),m('me','Đỉnh quá, cảm ơn Đức nha!',29*HR,{re:{'❤️':1}})]},
    {id:'g-home',type:'group',name:'Cả nhà mình 🏡',mem:['me','mami','bopa'],un:0,msgs:[
      m('bopa','Bố mới trồng thêm mấy chậu lan',2*DAY),m('mami','Ông ấy khoe cả tuần nay rồi đấy',1.98*DAY,{re:{'😆':2}}),m('me','Đẹp mà bố, cuối tuần con về xem',1.9*DAY)]},
    {id:'ward',type:'oa',who:'ward',un:0,msgs:[
      m('ward','Thông báo: Điểm hỗ trợ dịch vụ công trực tuyến mở cửa 8h–11h30 sáng thứ Bảy tại nhà văn hoá phường. Bà con mang theo giấy tờ gốc.',2.2*DAY)]},
    {id:'baongoc',type:'dm',who:'baongoc',un:0,msgs:[m('baongoc','Cái đèn góc nhà mình mua ở Tammi Home đó',3*DAY),m('baongoc',null,2.99*DAY,{k:'prod',p:'lamp'}),m('me','Chốt luôn 😍',2.98*DAY)]},
    {id:'unk',type:'stranger',who:'unk',un:1,msgs:[
      m('unk','Chúc mừng bạn trúng thưởng xe máy! Vui lòng chuyển phí hồ sơ 500.000đ và gửi mã OTP để nhận giải.',5*HR)]}
   ],
   friends:FRIENDS0.slice(),oas:['vstore','pqtravel','ward'],
   reqs:[{k:'phuong',w:'Bạn chung: Thu Hà, Hà Anh'},{k:'khoa',w:'Từ nhóm Phú Quốc tháng 4'}],
   calls:[{k:'mami',vid:1,out:0,d:734,t:t(27*HR)},{k:'thuha',vid:0,out:0,miss:1,t:t(29*HR)},{k:'minhduc',vid:0,out:1,d:182,t:t(3*DAY)}],
   kyc:0,like:['Du lịch','Đồ ăn'],mute:[],area:'Hà Nội',age:'25–32',posts:[],
   cases:[{id:'KN-20418',me:1,x:'Bài “Pass lại balo phượt” của bạn bị giảm hiển thị',why:'Thiếu giá bán và thông tin người bán',st:1,t:t(20*HR)}],
   pts:0,incoming:0
  };
}
let S;
try{S=JSON.parse(localStorage.getItem(KEY));}catch(e){}
if(!S||!S.convs)S=seed0();
let saveWarned=false;
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(S));}
  catch(e){if(!saveWarned){saveWarned=true;toast('Bộ nhớ trình duyệt đã đầy, nội dung mới sẽ mất khi tải lại');}}
}
function resetDemo(){localStorage.removeItem(KEY);location.reload();}

const conv=id=>S.convs.find(c=>c.id===id);
const cName=c=>c.type==='group'?c.name:P[c.who].n;
const isOA=k=>P[k]&&P[k].oa;
function avHTML(k,dot){return `<div class="cx-av ${isOA(k)?'oa':''}"><div class="av" data-av="${k}"></div>${dot&&P[k]&&P[k].on?'<div class="dot"></div>':''}</div>`;}
function cAv(c,dot){
  if(c.type!=='group')return avHTML(c.who,dot);
  const m=c.mem.filter(k=>k!=='me').concat('me').slice(0,4);while(m.length<4)m.push(m[0]);
  return `<div class="cx-av grp">${m.map(k=>`<div class="av" data-av="${k}"></div>`).join('')}</div>`;
}
function ago(t){
  const d=Date.now()-t;
  if(d<MIN)return 'Vừa xong';if(d<HR)return Math.floor(d/MIN)+' phút';if(d<DAY)return Math.floor(d/HR)+' giờ';
  if(d<7*DAY)return Math.floor(d/DAY)+' ngày';const x=new Date(t);return x.getDate()+'/'+(x.getMonth()+1);
}
const hm=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
function dayLab(t){const a=new Date(t).setHours(0,0,0,0),b=new Date().setHours(0,0,0,0),d=Math.round((b-a)/DAY);
  return d===0?'Hôm nay':d===1?'Hôm qua':new Date(t).toLocaleDateString('vi-VN');}
function brief(m){
  if(!m)return 'Bắt đầu trò chuyện';if(m.rc)return 'Tin nhắn đã được thu hồi';
  return {text:m.x,img:'[Hình ảnh]',stk:'[Nhãn dán]',voice:'[Tin nhắn thoại]',loc:'[Vị trí]',card:'[Danh thiếp] '+(P[m.c]||{}).n,
    post:'[Chia sẻ] '+m.title,prod:'[Sản phẩm] '+((SHOP[m.p]||{}).t||''),poll:'[Bình chọn] '+m.q,order:'[Đơn hàng] '+m.no,
    call:m.vid?'[Cuộc gọi video]':'[Cuộc gọi thoại]',sys:m.x}[m.k]||'';
}

/* ============ DOM ============ */
const tabbar=document.querySelector('.tabbar');
tabbar.insertAdjacentHTML('beforebegin',`
<div class="view hide" id="v-chat">
  <div class="cx-top">
    <div class="cx-row"><b class="cx-h1">Trò chuyện</b><div class="cx-gap"></div>
      <button class="cx-ic" onclick="openMyQR()" aria-label="Mã QR của tôi">${I('qr')}</button>
      <button class="cx-ic" onclick="openSheet('sh-cxnew')" aria-label="Tạo mới">${I('plus')}</button></div>
    <div class="cx-find">${I('search',17)}<input id="cxQ" placeholder="Tìm bạn bè, nhóm, tin nhắn" oninput="paintHub()" aria-label="Tìm kiếm"></div>
    <div class="cx-seg" id="cxSeg"></div>
  </div>
  <div id="cxBody"></div><div class="pad-bot"></div>
</div>
<div class="view hide" id="v-room">
  <div class="rm-top" id="rmTop"></div><div id="rmNote"></div>
  <div class="rm-list" id="rmList"></div><div class="rm-sug" id="rmSug"></div><div id="rmRp"></div>
  <div class="rm-bar" id="rmBar">
    <button class="cx-ic" onclick="rmPanel('stk')" aria-label="Nhãn dán">${I('smile',23)}</button>
    <textarea id="rmIn" rows="1" placeholder="Tin nhắn" aria-label="Nhập tin nhắn"></textarea>
    <button class="cx-ic" id="rmMic" onclick="rmPanel('mic')" aria-label="Ghi âm">${I('mic',22)}</button>
    <button class="cx-ic" id="rmPic" onclick="$('rmFile').click()" aria-label="Gửi ảnh">${I('image',22)}</button>
    <button class="cx-ic" id="rmMore" onclick="rmPanel('more')" aria-label="Tiện ích khác">${I('grid',22)}</button>
    <button class="cx-ic send" id="rmSend" onclick="rmSendText()" aria-label="Gửi" style="display:none">${I('send',23)}</button>
    <input type="file" id="rmFile" accept="image/*" hidden>
  </div>
  <div class="rm-pan" id="rmPan" style="display:none"></div>
</div>`);
const sheet=(id,title,h)=>`<div class="sheet" id="${id}" ${h?`style="height:${h}"`:''}><div class="grab" onclick="closeAll()"></div>
  <div class="sh-h"><b id="${id}-t">${title}</b><div class="sh-x" onclick="closeAll()">${ICONS['%X%']}</div></div><div class="sh-body cx-p" id="${id}-b"></div></div>`;
$('toast').insertAdjacentHTML('beforebegin',
  sheet('sh-cxnew','Tạo mới')+sheet('sh-cxmsg','Tin nhắn')+sheet('sh-cxsend','Gửi tới','74%')+sheet('sh-cxgrp','Tạo nhóm','84%')+
  sheet('sh-cxadd','Thêm bạn')+sheet('sh-cxgen','')+
  `<div class="cx-call" id="cxCall" role="dialog" aria-label="Cuộc gọi"></div><div class="cx-ban" id="cxBan" role="status"></div>`);
const vChat=$('v-chat'),vRoom=$('v-room');
const opt=(ic,t,fn,o)=>`<div class="opt ${o&&o.dg?'dg':''}" style="padding-left:0;padding-right:0" onclick="${fn}"><div class="ab-ic" style="color:var(--red)">${I(ic,18)}</div><div>${t}${o&&o.s?`<small>${o.s}</small>`:''}</div></div>`;
/* tờ dùng chung cho mọi nội dung ngắn */
function gen(title,html,h){
  $('sh-cxgen-t').textContent=title;$('sh-cxgen-b').innerHTML=html;$('sh-cxgen').style.height=h||'';
  openSheet('sh-cxgen');$('sh-cxgen-b').scrollTop=0;paintAvatars($('sh-cxgen'));
}
$('sh-cxnew-b').innerHTML=
  opt('adduser','Thêm bạn','openAdd()',{s:'Bằng số điện thoại hoặc mã QR'})+opt('users','Tạo nhóm','openGrp()',{s:'Trò chuyện, bình chọn, gọi nhóm'})+
  opt('qr','Mã QR của tôi','openMyQR()')+opt('image','Đăng bài viết',"closeAll();cxHome();openComposer()");

/* ============ ĐIỀU HƯỚNG ============ */
const curView=()=>[...SCR.querySelectorAll(':scope>.view')].find(v=>!v.classList.contains('hide'))||vFeed;
function markTab(n){[...tabbar.children].forEach(t=>t.classList.toggle('on',t.querySelector('small').textContent===n));}
function swap(from,to){from.classList.add('hide','back');to.classList.remove('hide','back');}
const snap=()=>({v:curView(),imm:SCR.classList.contains('immersive'),lt:sbar.classList.contains('light')});
function restore(r){
  const c=curView();if(c!==r.v)swap(c,r.v);
  SCR.classList.toggle('immersive',r.imm);sbar.classList.toggle('light',r.lt);
  if(r.v===vChat){markTab('Trò chuyện');paintHub();}else if(r.v!==vRoom)markTab('MXH');
  if(r.v===vRoom)paintRoom();
}
let cxRet=null,room=null,roomRet=null;
/* mở một màn của mẫu từ khung chat, khi đóng sẽ quay lại đúng khung chat */
function jump(fn){
  closeAll();const r=snap();
  if(r.v===vChat||r.v===vRoom){cxRet=r;swap(r.v,vFeed);SCR.classList.remove('immersive');sbar.classList.remove('light');markTab('MXH');}
  fn();
}
const O={};
['back','closePost','closeShop','closeOA','closeLive','closeReels','closeTopic','closeGRes'].forEach(n=>{
  O[n]=window[n];
  window[n]=function(){
    const mine=n==='back'?[vChat,vRoom].filter(v=>!v.classList.contains('hide')):[];
    O[n].apply(this,arguments);
    mine.forEach(v=>v.classList.add('hide'));
    if(cxRet&&curView()===vFeed){const r=cxRet;cxRet=null;restore(r);}
  };
});
function cxHome(){
  endCall(true);cxRet=roomRet=null;room=null;resetOverlays();clearTimeout(SV.timer);SV.timer=null;$('cxBan').classList.remove('on');
  SCR.querySelectorAll(':scope>.view').forEach(v=>v.classList.add('hide'));
  O.back();vFeed.classList.remove('hide','back');vFeed.scrollTop=0;markTab('MXH');
}
window.tabPick=function(el,n){
  if(n==='Trò chuyện')return openHub();
  if(n==='MXH'){if(curView()===vFeed)vFeed.scrollTop=0;else cxHome();return;}
  toast(n+' thuộc app My Viettel, ngoài phạm vi demo');
};
window.closeLB=function(){$('lb').classList.remove('on');if(!vProf.classList.contains('hide'))onProfScroll();else sbar.classList.toggle('light',!vPlay.classList.contains('hide')||!vReels.classList.contains('hide'));};

/* ============ HUB ============ */
let hubTab='msg',hubChip='all';
function openHub(tab){
  if(tab)hubTab=tab;
  if(curView()!==vChat){cxHome();swap(vFeed,vChat);}
  $('cxQ').value='';markTab('Trò chuyện');vChat.scrollTop=0;paintHub();
}
function badge(){
  const n=S.convs.reduce((a,c)=>a+(c.mute?0:c.un),0);
  const tb=[...tabbar.children].find(t=>t.querySelector('small').textContent==='Trò chuyện');
  let b=tb.querySelector('.cx-n');
  if(!b){b=document.createElement('span');b.className='cx-n';tb.appendChild(b);}
  b.textContent=n>99?'99+':n;b.style.display=n?'':'none';return n;
}
const lastT=c=>c.msgs.length?c.msgs[c.msgs.length-1].t:0;
function cRow(c){
  const l=c.msgs[c.msgs.length-1],g=c.type==='group';
  const who=l&&l.k!=='sys'?(l.f==='me'?'Bạn: ':g?P[l.f].n.split(' ').pop()+': ':''):'';
  return `<div class="cx-c ${c.un?'un':''} ${c.pin?'pin':''}" onclick="openRoom('${c.id}')" oncontextmenu="event.preventDefault();convMenu('${c.id}')">
    ${cAv(c,1)}<div class="cx-cb"><div class="cx-cn"><span>${esc(cName(c))}</span>${c.type==='oa'?BLUE_TICK:''}${c.type==='stranger'?'<span class="cx-lab warn">Người lạ</span>':''}${c.streak?`<span class="cx-fire">🔥${c.streak}</span>`:''}</div>
    <div class="cx-cl">${esc(who+brief(l))}</div></div>
    <div class="cx-cr"><span>${l?ago(l.t):''}</span>${c.un?`<span class="cx-un ${c.mute?'mute':''}">${c.un}</span>`:c.pin?`<span title="Đã ghim">📌</span>`:c.mute?'<span title="Đã tắt thông báo">🔕</span>':'<span>&nbsp;</span>'}</div></div>`;
}
const pRow=(k,sub,right,fn)=>`<div class="cx-c" onclick="${fn||`openDM('${k}')`}">${avHTML(k,1)}<div class="cx-cb"><div class="cx-cn"><span>${esc(P[k].n)}</span>${isOA(k)?BLUE_TICK:''}</div>${sub?`<div class="cx-cl">${sub}</div>`:''}</div>${right||''}</div>`;
const callBtns=k=>`<button class="cx-ic bare" onclick="event.stopPropagation();startCall('${k}',0)" aria-label="Gọi thoại">${I('phone')}</button><button class="cx-ic bare" onclick="event.stopPropagation();startCall('${k}',1)" aria-label="Gọi video">${I('video')}</button>`;
function paintHub(){
  const un=badge(),q=norm($('cxQ').value.trim());
  $('cxSeg').innerHTML=[['msg','Tin nhắn',un],['ppl','Danh bạ',S.reqs.length],['call','Cuộc gọi',0]].map(([k,l,n])=>
    `<button class="${hubTab===k?'on':''}" onclick="hubTab='${k}';paintHub()">${l}${n?`<i>${n}</i>`:''}</button>`).join('');
  const box=$('cxBody');let h='';
  if(q){
    const cs=S.convs.filter(c=>norm(cName(c)).includes(q)),fr=S.friends.concat(S.oas).filter(k=>norm(P[k].n).includes(q)&&!cs.some(c=>c.who===k));
    const ms=[];S.convs.forEach(c=>c.msgs.forEach(m=>{if(m.k==='text'&&!m.rc&&norm(m.x).includes(q))ms.push([c,m]);}));
    if(cs.length)h+='<div class="cx-sec">Cuộc trò chuyện</div>'+cs.map(cRow).join('');
    if(fr.length)h+='<div class="cx-sec">Liên hệ</div>'+fr.map(k=>pRow(k)).join('');
    if(ms.length)h+=`<div class="cx-sec">Tin nhắn (${ms.length})</div>`+ms.slice(-20).reverse().map(([c,m])=>`<div class="cx-c" onclick="openRoom('${c.id}','${m.id}')">${cAv(c)}<div class="cx-cb"><div class="cx-cn"><span>${esc(cName(c))}</span></div><div class="cx-cl">${esc(m.x)}</div></div><div class="cx-cr">${ago(m.t)}</div></div>`).join('');
    if(!h)h='<div class="cx-none"><b>Không tìm thấy kết quả</b>Thử tên khác hoặc một từ trong tin nhắn.</div>';
  }else if(hubTab==='msg'){
    const f={all:()=>1,un:c=>c.un,grp:c=>c.type==='group',oa:c=>c.type==='oa',str:c=>c.type==='stranger'};
    h='<div class="cx-chips">'+[['all','Tất cả'],['un','Chưa đọc'],['grp','Nhóm'],['oa','OA'],['str','Người lạ']].map(([k,l])=>`<button class="chip ${hubChip===k?'on':''}" onclick="hubChip='${k}';paintHub()">${l}</button>`).join('')+'</div>';
    const l=S.convs.filter(f[hubChip]).sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||lastT(b)-lastT(a));
    h+=l.length?l.map(cRow).join(''):'<div class="cx-none"><b>Chưa có cuộc trò chuyện nào</b>Mở Danh bạ để nhắn cho bạn bè.</div>';
  }else if(hubTab==='ppl'){
    if(S.reqs.length)h+=`<div class="cx-sec">Lời mời kết bạn (${S.reqs.length})</div>`+S.reqs.map(r=>`<div class="cx-req"><div class="cx-c">${avHTML(r.k)}<div class="cx-cb"><div class="cx-cn"><span>${P[r.k].n}</span></div><div class="cx-cl">${r.w}</div></div></div>
      <div class="cx-2"><button class="cx-btn" onclick="reqAns('${r.k}',0)">Từ chối</button><button class="cx-btn p" onclick="reqAns('${r.k}',1)">Đồng ý</button></div></div>`).join('');
    h+=pRowBtn('adduser','Thêm bạn bằng số điện thoại','openAdd()')+pRowBtn('users','Tạo nhóm mới','openGrp()');
    h+=`<div class="cx-sec">Bạn bè (${S.friends.length})</div>`+S.friends.slice().sort((a,b)=>P[a].n.split(' ').pop().localeCompare(P[b].n.split(' ').pop(),'vi')).map(k=>pRow(k,P[k].on?'Đang hoạt động':'',callBtns(k))).join('');
    h+=`<div class="cx-sec">Official Account đang quan tâm (${S.oas.length})</div>`+S.oas.map(k=>pRow(k,k==='ward'?'Cơ quan nhà nước':'Doanh nghiệp đã xác thực')).join('');
  }else{
    h=S.calls.length?S.calls.slice().sort((a,b)=>b.t-a.t).map(c=>{const g=conv(c.k),n=P[c.k]?P[c.k].n:g?cName(g):'';
      return `<div class="cx-c" onclick="startCall('${c.k}',${c.vid})">${P[c.k]?avHTML(c.k):cAv(g)}<div class="cx-cb"><div class="cx-cn"><span class="${c.miss?'cx-miss':''}">${esc(n)}</span></div><div class="cx-cl">${c.miss?'Cuộc gọi nhỡ':c.out?'Gọi đi':'Gọi đến'}${c.d?', '+mmss(c.d):''} · ${ago(c.t)}</div></div>${I(c.vid?'video':'phone')}</div>`;}).join(''):'<div class="cx-none"><b>Chưa có cuộc gọi</b>Các cuộc gọi thoại và video sẽ hiện ở đây.</div>';
  }
  box.innerHTML=h;paintAvatars(box);
}
const pRowBtn=(ic,t,fn)=>`<div class="cx-c" onclick="${fn}"><div class="cx-ic" style="width:52px;height:52px;border-radius:50%;background:var(--soft);color:var(--red)">${I(ic,22)}</div><div class="cx-cb"><div class="cx-cn">${t}</div></div></div>`;
function convMenu(id){
  const c=conv(id);
  gen(cName(c),opt('pin',c.pin?'Bỏ ghim':'Ghim lên đầu',`convSet('${id}','pin')`)+opt('bell',c.mute?'Bật thông báo':'Tắt thông báo',`convSet('${id}','mute')`)+
    opt('check',c.un?'Đánh dấu đã đọc':'Đánh dấu chưa đọc',`convSet('${id}','un')`)+opt('trash','Xoá cuộc trò chuyện',`convDel('${id}')`,{dg:1,s:'Chỉ xoá ở phía bạn'}));
}
function convSet(id,k){const c=conv(id);c[k]=c[k]?0:1;save();closeAll();paintHub();if(room===id)paintRoom();}
function convDel(id){S.convs=S.convs.filter(c=>c.id!==id);save();closeAll();if(room===id)closeRoom();paintHub();toast('Đã xoá cuộc trò chuyện');}
function reqAns(k,ok){
  S.reqs=S.reqs.filter(r=>r.k!==k);
  if(ok){S.friends.push(k);const c=dmOf(k);c.msgs.push({id:nid(),f:'me',k:'sys',x:'Bạn và '+P[k].n+' đã trở thành bạn bè',t:Date.now()});toast('Đã kết bạn với '+P[k].n);}
  save();paintHub();
}
function dmOf(k){
  let c=conv(k);
  if(!c){c={id:k,type:isOA(k)?'oa':'dm',who:k,un:0,msgs:[]};S.convs.push(c);
    if(isOA(k)){c.msgs.push({id:nid(),f:k,k:'text',x:'Chào bạn, '+P[k].n+' có thể giúp gì cho bạn?',t:Date.now()});if(!S.oas.includes(k))S.oas.push(k);}}
  return c;
}
function openDM(k){dmOf(k);save();openRoom(k);}
/* thêm bạn */
function openAdd(){
  $('sh-cxadd-b').innerHTML=`<p>Nhập số điện thoại để tìm người dùng Tammi. Đây là dữ liệu mẫu, số nào đủ 10 chữ số cũng cho ra một kết quả.</p>
    <input class="cx-in" id="adQ" inputmode="numeric" maxlength="10" placeholder="Số điện thoại" aria-label="Số điện thoại" onkeydown="if(event.key==='Enter')doAdd()"><button class="cx-btn p cx-full" onclick="doAdd()">Tìm</button><div id="adR"></div>`;
  openSheet('sh-cxadd');
}
function doAdd(){
  const v=$('adQ').value.replace(/\D/g,'');
  if(!/^0\d{9}$/.test(v)){$('adR').innerHTML='<p style="margin:14px 0 0;color:var(--red)">Số điện thoại cần đủ 10 chữ số và bắt đầu bằng 0.</p>';return;}
  const f=S.friends.includes('huy');
  $('adR').innerHTML=`<div class="cx-req" style="margin:16px 0 0">${pRow('huy','Đã định danh',`<button class="cx-btn sm ${f?'':'p'}" onclick="event.stopPropagation();addHuy(this)">${f?'Nhắn tin':'Kết bạn'}</button>`,'void 0')}</div>`;
  paintAvatars($('adR'));
}
function addHuy(b){
  if(S.friends.includes('huy')){closeAll();openDM('huy');return;}
  b.disabled=true;b.textContent='Đã gửi';
  setTimeout(()=>{if(S.friends.includes('huy'))return;S.friends.push('huy');const c=dmOf('huy');c.un=1;c.msgs.push({id:nid(),f:'huy',k:'text',x:'Chào Quỳnh Anh, mình là Huy đây! Lâu rồi không gặp 👋',t:Date.now()});save();refresh();banner(c);},2200);
}
/* tạo nhóm */
let gSel=[];
function openGrp(){
  gSel=[];
  $('sh-cxgrp-b').innerHTML=`<input class="cx-in" id="gN" maxlength="40" placeholder="Tên nhóm" aria-label="Tên nhóm"><h4>Chọn thành viên</h4>
   ${S.friends.map(k=>`<div class="cx-pick" onclick="gTog('${k}',this)">${avHTML(k)}<div>${P[k].n}</div><div class="ck">${I('check',14)}</div></div>`).join('')}
   <button class="cx-btn p cx-full" id="gGo" disabled onclick="mkGrp()">Chọn ít nhất 2 người</button>`;
  openSheet('sh-cxgrp');paintAvatars($('sh-cxgrp'));
}
function gTog(k,el){const i=gSel.indexOf(k);i<0?gSel.push(k):gSel.splice(i,1);el.classList.toggle('on',i<0);const b=$('gGo');b.disabled=gSel.length<2;b.textContent=gSel.length<2?'Chọn ít nhất 2 người':`Tạo nhóm (${gSel.length+1})`;}
function mkGrp(){
  const c={id:'g-'+nid(),type:'group',name:$('gN').value.trim()||gSel.map(k=>P[k].n.split(' ').pop()).join(', '),mem:['me',...gSel],un:0,msgs:[{id:nid(),f:'me',k:'sys',x:`Bạn đã tạo nhóm và thêm ${gSel.length} người`,t:Date.now()}]};
  S.convs.push(c);save();closeAll();openRoom(c.id);
}
/* QR minh hoạ */
function qrSVG(){
  let s='',r=7;const n=25,on=(x,y)=>{r=(r*1103515245+12345+x*7+y*13)&0x7fffffff;return (r>>8)%2;};
  const f=(x,y)=>(x<8&&y<8)||(x>n-9&&y<8)||(x<8&&y>n-9)||(x>8&&x<16&&y>8&&y<16);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!f(x,y)&&on(x,y))s+=`<rect x="${x}" y="${y}" width="1" height="1" rx=".3"/>`;
  [[0,0],[n-7,0],[0,n-7]].forEach(([x,y])=>s+=`<rect x="${x+.5}" y="${y+.5}" width="6" height="6" rx="1.6" fill="none" stroke="#0F1115"/><rect x="${x+2}" y="${y+2}" width="3" height="3" rx=".8"/>`);
  return `<svg viewBox="0 0 ${n} ${n}" fill="#0F1115">${s}<circle cx="12.5" cy="12.5" r="3" fill="#EE0033"/></svg>`;
}
function openMyQR(){gen('Mã QR của tôi',`<div class="cx-ct"><div class="cx-qr">${qrSVG()}</div><b>Nguyễn Quỳnh Anh</b><p style="margin-top:6px">Bạn bè quét mã này để kết bạn. Mã trong demo chỉ để minh hoạ.</p></div>`);}

/* ============ PHÒNG CHAT ============ */
let rp=null,pan=null,unTyp={},recT=null,recS=0,playing=null;
function openRoom(id,hit){
  if(!vSView.classList.contains('hide'))closeStoryView();
  if(!vPlay.classList.contains('hide'))O.closeLive();
  const c=conv(id);if(!c)return;
  closeAll();$('cxBan').classList.remove('on');
  const s=snap();if(s.v!==vRoom){roomRet=s;swap(s.v,vRoom);}
  room=id;rp=null;rmPanel(null);$('rmIn').value='';rmGrow();c.un=0;save();badge();
  SCR.classList.add('immersive');sbar.classList.remove('light');
  paintRoom();
  if(hit){const el=vRoom.querySelector(`[data-m="${hit}"]`);if(el){el.scrollIntoView({block:'center'});const b=el.querySelector('.bb');if(b){b.style.outline='2px solid var(--red)';setTimeout(()=>b.style.outline='',1600);}}}
}
function closeRoom(){
  clearInterval(recT);room=null;const r=roomRet||{v:vChat,imm:false,lt:false};roomRet=null;
  if(r.v===vRoom)r.v=vChat;restore(r);
}
const OA_MENU={vstore:['Ưu đãi hôm nay','Theo dõi đơn hàng','Gặp tư vấn viên'],pqtravel:['Lịch tàu','Gợi ý lịch trình','Ăn gì ở đảo'],nbtravel:['Giá vé Tràng An','Gợi ý lịch trình'],ward:['Lịch làm việc','Thủ tục cư trú','Phản ánh hiện trường']};
function paintRoom(){
  const c=conv(room);if(!c)return;
  const o=c.type==='oa',g=c.type==='group',st=c.type==='stranger';
  $('rmTop').innerHTML=`<button class="cx-ic bare" onclick="closeRoom()" aria-label="Quay lại">${I('back',22)}</button>${cAv(c,1)}
    <div class="rm-id" onclick="roomInfo()"><b><span>${esc(cName(c))}</span>${o?BLUE_TICK:''}</b><small>${g?c.mem.length+' thành viên':o?'Tài khoản đã xác thực':st?'Chưa kết bạn':P[c.who].on?'Đang hoạt động':'Hoạt động 2 giờ trước'}</small></div>
    ${o||st?'':callBtns(c.id)}<button class="cx-ic bare" onclick="roomInfo()" aria-label="Tuỳ chọn">${I('more')}</button>`;
  $('rmNote').innerHTML=st?`<div class="rm-note">${I('shield',20)}<div><b>Tin nhắn có dấu hiệu lừa đảo.</b> Tammi không bao giờ yêu cầu mã OTP hay chuyển phí nhận thưởng.
      <div class="cx-2"><button class="cx-btn sm p" onclick="openReport('Tin nhắn từ ${P[c.who].n}')">Báo cáo</button><button class="cx-btn sm" onclick="convDel('${c.id}')">Chặn và xoá</button></div></div></div>`
    :c.pinMsg?`<div class="rm-note pin" onclick="toast('Tin nhắn đã ghim')">📌<span>${esc(c.pinMsg)}</span></div>`:'';
  let h='',pd='',pf='',pt=0;
  c.msgs.forEach((m,i)=>{
    const d=dayLab(m.t);if(d!==pd){h+=`<div class="m-day"><span>${d}</span></div>`;pd=d;pf='';}
    if(m.k==='sys'){h+=`<div class="m-sys"><span>${esc(m.x)}</span></div>`;pf='';return;}
    const first=m.f!==pf||m.t-pt>10*MIN,nx=c.msgs[i+1],last=!nx||nx.f!==m.f||nx.k==='sys'||nx.t-m.t>10*MIN,me=m.f==='me';
    h+=`<div class="m ${me?'me':''} ${first?'first':''}" data-m="${m.id}">${me?'':`<div class="m-av">${last?`<div class="av" data-av="${m.f}" onclick="visit('${m.f}')" style="cursor:pointer"></div>`:''}</div>`}
      <div class="m-w">${g&&!me&&first?`<div class="m-nm">${P[m.f].n}</div>`:''}${bub(m,c)}${reHTML(m)}
      ${last?`<div class="m-t">${hm(m.t)}${me&&i===c.msgs.length-1?' · '+(m.seen?'Đã xem':'Đã gửi'):''}</div>`:''}</div>
      ${m.rc?'':`<button class="m-more" onclick="msgMenu('${m.id}')" aria-label="Tuỳ chọn tin nhắn">${I('more',18)}</button>`}</div>`;
    pf=m.f;pt=m.t;
  });
  const ty=unTyp[c.id];
  if(ty)h+=`<div class="m first"><div class="m-av"><div class="av" data-av="${ty}"></div></div><div class="bb typing" aria-label="Đang nhập"><i></i><i></i><i></i></div></div>`;
  if(!h)h=`<div class="cx-none"><b>Gửi lời chào đầu tiên</b>Tin nhắn bạn gửi sẽ hiện ở đây.</div>`;
  const box=$('rmList');box.innerHTML=h;paintAvatars(vRoom);box.scrollTop=box.scrollHeight;
  box.querySelectorAll('img').forEach(im=>im.addEventListener('load',()=>{if(box.scrollHeight-box.scrollTop-box.clientHeight<400)box.scrollTop=box.scrollHeight;},{once:true}));
  paintSug(c);
  $('rmRp').innerHTML=rp?`<div class="rm-rp"><div class="bb-re"><b>Trả lời ${rp.f==='me'?'chính mình':P[rp.f].n}</b><span>${esc(brief(rp))}</span></div><button class="cx-ic bare" onclick="rp=null;paintRoom()" aria-label="Bỏ trả lời">${I('x',16)}</button></div>`:'';
}
function reHTML(m){const e=Object.entries(m.re||{}).filter(([,n])=>n>0);if(!e.length||m.rc)return '';const n=e.reduce((a,[,x])=>a+x,0);return `<div class="m-re" onclick="react('${m.id}','❤️')">${e.map(([k])=>k).join('')}${n>1?`<small>${n}</small>`:''}</div>`;}
const link=s=>esc(s).replace(/(#[\p{L}\d_]+)/gu,'<a>$1</a>');
function bub(m,c){
  if(m.rc)return '<div class="bb rc">Tin nhắn đã được thu hồi</div>';
  const q=m.rp&&c.msgs.find(x=>x.id===m.rp);
  const re=q?`<div class="bb-re"><b>${q.f==='me'?'Bạn':P[q.f].n}</b><span>${esc(brief(q))}</span></div>`:'';
  switch(m.k){
   case 'text':return `<div class="bb">${re}${link(m.x)}</div>`;
   case 'img':return `<div class="b-img" onclick="openLB(this.firstElementChild.src,'Ảnh','${P[m.f].n}')"><img src="${m.src}" alt="Ảnh"></div>`;
   case 'stk':return `<div class="b-stk">${stk(m.s)}</div>`;
   case 'voice':{const pl=playing===m.id;return `<div class="bb b-vc" onclick="playV('${m.id}',${m.d})"><div class="pl">${I(pl?'pause':'play',16)}</div><div class="wv">${[...Array(20)].map((_,i)=>`<i style="height:${5+((i*7+m.d*3)%17)}px"></i>`).join('')}</div><time>${mmss(m.d)}</time></div>`;}
   case 'loc':return `<div class="b-card"><div class="b-map"><svg viewBox="0 0 236 112" preserveAspectRatio="xMidYMid slice"><path d="M-5 84 250 38M60-5l40 125M168-5l-26 125M-5 26l250 60" stroke="#fff" stroke-width="8"/><path d="M-5 104c70-30 120 16 250-14v30H-5Z" fill="#B7D6EC"/><circle cx="118" cy="56" r="17" fill="#EE0033" opacity=".2"/><circle cx="118" cy="56" r="7.5" fill="#EE0033" stroke="#fff" stroke-width="3"/></svg></div><div class="b-cb"><small>Vị trí</small><b>${esc(m.x)}</b></div></div>`;
   case 'card':return `<div class="b-card" onclick="openDM('${m.c}')"><div class="b-cb" style="display:flex;gap:11px;align-items:center"><div class="cx-av"><div class="av" data-av="${m.c}"></div></div><div><small>Danh thiếp</small><b>${P[m.c].n}</b></div></div></div>`;
   case 'post':return `<div class="b-card" onclick="openShared('${m.id}')">${m.img?`<img src="${m.img}" alt="">`:''}<div class="b-cb"><small>${esc(m.by)}</small><b>${esc(m.title)}</b></div></div>`;
   case 'prod':{const s=SHOP[m.p];return `<div class="b-card" onclick="jump(()=>openShop('${m.p}'))"><img src="${uns(s.img[0],500,300)}" alt=""><div class="b-cb"><b>${s.t}</b><span class="pr">${s.p}</span><button class="cx-btn p">Mua ngay</button></div></div>`;}
   case 'order':return `<div class="b-card"><div class="b-cb"><small>Đơn hàng ${m.no}</small><b>${esc(m.x)}</b><span class="pr">${m.total}</span><div class="cx-tl" style="margin-bottom:-8px"><div class="ok">Đã đặt lúc ${hm(m.t)}</div><div class="now">Đang chuẩn bị hàng</div><div>Giao hàng dự kiến 2 ngày tới</div></div></div></div>`;
   case 'call':return `<div class="b-card" style="width:204px" onclick="startCall('${c.id}',${m.vid?1:0})"><div class="b-cb"><b>${m.vid?'Cuộc gọi video':'Cuộc gọi thoại'}</b><small>${m.d?mmss(m.d):'Không kết nối'}</small><button class="cx-btn">Gọi lại</button></div></div>`;
   case 'poll':{const tot=m.o.reduce((a,o)=>a+o.v.length,0);return `<div class="b-card b-poll" style="cursor:default"><div class="b-cb"><small>Bình chọn · ${tot} lượt</small><b>${esc(m.q)}</b>${m.o.map((o,i)=>`<div class="o ${o.v.includes('me')?'on':''}" onclick="vote('${m.id}',${i})"><i style="width:${tot?o.v.length/tot*100:0}%"></i><span>${esc(o.x)}</span><span>${o.v.length}</span></div>`).join('')}</div></div>`;}
  }
  return '';
}
const STK=['cat-happy','cat-calm','❤️','😂','🥳','😭','👍','🔥','🌸','🍜','☕','🏝️'];
const stk=s=>s.startsWith('cat')?pet3d(s==='cat-happy'?'happy':''):s;
/* gợi ý trả lời: luật đơn giản theo tin cuối, đại diện cho trợ lý AI */
function paintSug(c){
  const l=[...c.msgs].reverse().find(m=>m.k!=='sys'),b=$('rmSug');let s=[],q=false;
  if(c.type==='oa'){s=OA_MENU[c.who]||['Tư vấn cho tôi'];q=true;}
  else if(l&&l.f!=='me'&&c.type!=='stranger'){
    const t=norm(l.x||'');
    s=l.k==='poll'?['Mình vote rồi nhé','Để mình xem lịch']:/ve an com|co ve/.test(t)?['Dạ có, thứ Bảy con về','Tuần này con bận, tuần sau ạ']:/di luon|di khong|may gio/.test(t)?['Đi chứ! 11h30 nhé','Mai mình bận mất rồi']:/\?/.test(t)?['Được đấy 👍','Để mình xem lại nhé']:c.msgs.length<3?['Chào bạn 👋','Khoẻ không?']:['Ok nhé 👍','Cảm ơn nha ❤️'];
  }
  b.style.display=s.length?'':'none';
  b.innerHTML=s.map(x=>`<button class="${q?'q':''}">${q?'':'✨ '}${x}</button>`).join('');
  [...b.children].forEach((el,i)=>el.onclick=()=>sendMsg({k:'text',x:s[i]}));
}
/* nhập liệu */
const rmIn=$('rmIn');
function rmGrow(){rmIn.style.height='38px';rmIn.style.height=Math.min(104,rmIn.scrollHeight)+'px';const has=!!rmIn.value.trim();$('rmSend').style.display=has?'':'none';['rmMic','rmPic','rmMore'].forEach(i=>$(i).style.display=has?'none':'');}
rmIn.addEventListener('input',rmGrow);
rmIn.addEventListener('focus',()=>rmPanel(null));
rmIn.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();rmSendText();}});
function rmSendText(){const v=rmIn.value.trim();if(!v)return;rmIn.value='';rmGrow();sendMsg({k:'text',x:v});}
$('rmFile').addEventListener('change',e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=im.width*k;cv.height=im.height*k;cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);sendMsg({k:'img',src:cv.toDataURL('image/jpeg',.78)});};
  im.onerror=()=>{URL.revokeObjectURL(u);toast('Không đọc được ảnh này, hãy thử ảnh JPG hoặc PNG');};im.src=u;
});
function rmPanel(k){
  clearInterval(recT);pan=pan===k?null:k;const b=$('rmPan');b.style.display=pan?'':'none';$('rmBar').classList.toggle('open',!!pan);
  if(!pan)return;
  if(pan==='stk'){b.innerHTML='<div class="pan-s">'+STK.map(s=>`<button onclick="sendMsg({k:'stk',s:'${s}'})" aria-label="Nhãn dán">${stk(s)}</button>`).join('')+'</div>';}
  else if(pan==='mic'){recS=0;b.innerHTML=`<div class="pan-v"><b id="recN">00:00</b><small style="color:var(--mut)">Mô phỏng ghi âm, không dùng micro</small><div class="cx-2"><button class="cx-btn" onclick="rmPanel(null)">Huỷ</button><button class="cx-btn p" onclick="sendVoice()">Gửi</button></div></div>`;recT=setInterval(()=>{recS++;const n=$('recN');if(n)n.textContent=mmss(recS);},1000);}
  else{
    const g=conv(room).type==='group';
    b.innerHTML='<div class="pan-g">'+[['image','Ảnh mẫu','panImgs()'],['pin','Vị trí',"sendMsg({k:'loc',x:'Hồ Gươm, Hoàn Kiếm, Hà Nội'})"],['card','Danh thiếp','panCard()'],['bag','Sản phẩm','panProd()'],
      ...(g?[['poll','Bình chọn','newPoll()']]:[]),['bell','Nhắc hẹn','newRemind()']].map(([i,l,f])=>`<button onclick="${f}"><i>${I(i,23)}</i>${l}</button>`).join('')+'</div>';
  }
  $('rmList').scrollTop=1e9;
}
function sendVoice(){const d=Math.max(1,recS);sendMsg({k:'voice',d});}
function panImgs(){gen('Chọn ảnh',`<div class="pan-s" style="grid-template-columns:repeat(3,1fr)">${SHOTS.slice(0,9).map(s=>`<button style="height:104px;padding:0;overflow:hidden" onclick="closeAll();sendMsg({k:'img',src:uns('${s.id}',700,700)})" aria-label="${s.c}"><img src="${uns(s.id,240,240)}" alt="" style="width:100%;height:104px;object-fit:cover"></button>`).join('')}</div>`);}
function panCard(){gen('Gửi danh thiếp',S.friends.map(k=>`<div class="cx-pick" onclick="closeAll();sendMsg({k:'card',c:'${k}'})">${avHTML(k)}<div>${P[k].n}</div></div>`).join(''),'66%');}
function panProd(){gen('Gửi sản phẩm',SHOP_REL.map(k=>`<div class="cx-pick" onclick="closeAll();sendMsg({k:'prod',p:'${k}'})"><img src="${uns(SHOP[k].img[0],100,100)}" alt="" style="width:46px;height:46px;border-radius:14px;object-fit:cover"><div>${SHOP[k].t.split(' — ')[0]}<small>${SHOP[k].p}</small></div></div>`).join(''),'70%');}
function newPoll(){gen('Tạo bình chọn',`<input class="cx-in" id="plQ" maxlength="80" placeholder="Câu hỏi" aria-label="Câu hỏi"><h4>Lựa chọn</h4>${[1,2,3].map(i=>`<input class="cx-in plO" style="margin-bottom:8px" maxlength="50" placeholder="Lựa chọn ${i}${i===3?' (không bắt buộc)':''}" aria-label="Lựa chọn ${i}">`).join('')}<button class="cx-btn p cx-full" onclick="mkPoll()">Tạo bình chọn</button>`);}
function mkPoll(){const q=$('plQ').value.trim(),o=[...document.querySelectorAll('.plO')].map(i=>i.value.trim()).filter(Boolean);if(!q||o.length<2){toast('Cần một câu hỏi và ít nhất 2 lựa chọn');return;}closeAll();sendMsg({k:'poll',q,o:o.map(x=>({x,v:[]}))});}
function vote(id,i){const m=conv(room).msgs.find(x=>x.id===id);m.o.forEach((o,j)=>{const at=o.v.indexOf('me');if(at>-1)o.v.splice(at,1);else if(j===i)o.v.push('me');});save();const y=$('rmList').scrollTop;paintRoom();$('rmList').scrollTop=y;}
function newRemind(){gen('Tạo nhắc hẹn',`<input class="cx-in" id="rmdX" maxlength="60" placeholder="Nội dung, ví dụ: Đi ăn bún chả" aria-label="Nội dung"><h4>Thời gian</h4><input class="cx-in" id="rmdT" type="datetime-local" aria-label="Thời gian"><button class="cx-btn p cx-full" onclick="mkRemind()">Tạo nhắc hẹn</button>`);}
function mkRemind(){const x=$('rmdX').value.trim(),t=$('rmdT').value;if(!x||!t){toast('Nhập nội dung và thời gian nhé');return;}closeAll();const c=conv(room);c.pinMsg='⏰ '+x+', '+new Date(t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'});c.msgs.push({id:nid(),f:'me',k:'sys',x:'Bạn đã tạo nhắc hẹn “'+x+'”',t:Date.now()});save();rmPanel(null);paintRoom();}
function playV(id,d){
  clearInterval(playV.t);if(playing===id){playing=null;paintRoom();return;}
  playing=id;const y=$('rmList').scrollTop;paintRoom();$('rmList').scrollTop=y;let p=0;
  playV.t=setInterval(()=>{const el=vRoom.querySelector(`[data-m="${id}"]`);p++;if(!el||p>20){clearInterval(playV.t);playing=null;if(room)paintRoom();return;}
    [...el.querySelectorAll('.wv i')].forEach((b,i)=>b.classList.toggle('on',i<p));},d*50);
}

/* ============ GỬI & PHẢN HỒI ============ */
function refresh(){badge();if(!vChat.classList.contains('hide'))paintHub();}
function push(c,m){c.msgs.push(Object.assign({id:nid(),t:Date.now()},m));save();if(room===c.id&&!vRoom.classList.contains('hide'))paintRoom();else refresh();}
function sendMsg(m){
  const c=conv(room);if(!c)return;
  if(rp){m.rp=rp.id;rp=null;}if(pan&&m.k!=='stk')rmPanel(null);
  push(c,Object.assign(m,{f:'me'}));autoReply(c,m);
}
const R=[[/\b(hi|hello|chao|alo)\b/,['Chào bạn 👋','Ơi, mình đây']],[/an gi|an com|an trua|bun|pho|doi|quan/,['Đi ăn thôi, mình đang đói 🍜','Quán cũ nhé?']],[/may gio|bao gio|khi nao|11h/,['Tầm 11h30 được không?','Để mình xem lịch rồi báo nhé']],
 [/cam on|thanks|cam on/,['Có gì đâu nè ❤️','Khách sáo quá!']],[/di choi|du lich|phu quoc|bien|da lat/,['Nghe hấp dẫn đó, chốt luôn!','Để mình xin nghỉ phép 😆']],[/yeu|nho/,['Thương thương ❤️']],[/ok|duoc|chot|vote/,['Chốt nhé!','Ok luôn 👍']],[/ban|tuan sau/,['Không sao, để hôm khác nha']]];
const DEF=['Ừ mình biết rồi 😄','Hay đó!','Thật á?','Để tí mình xem nhé','Haha 😂'];
const OAR={'Ưu đãi hôm nay':{x:'Hôm nay hội viên được giảm thêm 15% cho Tammi Buds Pro. Mã áp dụng tự động khi thanh toán.',p:'buds'},'Theo dõi đơn hàng':{ord:1},'Gặp tư vấn viên':{x:'Tư vấn viên sẽ trả lời trong khoảng 2 phút. Bạn mô tả giúp nhu cầu nhé.'},
 'Lịch tàu':{x:'Tàu ra Hòn Thơm: 8h00, 10h30, 13h30 và 15h30 hằng ngày. Chuyến 8h00 thường vắng nhất.'},'Gợi ý lịch trình':{x:'Gợi ý 3 ngày: ngày 1 trung tâm và chợ đêm, ngày 2 đi đảo, ngày 3 thư giãn và mua đặc sản. Bạn đi mấy người?'},'Ăn gì ở đảo':{x:'Bún quậy, gỏi cá trích và ghẹ Hàm Ninh là ba món được cộng đồng nhắc tới nhiều nhất tuần này.'},
 'Giá vé Tràng An':{x:'Giá vé cập nhật theo mùa. Bạn muốn đi ngày nào để mình kiểm tra?'},'Lịch làm việc':{x:'Bộ phận một cửa: thứ Hai đến thứ Sáu, 8h–17h. Sáng thứ Bảy 8h–11h30.'},'Thủ tục cư trú':{x:'Bạn có thể nộp hồ sơ đăng ký tạm trú trực tuyến. Cần giấy tờ chứng minh chỗ ở hợp pháp.'},'Phản ánh hiện trường':{x:'Bạn gửi ảnh và vị trí nhé. Phản ánh sẽ được chuyển tới bộ phận phụ trách và cập nhật trạng thái tại đây.'}};
function autoReply(c,m){
  setTimeout(()=>{m.seen=1;const l=c.msgs[c.msgs.length-1];if(l)c.msgs.forEach(x=>{if(x.f==='me')x.seen=1;});save();if(room===c.id&&!unTyp[c.id]&&!pan)paintRoom();},900);
  if(c.type==='stranger')return;
  const who=c.type==='group'?pick(c.mem.filter(k=>k!=='me')):c.who;
  clearTimeout(c._a);clearTimeout(c._b);
  const later=(k,f,ms)=>Object.defineProperty(c,k,{value:setTimeout(f,ms),writable:true,configurable:true,enumerable:false});
  later('_a',()=>{unTyp[c.id]=who;if(room===c.id)paintRoom();},1300);
  later('_b',()=>{
    delete unTyp[c.id];if(!S.convs.includes(c))return;let out=[];
    if(c.type==='oa'){
      const r=OAR[m.x];
      if(r&&r.ord){const o=[...c.msgs].reverse().find(x=>x.k==='order');out=[{k:'text',x:o?`Đơn ${o.no} đang được chuẩn bị, dự kiến giao trong 2 ngày.`:'Bạn chưa có đơn hàng nào. Mua sắm từ bài viết hoặc livestream, đơn sẽ hiện ở đây.'}];}
      else if(r){out=[{k:'text',x:r.x}];if(r.p)out.push({k:'prod',p:r.p});}
      else out=[{k:'text',x:'Cảm ơn bạn đã nhắn. Bạn có thể chọn nhanh một mục bên dưới, hoặc để lại nội dung để tư vấn viên trả lời.'}];
    }else{
      const t=norm(m.x||'');let r;
      if(m.k==='img')r=pick(['Ảnh đẹp thế! 😍','Chụp ở đâu vậy?']);else if(m.k==='stk'){out=[{k:'stk',s:pick(['cat-happy','😂','❤️'])}];}
      else if(m.k==='poll'){m.o[Math.floor(Math.random()*m.o.length)].v.push(who);r='Mình vote rồi nha';}else if(m.k==='prod')r='Nhìn được đó, giá cũng ổn';else if(m.k==='loc')r='Ok, mình tới ngay 🛵';
      else if(m.k==='post')r=pick(['Bài này hay, để mình lưu lại','Xem rồi, thích ghê!']);else if(m.k==='voice')r='Nghe rồi nha 👌';else if(m.k==='card')r='Để mình kết bạn nhé';
      else if(who==='mami'&&/con ve/.test(t))r='Tốt quá, để mẹ nấu canh chua nhé ❤️';
      else{const h=R.find(([x])=>x.test(t));r=pick(h?h[1]:DEF);}
      if(!out.length)out=[{k:'text',x:r}];
    }
    out.forEach(o=>push(c,Object.assign(o,{f:who})));
    if(room!==c.id||vRoom.classList.contains('hide')){c.un+=out.length;save();refresh();banner(c);}
  },2700+Math.random()*700);
}
let banT;
function banner(c){
  if(!vPlay.classList.contains('hide')||!vStory.classList.contains('hide')||$('cxCall').classList.contains('on'))return;
  const b=$('cxBan');b.innerHTML=cAv(c)+`<div class="cx-cb"><div class="cx-cn"><span>${esc(cName(c))}</span></div><div class="cx-cl">${esc(brief(c.msgs[c.msgs.length-1]))}</div></div>`;
  paintAvatars(b);b.onclick=()=>openRoom(c.id);b.classList.add('on');clearTimeout(banT);banT=setTimeout(()=>b.classList.remove('on'),4200);
}
/* thao tác trên tin nhắn */
function msgMenu(id){
  const c=conv(room),m=c&&c.msgs.find(x=>x.id===id);if(!m||m.rc)return;const me=m.f==='me';
  $('sh-cxmsg-b').innerHTML=`<div class="cx-emo" style="padding:0 0 10px">${['❤️','👍','😆','😮','😢','😡'].map(e=>`<button onclick="react('${id}','${e}');closeAll()">${e}</button>`).join('')}</div>`+
    opt('reply','Trả lời',`mReply('${id}')`)+opt('fwd','Chuyển tiếp',`mFwd('${id}')`)+(m.k==='text'?opt('copy','Sao chép',`mCopy('${id}')`)+opt('pin','Ghim tin nhắn',`mPin('${id}')`):'')+
    (me?opt('undo','Thu hồi',`mRecall('${id}')`,{s:'Mọi người sẽ không xem được nữa'}):opt('flag','Báo cáo tin nhắn',`openReport('Tin nhắn từ ${P[m.f].n}')`))+opt('trash','Xoá ở phía tôi',`mDel('${id}')`,{dg:1});
  openSheet('sh-cxmsg');
}
const mOf=id=>conv(room).msgs.find(x=>x.id===id);
function keepY(){const y=$('rmList').scrollTop;paintRoom();$('rmList').scrollTop=y;}
function react(id,e){const m=mOf(id);m.re=m.re||{};if(m.my){m.re[m.my]--;}const same=m.my===e;m.my=same?null:e;if(!same)m.re[e]=(m.re[e]||0)+1;save();keepY();}
function mReply(id){rp=mOf(id);closeAll();paintRoom();rmIn.focus();}
function mCopy(id){const x=mOf(id).x;closeAll();(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(()=>toast('Đã sao chép'),()=>toast('Trình duyệt không cho phép sao chép'));}
function mPin(id){conv(room).pinMsg=mOf(id).x;save();closeAll();paintRoom();}
function mRecall(id){mOf(id).rc=1;save();closeAll();keepY();}
function mDel(id){const c=conv(room);c.msgs=c.msgs.filter(x=>x.id!==id);save();closeAll();keepY();}
function mFwd(id){const m=mOf(id),o={};Object.keys(m).forEach(k=>{if(!['id','t','f','re','my','rp','seen'].includes(k))o[k]=m[k];});if(o.k==='poll')o.o=o.o.map(x=>({x:x.x,v:[]}));if(o.k==='call'||o.k==='order'){closeAll();toast('Không thể chuyển tiếp mục này');return;}openSend(o,'Chuyển tiếp tới');}
let lp;
$('rmList').addEventListener('contextmenu',e=>{const m=e.target.closest('.m');if(m){e.preventDefault();msgMenu(m.dataset.m);}});
$('rmList').addEventListener('pointerdown',e=>{const m=e.target.closest('.m-w');if(m&&e.pointerType!=='mouse')lp=setTimeout(()=>msgMenu(m.parentElement.dataset.m),450);});
['pointerup','pointermove','pointercancel'].forEach(n=>$('rmList').addEventListener(n,()=>clearTimeout(lp)));
$('rmList').addEventListener('dblclick',e=>{const m=e.target.closest('.m');if(m&&m.dataset.m&&!e.target.closest('.b-card,.b-img')){react(m.dataset.m,'❤️');}});
function visit(k){
  if(k==='me'||PEOPLE[k])jump(()=>goProfile(k));
  else if(P[k].k)jump(()=>openOA(P[k].k));
  else if(k==='vstore')jump(()=>openTopic('Viettel Store','shop'));
  else toast(P[k].n+' chưa có trang cá nhân trong demo');
}
function roomInfo(){
  const c=conv(room),g=c.type==='group',id=c.id;
  let h=`<div class="cx-ct" style="margin-bottom:10px"><div style="display:inline-block">${cAv(c)}</div><div style="font-size:17px;font-weight:600;margin-top:8px">${esc(cName(c))}</div>${c.streak?`<div class="cx-fire" style="margin-top:4px">🔥 Chuỗi trò chuyện ${c.streak} ngày</div>`:''}</div>`;
  if(g)h+=`<h4>Thành viên (${c.mem.length})</h4>`+c.mem.map((k,i)=>`<div class="cx-pick" onclick="${k==='me'?'':`openDM('${k}')`}">${avHTML(k)}<div>${P[k].n}${k==='me'?' (Bạn)':''}</div></div>`).join('');
  else if(c.type!=='stranger')h+=opt('user','Xem trang cá nhân',`visit('${c.who}')`);
  const n=c.msgs.filter(m=>m.k==='img'&&!m.rc);
  if(n.length)h+=`<h4>Ảnh đã chia sẻ</h4><div class="pan-s">${n.slice(-8).map(m=>`<img src="${m.src}" alt="" style="height:76px;width:100%;object-fit:cover;border-radius:14px">`).join('')}</div>`;
  h+=opt('bell',c.mute?'Bật thông báo':'Tắt thông báo',`convSet('${id}','mute')`)+opt('pin',c.pin?'Bỏ ghim trò chuyện':'Ghim trò chuyện',`convSet('${id}','pin')`)+
     (c.type==='oa'?'':opt('flag','Báo cáo',`openReport('${esc(cName(c)).replace(/&#39;/g,'')}')`))+(g?opt('trash','Rời nhóm',`convDel('${id}')`,{dg:1}):opt('trash','Xoá cuộc trò chuyện',`convDel('${id}')`,{dg:1}));
  gen('Thông tin',h,'78%');
}
/* gửi nội dung tới cuộc trò chuyện */
let sendObj=null;
function openSend(o,title){
  sendObj=o;$('sh-cxsend-t').textContent=title||'Gửi tới';
  const ids=S.convs.filter(c=>c.type!=='stranger'&&c.type!=='oa').sort((a,b)=>lastT(b)-lastT(a));
  $('sh-cxsend-b').innerHTML=ids.map(c=>`<div class="cx-pick" style="cursor:default">${cAv(c)}<div>${esc(cName(c))}</div><button class="cx-btn sm p" style="margin-left:auto" onclick="doSend('${c.id}',this)">Gửi</button></div>`).join('');
  openSheet('sh-cxsend');paintAvatars($('sh-cxsend'));
}
function doSend(id,b){const c=conv(id),m=Object.assign(JSON.parse(JSON.stringify(sendObj)),{f:'me'});push(c,m);if(b){b.disabled=true;b.textContent='Đã gửi';}autoReply(c,c.msgs[c.msgs.length-1]);}
function openShared(id){
  const m=mOf(id),a=m.act||[];
  const go={post:()=>openPost(a[1]),reel:()=>openReels(a[1]),live:()=>openLive(a[1]),oa:()=>openOA(a[1]),prof:()=>goProfile(a[1])}[a[0]];
  if(go)jump(go);else if(m.img)openLB(m.img.replace(/w=\d+&h=\d+/,'w=1000'),m.title,m.by);else toast(m.title);
}

/* ============ CUỘC GỌI ============ */
let CL=null;
function startCall(id,vid){
  closeAll();if(CL)return;const c=conv(id),g=c&&c.type==='group',mem=g?c.mem.filter(k=>k!=='me'):[id];
  CL={id,vid,g,s:0,on:0,mic:1,cam:1,spk:1};
  const big=k=>AVP[k]?AVP[k].replace('w=200&h=200','w=800&h=1500').replace('facepad=2.6','facepad=5'):'';
  $('cxCall').className='cx-call on'+(vid&&(g||big(mem[0]))?' vid':'');CL.lt=sbar.classList.contains('light');sbar.classList.add('light');
  $('cxCall').innerHTML=(g&&vid?`<div class="cl-tiles">${mem.slice(0,4).map(k=>`<div class="av" data-av="${k}"></div>`).join('')}</div>`:big(mem[0])?`<img class="bg" src="${big(mem[0])}" alt="">`:'')+
    `<div class="cl-in">${g?cAv(c):avHTML(id)}<b>${esc(g?cName(c):P[id].n)}</b><small id="clS">Đang gọi…</small></div>${vid?`<div class="cl-pip" id="clPip"><img src="${AVP.me.replace('w=200&h=200','w=300&h=420')}" alt="Bạn"></div>`:''}<div class="cl-b" id="clB"></div>`;
  paintAvatars($('cxCall'));clBtns();
  CL.a=setTimeout(()=>{CL.on=1;$('clS').textContent='00:00';CL.i=setInterval(()=>{CL.s++;$('clS').textContent=mmss(CL.s);},1000);},2200);
}
function clBtns(){
  const b=(ic,l,k,cls)=>`<button class="${cls||''}" onclick="${k}"><i>${I(ic,24)}</i>${l}</button>`;
  $('clB').innerHTML=b(CL.mic?'mic':'micoff',CL.mic?'Tắt mic':'Bật mic',"clT('mic')",CL.mic?'':'off')+(CL.vid?b('video',CL.cam?'Tắt camera':'Bật camera',"clT('cam')",CL.cam?'':'off'):b('speaker','Loa ngoài',"clT('spk')",CL.spk?'':'off'))+b('phone','Kết thúc','endCall()','end');
}
function clT(k){CL[k]=CL[k]?0:1;clBtns();if(k==='cam')$('clPip').firstElementChild.style.display=CL.cam?'':'none';}
function endCall(silent){
  if(!CL)return;clearTimeout(CL.a);clearInterval(CL.i);const l=CL;CL=null;$('cxCall').className='cx-call';sbar.classList.toggle('light',l.lt);
  S.calls.push({k:l.id,vid:l.vid,out:1,d:l.s,t:Date.now()});const c=conv(l.id)||dmOf(l.id);push(c,{f:'me',k:'call',vid:l.vid,d:l.s,seen:1});save();
}

/* ============ CHIA SẺ TỪ BẢNG TIN ============ */
let ctx=null;
document.addEventListener('click',e=>{const c=e.target.closest('.card,#pdCard');if(c&&!c.closest('.sheet'))ctx=c;},true);
function shareObj(){
  const v=curView();
  if(v===vPlay){const s=STREAMS[curStream];return{k:'post',title:'🔴 LIVE: '+s.t,by:s.n,img:uns(s.id,500,300),act:['live',curStream]};}
  if(v===vShop)return{k:'prod',p:shopKey};
  if(v===vReels){const box=$('reelBox'),i=Math.round(box.scrollTop/(box.querySelector('.reel').offsetHeight||822)),r=REELS[i]||REELS[0];return{k:'post',title:strip(r.c)||'Thước phim',by:'Thước phim · '+r.n,img:r.id?uns(r.id,500,300):'',act:['reel',i]};}
  if(v===vOA)return{k:'post',title:OA[oaCur].n,by:'Official Account',img:uns(OA[oaCur].cover,500,300),act:['oa',oaCur]};
  if(ctx&&ctx.isConnected){
    const nm=ctx.querySelector('.p-name'),tx=ctx.querySelector('.p-text')||ctx.querySelector('.autobg span'),im=ctx.querySelector('.media img');
    const title=tx?tx.textContent.trim():'Bài viết',i=POSTS.findIndex(p=>norm(strip(p.c)).slice(0,24)===norm(title).slice(0,24));
    return{k:'post',title,by:nm?nm.textContent.trim():'Tammi',img:im?im.src:'',act:i>-1?['post',i]:null};
  }
  return{k:'post',title:'Khám phá trên Tammi',by:'Tammi',img:''};
}
document.querySelector('#sh-share .sh-body').innerHTML='';
function paintShare(){
  const o=shareObj();sendObj=o;const b=document.querySelector('#sh-share .sh-body');
  const cs=S.convs.filter(c=>c.type==='dm'||c.type==='group').sort((a,b)=>lastT(b)-lastT(a)).slice(0,8);
  b.innerHTML=`<div class="hrow" style="padding:2px 18px 16px">${cs.map(c=>`<div class="fr" onclick="shareTo('${c.id}',this)">${cAv(c).replace('cx-av','cx-av shx')}<small>${esc(cName(c))}</small></div>`).join('')}</div>
   <div style="padding:0 18px">`+opt('users','Gửi tới nhiều người','openSend(sendObj)')+opt('reply','Trích dẫn lên tường của bạn','openQuote()',{s:'Thêm cảm nghĩ, vẫn ghi nguồn bài gốc'})+opt('image','Chia sẻ vào Tin','shareStoryFrom()')+opt('copy','Sao chép liên kết',"closeAll();toast('Đã sao chép liên kết mẫu')")+'</div>';
  b.querySelectorAll('.shx').forEach(x=>{x.style.cssText='width:64px;height:64px;margin:0 auto 7px'});paintAvatars(b);
}
function shareTo(id,el){if(el.dataset.s)return;el.dataset.s=1;doSend(id);el.querySelector('small').textContent='Đã gửi';el.querySelector('small').style.color='var(--red)';}
function openQuote(){const o=sendObj;gen('Trích dẫn bài viết',`<textarea class="cx-in" id="qtX" placeholder="Bạn nghĩ gì về nội dung này?" aria-label="Cảm nghĩ"></textarea><div class="cx-quote" style="margin:12px 0 0">${quoteHTML(quoteOf(o))}</div><button class="cx-btn p cx-full" onclick="mkQuote()">Đăng</button>`);}
const quoteOf=o=>o.k==='prod'?{by:SHOP[o.p].shop.n,title:SHOP[o.p].t,img:uns(SHOP[o.p].img[0],500,300)}:{by:o.by,title:o.title,img:o.img};
const quoteHTML=q=>`${q.img?`<img src="${q.img}" alt="">`:''}<div><b>${esc(q.by)}</b>${esc(q.title)}</div>`;
function mkQuote(){addPost({x:$('qtX').value.trim(),q:quoteOf(sendObj)});closeAll();toast('Đã đăng lên tường của bạn');}
function shareStoryFrom(){const o=sendObj,m=(quoteOf(o).img||'').match(/photo-[\w-]+/);closeAll();cxHome();openStoryEditor({photo:m?m[0]:'photo-1519046904884-53103b34b206',trend:null});}

/* ============ ĐĂNG BÀI THẬT ============ */
function coOA(x){const n=norm(x);return Object.keys(OA).filter(k=>n.includes(norm(OA[k].tag)));}
function postCard(p){
  const co=coOA(p.x),bg=!p.img&&!p.q&&!p.prod&&p.x.length<140;
  return ic(`<div class="card" data-my="${p.id}"><div class="p-head"><div class="av" data-av="me" style="width:44px;height:44px;cursor:pointer" onclick="goProfile('me')"></div>
   <div class="p-id"><div class="p-line"><span class="p-name" onclick="goProfile('me')">Nguyễn Quỳnh Anh</span>${S.kyc?RED_TICK:''}</div><div class="p-meta">${ago(p.t)} · ${S.area}</div></div>
   <div class="ic-btn" style="background:transparent;width:32px;height:32px;color:var(--mut)" onclick="openSheet('sh-post')">${I('more')}</div></div>
   ${co.length?`<div class="cx-by">Đăng chung với ${co.map(k=>`<b onclick="openOA('${k}')">${OA[k].n}</b>`).join(', ')}</div>`:''}
   ${bg?`<div class="autobg nt${p.bg}"><span>${esc(p.x)}</span></div>`:p.x?`<div class="p-text">${esc(p.x).replace(/(#[\p{L}\d_]+)/gu,'<span class="tag">$1</span>')}</div>`:''}
   ${p.img?`<div class="media r" onclick="openLB(this.querySelector('img').src,'Ảnh','Nguyễn Quỳnh Anh')"><img src="${p.img}" alt="" style="height:296px">${p.ai?'<div class="ai-badge">Nội dung có dùng AI</div>':''}</div>`:''}
   ${p.q?`<div class="cx-quote">${quoteHTML(p.q)}</div>`:''}${p.prod?`<div class="ptag" data-p="${p.prod}" onclick="openShop('${p.prod}')"></div>`:''}${acts(0,0,0)}</div>`);
}
function addPost(o){
  const p=Object.assign({id:nid(),t:Date.now(),x:'',bg:1+Math.floor(Math.random()*3)},o);S.posts.unshift(p);save();paintMine();
}
function paintMine(){
  vFeed.querySelectorAll('[data-my]').forEach(e=>e.remove());
  vFeed.querySelector('.st-row').insertAdjacentHTML('afterend',S.posts.map(postCard).join(''));
  paintAvatars(vFeed);paintProductTags(vFeed);revealMedia(vFeed);applyFeed();
}
const oPub=publishPost;
window.publishPost=function(){
  const x=$('cpText').value.trim(),im=CP[0],pr=CP_PROD,ok=x||CP.length||pr;
  oPub();if(!ok)return;$('cxTagHint').style.display='none';
  addPost({x,img:im?im.src:pr?uns(SHOP[pr].img[0],800,620):'',ai:im&&(im.ai||im.edited)?1:0,prod:pr||null});
  if(!vProf.classList.contains('hide')&&cur==='me')wall('me');else{if(curView()!==vFeed)cxHome();vFeed.scrollTop=0;}
};
$('cpText').insertAdjacentHTML('afterend','<div class="cx-hint" id="cxTagHint" style="display:none"></div>');
$('cpText').addEventListener('input',e=>{const k=coOA(e.target.value)[0],h=$('cxTagHint');h.style.display=k?'':'none';if(k)h.textContent='Hashtag '+OA[k].tag+' gắn với OA '+OA[k].n+'. Bài sẽ được đăng chung với trang này.';});

/* ============ BẢNG TIN: phân phối theo đối tượng ============ */
vFeed.querySelector('.feed-top').insertAdjacentHTML('beforeend','<div class="chips" id="fdChips" style="padding:0 14px 10px"></div>');
vFeed.querySelector('.ft-row').insertAdjacentHTML('beforeend',`<div class="ic-btn" onclick="openTune()" title="Tuỳ chỉnh bảng tin">${I('tune',19)}</div>`);
let fd='all',feed0=null;const hidden=new Set();
const DRAMA=[['Bến sông mùa lũ',24,'photo-1470071459604-3b5ec3a7fe05'],['Tiệm cà phê số 9',18,'photo-1501339847302-ac426a4a7cbb'],['Ngõ nhỏ Hà Thành',30,'photo-1528127269322-539801943592'],['Đường về Hà Giang',12,'photo-1583417319070-4a69db38a482']];
(()=>{const cs=vFeed.querySelectorAll(':scope>.card');
  cs[2].insertAdjacentHTML('afterend',`<div class="reels-shelf"><div class="rc-h"><b>Phim ngắn nhiều tập</b></div><div class="rc-scroll">${DRAMA.map((d,i)=>`<div class="cx-drama" onclick="openDrama(${i})"><div class="im"><img src="${uns(d[2],300,420)}" alt="" loading="lazy"><span>${d[1]} tập</span></div><b>${d[0]}</b></div>`).join('')}</div></div>`);})();
function openDrama(i){const d=DRAMA[i];gen(d[0],`<p>Chọn tập để xem trong trình phát thước phim.</p><div class="cx-eps">${[...Array(d[1])].map((_,n)=>`<button class="${n?'':'on'}" onclick="closeAll();openReels(${n%REELS.length})">${n+1}</button>`).join('')}</div>`);}
function applyFeed(){
  const bot=vFeed.querySelector(':scope>.pad-bot');
  if(!feed0)feed0=[...vFeed.querySelectorAll(':scope>.card:not([data-my]),:scope>.reels-shelf')];
  $('fdChips').innerHTML=[['all','Dành cho bạn'],['fr','Bạn bè'],['near',S.area],['oa','Chính thống']].map(([k,l])=>`<div class="chip ${fd===k?'on':''}" onclick="fd='${k}';applyFeed();vFeed.scrollTop=0">${l}</div>`).join('');
  const inf=c=>({tp:(c.querySelector('.topic')||{}).textContent||'',mt:(c.querySelector('.p-meta')||{}).textContent||'',oa:!!c.querySelector('.topic.oa'),nm:(c.querySelector('.p-name')||{}).textContent||''});
  const fav=c=>S.like.some(t=>norm(inf(c).tp+' '+strip((c.querySelector('.p-text')||{}).textContent)).includes(norm(t)));
  const fr=S.friends.map(k=>P[k].n);let shown=0;
  const l=feed0.map((c,i)=>({c,i,s:c.classList.contains('card')&&fav(c)?-3:0})).sort((a,b)=>(a.i+a.s)-(b.i+b.s)||a.i-b.i);
  l.forEach(({c})=>{
    const x=inf(c),card=c.classList.contains('card');
    const ok=!hidden.has(c)&&!S.mute.some(t=>x.tp&&norm(x.tp).includes(norm(t)))&&(fd==='all'||card&&(fd==='fr'?fr.includes(x.nm.trim()):fd==='oa'?x.oa:x.mt.includes(S.area)));
    c.style.display=ok?'':'none';if(ok)shown++;vFeed.insertBefore(c,bot);
  });
  vFeed.querySelectorAll('[data-my]').forEach(c=>{const ok=fd==='all'||fd==='near';c.style.display=ok?'':'none';if(ok)shown++;});
  let n=$('fdNone');if(!n){n=document.createElement('div');n.id='fdNone';n.className='cx-none';}
  n.innerHTML='<b>Chưa có bài viết phù hợp</b>Chọn mục khác hoặc đổi khu vực trong phần tuỳ chỉnh bảng tin.';vFeed.insertBefore(n,bot);n.style.display=shown?'none':'';
}
const TOPICS=['Du lịch','Đồ ăn','Góc nhà','Video','Xe','Nhật ký','Thời trang','Công nghệ'];
function openTune(){
  const st=t=>S.like.includes(t)?'on':S.mute.includes(t)?'mute':'';
  gen('Tuỳ chỉnh bảng tin',`<p>Chạm một lần để ưu tiên chủ đề, chạm lần nữa để giảm hiển thị.</p><div class="cx-wrap">${TOPICS.map(t=>`<button class="chip ${st(t)}" onclick="tuneT('${t}')">${t}</button>`).join('')}</div>
   <h4>Khu vực</h4><div class="cx-wrap">${['Hà Nội','Đà Lạt','Hà Giang','Kiên Giang','Sơn La'].map(a=>`<button class="chip ${S.area===a?'on':''}" onclick="S.area='${a}';save();applyFeed();openTune()">${a}</button>`).join('')}</div>
   <h4>Nhóm tuổi</h4><div class="cx-wrap">${['18–24','25–32','33–40','Trên 40'].map(a=>`<button class="chip ${S.age===a?'on':''}" onclick="S.age='${a}';save();openTune()">${a}</button>`).join('')}</div>
   <button class="cx-btn p cx-full" onclick="closeAll();vFeed.scrollTop=0">Xong</button>`);
}
function tuneT(t){const a=S.like.indexOf(t),b=S.mute.indexOf(t);if(a>-1){S.like.splice(a,1);S.mute.push(t);}else if(b>-1)S.mute.splice(b,1);else S.like.push(t);save();applyFeed();openTune();}
/* menu bài viết */
function paintPostMenu(){
  const c=ctx,my=c&&c.dataset.my,nm=c&&(c.querySelector('.p-name')||{}).textContent||'';
  document.querySelector('#sh-post .sh-body').innerHTML='<div style="padding:0 18px">'+
    (my?opt('trash','Xoá bài viết',`delPost('${my}')`,{dg:1}):opt('info','Vì sao tôi thấy bài này?','whyPost()')+opt('hide','Ẩn và giảm nội dung tương tự','hidePost()')+opt('tune','Tuỳ chỉnh bảng tin','openTune()')+opt('flag','Báo cáo bài viết',`openReport('Bài viết của ${esc(nm.trim())}')`,{dg:1}))+'</div>';
}
function delPost(id){S.posts=S.posts.filter(p=>p.id!==id);save();closeAll();paintMine();if(!vProf.classList.contains('hide'))wall(cur);toast('Đã xoá bài viết');}
function hidePost(){closeAll();if(!ctx)return;hidden.add(ctx);ctx.style.display='none';toast('Đã ẩn, bạn sẽ thấy ít nội dung này hơn');}
function whyPost(){
  const tp=ctx&&ctx.querySelector('.topic'),nm=ctx&&(ctx.querySelector('.p-name')||{}).textContent,r=[];
  if(nm&&S.friends.some(k=>P[k].n===nm.trim()))r.push('Bạn và '+nm.trim()+' là bạn bè');
  if(tp)r.push('Bạn hay xem chủ đề '+tp.textContent.trim());if(ctx&&(ctx.querySelector('.p-meta')||{textContent:''}).textContent.includes(S.area))r.push('Bài viết ở khu vực của bạn: '+S.area);r.push('Đang phổ biến với nhóm tuổi '+S.age);
  gen('Vì sao tôi thấy bài này?',`<div class="cx-tl">${r.map(x=>`<div class="ok">${esc(x)}</div>`).join('')}</div><button class="cx-btn p cx-full" onclick="openTune()">Tuỳ chỉnh bảng tin</button>`);
}
const oSheet=openSheet;
window.openSheet=function(id){if(id==='sh-share')paintShare();if(id==='sh-post')paintPostMenu();oSheet(id);};

/* ============ TƯỜNG NHÀ ============ */
$('pbtns').insertAdjacentHTML('beforeend',`<button class="btn btn-s" onclick="openDM(cur)">${ICONS['%CM%'].replace('#8B929C','currentColor')}<span>Nhắn tin</span></button><button class="btn btn-s btn-i" onclick="startCall(cur,1)" aria-label="Gọi video">${I('video')}</button>`);
$('pbtns').insertAdjacentHTML('afterend',`<div class="cx-me" id="cxMe"><button onclick="openKyc()">${I('shield',21)}<span id="cxKyL"></span></button><button onclick="openTune()">${I('tune',21)}Bảng tin</button><button onclick="openSafety()">${I('flag',21)}An toàn</button></div>`);
const layList=$('lay-list'),wall0=[...layList.children];
layList.insertAdjacentHTML('afterbegin','<div id="cxWall"></div>');
function wall(id){
  const list=id==='minhduc'?[]:POSTS.map((p,i)=>[p,i]).filter(([p])=>p.a===id&&p.n===PEOPLE[id].n);
  wall0.forEach(e=>e.style.display=list.length?'none':'');
  $('cxWall').innerHTML=(id==='me'?S.posts.map(postCard).join(''):'')+list.map(([p,i])=>ic(`<div class="card"><div class="p-head"><div class="av" data-av="${id}" style="width:44px;height:44px"></div><div class="p-id"><div class="p-line"><span class="p-name">${p.n}</span><svg class="p-chev" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0F1115" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9.5 6 6 6-6 6"/></svg><span class="topic">${p.tp}</span></div><div class="p-meta">${p.t} · Công khai</div></div>
    <div class="ic-btn" style="background:transparent;width:32px;height:32px;color:var(--mut)" onclick="openSheet('sh-post')">${I('more')}</div></div>
    ${p.txt?`<div class="autobg ${p.txt}"><span>${strip(p.c)}</span></div>`:`<div class="p-text">${p.c}</div><div class="media r" onclick="openPost(${i})"><img src="${uns(p.id,800,620,78)}" alt="" loading="lazy" style="height:284px"></div>`}${acts(parseInt(String(p.l).replace(/\D/g,''),10)||0,24+i,6+i%9)}</div>`)).join('');
  paintAvatars(layList);paintProductTags(layList);revealMedia(layList);
}
const oGo=goProfile;
window.goProfile=function(id){
  if(!PEOPLE[id])return;const c=curView();if(c===vChat||c===vRoom)return jump(()=>goProfile(id));
  if(c!==vFeed&&c!==vProf)c.classList.add('hide','back');SCR.classList.remove('immersive');
  oGo(id);wall(id);$('cxMe').style.display=id==='me'?'':'none';$('composer').style.display=id==='me'?'':'none';
  $('cxKyL').textContent=S.kyc?'Đã định danh':'Định danh';if(id==='me')$('p-verif').style.display=S.kyc?'':'none';
};
document.querySelectorAll('#sh-prof .opt').forEach(o=>{if(/Báo cáo/.test(o.textContent))o.setAttribute('onclick',"openReport('Trang cá nhân '+PEOPLE[cur].n)");if(/Mã QR/.test(o.textContent))o.setAttribute('onclick','openMyQR()');});

/* ============ ĐỊNH DANH (mô phỏng) ============ */
function openKyc(n){
  n=n||(S.kyc?4:1);
  const st=`<div class="cx-steps">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`;
  const b={1:`<p>Định danh giúp mọi người biết họ đang trò chuyện với người thật. Tên hiển thị và mức riêng tư vẫn do bạn chọn.</p><p>Đây là bản mô phỏng: không cần nhập giấy tờ và không thu thập dữ liệu.</p><button class="cx-btn p cx-full" onclick="openKyc(2)">Bắt đầu</button>`,
    2:`<div class="cx-scan">${I('card',84)}</div><p>Đặt thẻ căn cước vào khung hình, giữ máy ổn định.</p><button class="cx-btn p cx-full" onclick="openKyc(3)">Đã quét thẻ</button>`,
    3:`<div class="cx-scan">${I('user',84)}</div><p>Nhìn thẳng vào máy và chớp mắt để xác nhận bạn là người thật.</p><button class="cx-btn p cx-full" onclick="S.kyc=1;save();paintMine();openKyc(4)">Hoàn tất</button>`,
    4:`<div class="cx-ct"><div style="color:var(--red)">${I('shield',64)}</div><p style="margin-top:10px"><b>Tài khoản đã định danh.</b><br>Dấu xác thực hiện cạnh tên bạn trên bài viết và trang cá nhân.</p></div><button class="cx-btn p cx-full" onclick="closeAll();cxHome();goProfile('me')">Xem trang cá nhân</button>`}[n];
  gen('Định danh tài khoản',(n<4?st:'')+b);
}
/* ============ AN TOÀN: báo cáo → theo dõi → khiếu nại ============ */
let rpT='';
function openReport(t){rpT=t;gen('Báo cáo',`<p>${esc(t)}. Bạn gặp vấn đề gì?</p>`+['Lừa đảo hoặc yêu cầu chuyển tiền','Giả mạo người khác','Bán hàng không minh bạch','Nội dung AI không gắn nhãn','Spam hoặc quấy rối'].map(r=>opt('flag',r,`sendReport('${r}')`)).join(''));}
function sendReport(r){S.cases.unshift({id:'BC-'+(20500+S.cases.length*7),x:rpT,why:r,st:0,t:Date.now()});save();openSafety(1);}
function openSafety(fresh){
  gen('Trung tâm an toàn',(fresh?'<p>Đã nhận báo cáo. Bạn theo dõi tiến độ xử lý ở đây.</p>':'<p>Mọi báo cáo và quyết định kiểm duyệt liên quan tới bạn.</p>')+S.cases.map((c,i)=>`<div class="cx-case"><b>${esc(c.x)}</b><small>${c.id} · ${esc(c.why)}</small><div class="cx-tl">${
    c.me?`<div class="ok">Hệ thống gắn cờ tự động</div><div class="${c.st>1?'ok':'now'}">Đã giảm hiển thị</div>${c.st>1?'<div class="now">Đã nhận khiếu nại, người kiểm duyệt đang xem lại (tối đa 24 giờ)</div>':''}`:`<div class="ok">Đã tiếp nhận ${hm(c.t)}</div><div class="now">Người kiểm duyệt đang xem xét</div><div>Thông báo kết quả trong 24 giờ</div>`}</div>${c.me&&c.st<2?`<button class="cx-btn p" style="width:100%" onclick="S.cases[${i}].st=2;save();openSafety()">Gửi khiếu nại</button>`:''}</div>`).join(''),'76%');
}

/* ============ LIVE: khách mời, minigame, xếp hạng ============ */
document.querySelector('#v-liveplay .lp-rail').insertAdjacentHTML('afterbegin',`<div class="lp-act" onclick="openGame()"><i>🎯</i><small>Minigame</small></div><div class="lp-act" onclick="openTop()"><i>🏆</i><small>Xếp hạng</small></div><div class="lp-act" onclick="liveGuest()"><i>👥</i><small>Khách mời</small></div>`);
function liveGuest(){const g=$('cxGuest');if(g){g.remove();toast('Khách mời đã rời phiên live');return;}const k=STREAMS[curStream].av==='minhduc'?'thuha':'minhduc';vPlay.insertAdjacentHTML('beforeend',`<div class="cx-guest" id="cxGuest"><img src="${AVP[k].replace('w=200&h=200','w=300&h=420')}" alt=""><span>${P[k].n}</span></div>`);toast(P[k].n+' đã tham gia live');}
const oLive=openLive;window.openLive=function(i){const g=$('cxGuest');if(g)g.remove();oLive(i);};
const GAME=['buds','sneaker','balo','watch'];let gk=0;
function openGame(){
  const k=GAME[gk%GAME.length],s=SHOP[k],p=priceOf(k),o=[p,Math.round(p*1.35/1e4)*1e4,Math.round(p*.7/1e4)*1e4].sort((a,b)=>(a*7+gk)%13-(b*7+gk)%13);
  gen('Đoán giá đúng',`<div class="cx-ct"><img src="${uns(s.img[0],400,300)}" alt="" style="width:100%;height:170px;object-fit:cover;border-radius:22px"><p style="margin:12px 0"><b>${s.t}</b><br>Điểm của bạn: ${S.pts}</p></div>${o.map(x=>`<button class="cx-btn" style="width:100%;margin-bottom:8px" onclick="guess(${x},${p},this)">${money(x)}</button>`).join('')}`);
}
function guess(x,p,b){const ok=x===p;if(ok){S.pts+=100;save();}b.parentElement.querySelectorAll('.cx-btn').forEach(e=>{e.disabled=true;if(e.textContent===money(p)){e.disabled=false;e.onclick=null;e.classList.add('p');}});toast(ok?'🎉 Chính xác, bạn được 100 điểm':'Chưa đúng, giá là '+money(p));gk++;b.parentElement.insertAdjacentHTML('beforeend','<button class="cx-btn cx-full" onclick="openGame()">Chơi tiếp</button>');}
function openTop(){const n=v=>parseFloat(v.replace(',','.'))*(v.includes('K')?1000:1);gen('Bảng xếp hạng Live',STREAMS.map((s,i)=>[s,i]).sort((a,b)=>n(b[0].v)-n(a[0].v)).map(([s,i],r)=>`<div class="cx-rank" onclick="topGo(${i})"><i>${r+1}</i><div class="av" data-av="${s.n==='Viettel Store'?'vstore':s.av}"></div><div>${s.n}<small>${s.t}</small></div><b style="font-size:13.5px">${s.v}</b></div>`).join(''),'74%');}
function topGo(i){closeAll();if(curView()===vPlay)closeLive();openLive(i);}

/* ============ TÌM KIẾM THEO Ý NGHĨA + BỘ LỌC ============ */
const SEM=[
 [['do an','am thuc','an uong','mon an','quan an'],'bún|phở|cơm|cà phê|cafe|cold brew|lẩu|bánh|nướng|nấu|nồi|bếp|hải sản|món|ấm trà|ăn sáng|đồ ăn'],
 [['du lich','phuot','bien'],'biển|đảo|núi|săn mây|đà lạt|phú quốc|hà giang|ninh bình|hội an|hạ long|sa pa|du lịch|phượt'],
 [['cong nghe','tai nghe','dien thoai'],'tai nghe|điện thoại|đồng hồ|watch|gimbal|sạc|camera|buds'],
 [['nha cua','noi that','goc nha'],'đèn|sofa|bàn trà|trang trí|nội thất|phòng khách|góc nhà'],
 [['thoi trang','quan ao'],'áo|giày|sneaker|túi|balo|thời trang']];
const word=(h,w)=>(' '+h.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ')+' ').includes(' '+w+' ');
const oMatch=grMatch;
window.grMatch=function(){
  if(oMatch.apply(null,arguments))return true;const q=norm(grQuery);
  const g=SEM.find(l=>l[0].some(w=>q.includes(w)));if(!g)return false;
  const hay=strip([...arguments].filter(Boolean).join(' '));return g[1].split('|').some(w=>word(hay,w));
};
let gf={t:0,v:0,p:0,a:''};
document.querySelector('.gr-tabs').insertAdjacentHTML('beforeend','<div class="chips" id="gfBox" style="padding:0 14px 10px"></div>');
const VER=['Minh Đức','Viettel Store','Ninh Bình Travel','Phú Quốc Travel','Tammi Home','Tammi Fashion','Tammi Outdoor'];
const oBuild=buildGRes;
window.buildGRes=function(){
  oBuild();
  const A=['Hà Nội','Phú Quốc','Đà Lạt','Hà Giang'];
  $('gfBox').innerHTML=[['t','Trong 24 giờ'],['v','Đã xác thực'],['p','Phổ biến nhất']].map(([k,l])=>`<div class="chip ${gf[k]?'on':''}" onclick="gf.${k}=!gf.${k};buildGRes()">${l}</div>`).join('')+A.map(a=>`<div class="chip ${gf.a===a?'on':''}" onclick="gf.a=gf.a==='${a}'?'':'${a}';buildGRes()">${a}</div>`).join('');
  const box=$('grGrid'),cs=[...box.children];let n=0;
  const views=c=>{const e=c.querySelector('.gr-views span');if(!e)return 0;const t=e.textContent;return (parseFloat(t.replace(/\./g,'').replace(',','.'))||0)*(t.includes('M')?1e6:t.includes('K')?1e3:1);};
  if(gf.p)cs.sort((a,b)=>views(b)-views(a)).forEach(c=>box.appendChild(c));
  cs.forEach(c=>{const x=c.textContent,ok=(!gf.t||/(phút|giờ) trước|LIVE/.test(x))&&(!gf.v||VER.some(v=>x.includes(v)))&&(!gf.a||norm(x).includes(norm(gf.a)));c.style.display=ok?'':'none';if(ok)n++;});
  $('grNone').style.display=n?'none':'';$('grCount').textContent=n?n+' kết quả cho “'+grQuery+'”, gồm cả nội dung liên quan không gắn hashtag':'';
};

/* ============ NỐI CÁC NÚT CÒN LẠI VÀO CHAT ============ */
window.svSend=function(){
  const i=$('svIn'),t=i.value.trim();if(!t)return;i.value='';i.blur();const s=SV.list[SV.u],it=s.items[SV.i];
  if(!P[s.av]||s.av==='me'){toast('Đã gửi');return;}const c=dmOf(s.av);
  push(c,{f:'me',k:'post',title:it.cap||'Tin của '+s.n,by:'Trả lời Tin',img:U(it.id,500,300),act:null});push(c,{f:'me',k:'text',x:t});autoReply(c,c.msgs[c.msgs.length-1]);toast('Đã gửi vào Trò chuyện');
};
const oaMsg=[...document.querySelectorAll('#v-oa .btn')].find(b=>/Nhắn tin/.test(b.textContent));
if(oaMsg)oaMsg.setAttribute('onclick',"openDM(Object.keys(P).find(k=>P[k].k===oaCur)||'vstore')");
document.querySelectorAll('.mis-b').forEach(b=>{if(/Tuấn Kiệt/.test(b.getAttribute('onclick')||''))b.setAttribute('onclick',"openDM('tuankiet')");});
const oOrder=placeOrder;
window.placeOrder=function(){
  const no='#TM'+(100000+cartCount()*137+ckLines.length),x=ckLines.map(l=>SHOP[l.k].t.split(' — ')[0]+' x'+l.q).join(', '),total=$('ckTotal2').textContent;
  oOrder();const c=dmOf('vstore');push(c,{f:'vstore',k:'order',no,x,total});c.un++;save();
  if(cxRet&&curView()===vFeed){const r=cxRet;cxRet=null;restore(r);}
  refresh();if(room!=='vstore')banner(c);
};
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;const top=document.querySelector('.sheet.on')||$('lb').classList.contains('on');
  if(CL){e.stopImmediatePropagation();endCall();}else if(!top&&!vRoom.classList.contains('hide')){e.stopImmediatePropagation();closeRoom();}
},true);

/* ============ BẢNG TRÌNH BÀY (máy tính) ============ */
const GUIDE=[
 ['Kết nối',[['Nhắn tin 1–1',()=>{openHub('msg');openRoom('thuha');}],['Nhóm và bình chọn',()=>{openHub('msg');openRoom('g-pq');}],['Gọi video',()=>{openHub('call');startCall('thuha',1);}],['Danh bạ, kết bạn',()=>openHub('ppl')],['Chat với OA',()=>{openHub('msg');openRoom('vstore');}],['Cảnh báo lừa đảo',()=>{openHub('msg');if(conv('unk'))openRoom('unk');else toast('Cuộc trò chuyện này đã bị xoá');}]]],
 ['Mạng xã hội',[['Bảng tin',()=>{}],['Tường nhà',()=>goProfile('me')],['Story',()=>openStoryPicker()],['Livestream',()=>openLive(8)],['Tìm “đồ ăn”',()=>{gf={t:0,v:0,p:0,a:''};runGlobalSearch('đồ ăn');}],['Phim ngắn',()=>openDrama(0)],['Thú cưng',()=>{goProfile('me');openPet();}]]],
 ['Công nghệ và niềm tin',[['Tạo ảnh AI',()=>{openComposer();openAIGen();}],['Bộ mẫu Tin',()=>openStory()],['Tuỳ chỉnh bảng tin',()=>openTune()],['Định danh',()=>openKyc()],['Báo cáo, khiếu nại',()=>openSafety()],['Mua hàng',()=>openShop('buds')]]]
];
document.querySelector('.phone').insertAdjacentHTML('beforebegin',`<aside class="guide"><h1>Tammi, quảng trường kết nối</h1><p>Chọn một mục để mở thẳng màn hình đó, hoặc dùng trực tiếp trên điện thoại bên cạnh.</p>${GUIDE.map((g,i)=>`<h2>${g[0]}</h2><div class="gl">${g[1].map((x,j)=>`<button onclick="tour(${i},${j},this)">${x[0]}</button>`).join('')}</div>`).join('')}<div class="ft">Bản demo giao diện. AI, định danh, cuộc gọi, thanh toán và phản hồi của người khác là mô phỏng. Dữ liệu chỉ lưu trên trình duyệt này.<br><button onclick="resetDemo()">Đặt lại dữ liệu demo</button></div></aside>`);
function tour(i,j,b){document.querySelectorAll('.guide .on').forEach(x=>x.classList.remove('on'));b.classList.add('on');cxHome();GUIDE[i][1][j][1]();}

/* ============ KHỞI ĐỘNG ============ */
paintMine();badge();
const clock=()=>{sbar.firstElementChild.textContent=hm(Date.now());};clock();setInterval(clock,2e4);
if(!S.incoming)setTimeout(()=>{const c=conv('haanh')||dmOf('haanh');if(S.incoming)return;S.incoming=1;c.msgs.push({id:nid(),f:'haanh',k:'text',x:'Quỳnh Anh ơi, tối thứ Bảy đi nghe acoustic không? 🎸',t:Date.now()});if(room!=='haanh')c.un++;save();refresh();if(room==='haanh')paintRoom();else banner(c);},14000);

/* ============ KÉO CHUỘT ĐỂ CUỘN (máy tính) ============
   Màn cảm ứng dùng cuộn gốc của trình duyệt; phần này chỉ xử lý chuột: kéo theo trục, có quán tính, hít trang cho thước phim và ảnh sản phẩm. */
(()=>{
  const ph=document.querySelector('.phone'),SKIP='input,textarea,select,[contenteditable="true"],.grab,.sh-h';
  let d=null,raf=0,mv=null,left=0,goal=null,eat=false;
  const scrolls=(el,y)=>{
    if((y?el.scrollHeight-el.clientHeight:el.scrollWidth-el.clientWidth)<2)return false;
    return /auto|scroll/.test(getComputedStyle(el)[y?'overflowY':'overflowX']);
  };
  const find=(el,y)=>{for(;el&&el!==ph;el=el.parentElement)if(scrolls(el,y))return el;return null;};
  // bật lại hít trang thì Chrome kéo về trang cũ, nên phải đặt lại vị trí đích ngay sau đó
  const free=(el,k,to)=>{el.style.scrollSnapType='';if(k){void el[k];el[k]=to;}el.style.scrollBehavior='';};
  const stop=()=>{if(!mv)return null;cancelAnimationFrame(raf);const m=mv;goal?free(m,goal[0],goal[1]):free(m);mv=null;return m;};
  const glide=(el,k,v,snap)=>{
    const max=k==='scrollTop'?el.scrollHeight-el.clientHeight:el.scrollWidth-el.clientWidth;
    const size=k==='scrollTop'?el.clientHeight:el.clientWidth,from=el[k],T=snap?110:325;
    let to=from+v*325;
    if(snap){const p=d.s0/size;to=(Math.abs(v)>.3?Math.round(p)+Math.sign(v):Math.round(from/size))*size;}
    to=Math.max(0,Math.min(max,to));
    if(Math.abs(to-from)<1){el[k]=to;free(el,k,to);return;}
    mv=el;goal=snap?[k,to]:null;left=Math.abs(to-from);let t0=0;
    const step=t=>{
      if(!t0)t0=t;const e=Math.exp(-(t-t0)/T),x=to-(to-from)*e;
      if(Math.abs(to-x)<.6){el[k]=to;free(el,k,to);mv=null;return;}
      el[k]=x;left=Math.abs(to-x);raf=requestAnimationFrame(step);
    };
    raf=requestAnimationFrame(step);
  };
  ph.addEventListener('pointerdown',e=>{
    eat=false;const m=stop(),was=!!m&&left>40&&m.contains(e.target);
    if(e.pointerType!=='mouse'||e.button||e.target.closest(SKIP))return;
    d={t:e.target,x:e.clientX,y:e.clientY,el:null,was,h:[]};
  },true);
  addEventListener('pointermove',e=>{
    if(!d||e.pointerType!=='mouse')return;
    if(!(e.buttons&1)){end();return;}
    const dx=e.clientX-d.x,dy=e.clientY-d.y;
    if(!d.el){
      if(Math.hypot(dx,dy)<6)return;
      const y=Math.abs(dy)>=Math.abs(dx),el=find(d.t,y);
      if(!el){d=null;return;}
      d.el=el;d.k=y?'scrollTop':'scrollLeft';d.v=y;d.s0=el[d.k];d.z=el.currentCSSZoom||1;d.p0=y?d.y+Math.sign(dy)*6:d.x+Math.sign(dx)*6;d.h.push([performance.now()-16,d.p0]);
      d.snap=getComputedStyle(el).scrollSnapType.includes('mandatory');
      el.style.scrollBehavior='auto';el.style.scrollSnapType='none';ph.classList.add('dragging');
    }
    const p=d.v?e.clientY:e.clientX,n=performance.now();
    d.el[d.k]=d.s0-(p-d.p0)/d.z;
    d.h.push([n,p]);while(d.h.length>2&&n-d.h[0][0]>90)d.h.shift();
  });
  function end(){
    if(!d)return;
    if(d.el){
      const n=performance.now(),a=d.h[0],b=d.h[d.h.length-1];
      const v=n-b[0]>60||b[0]-a[0]<1?0:Math.max(-3.2,Math.min(3.2,-(b[1]-a[1])/(b[0]-a[0])/d.z));
      ph.classList.remove('dragging');glide(d.el,d.k,v,d.snap);
    }
    if(d.el||d.was){eat=true;setTimeout(()=>eat=false,60);}
    d=null;
  }
  addEventListener('pointerup',end);addEventListener('pointercancel',end);addEventListener('blur',end);
  addEventListener('click',e=>{if(eat&&ph.contains(e.target)){eat=false;e.preventDefault();e.stopImmediatePropagation();}},true);
  ph.addEventListener('wheel',stop,{passive:true});
  ph.addEventListener('dragstart',e=>e.preventDefault());
  ph.addEventListener('selectstart',e=>{const t=e.target.nodeType===1?e.target:e.target.parentElement;if(t&&!t.closest('input,textarea,[contenteditable="true"]'))e.preventDefault();});
})();
