(function(){
"use strict";
const pictures={
  "main-en": "/connect/images/main-en.png?v=9fe194e4c66c",
  "main-zh": "/connect/images/main-zh.png?v=25162ddc0933",
  "match-en": "/connect/images/match-en.png?v=a559fd70b0ac",
  "match-zh": "/connect/images/match-zh.png?v=00c6d1dfa697",
  "night-en": "/connect/images/night-en.png?v=ceeac7217001",
  "night-zh": "/connect/images/night-zh.png?v=773f27bca1c9",
  "pair-en": "/connect/images/pair-en.png?v=a74c6dbb23bd",
  "pair-zh": "/connect/images/pair-zh.png?v=8df955e41eb1",
  "start-en": "/connect/images/start-en.png?v=944ee784c8d2",
  "start-zh": "/connect/images/start-zh.png?v=70ca08581c63"
};

const $=sel=>document.querySelector(sel), $$=sel=>[...document.querySelectorAll(sel)], root=document.documentElement;
const icon=s=>'<svg aria-hidden="true" class="ico"><use href="#'+s+'"/></svg>';
const host='https://pythonide.xin/connect/';
const en=()=>root.lang==='en', tr=(a,b)=>en()?b:a;
const osNames={mac:'macOS',win:'Windows',linux:'Linux'};
let os=root.dataset.os, step=0, arch='x64',timer;
const help=()=>({
mac:[
[tr('安装并选择文件夹','Install and choose a folder'),tr('打开磁盘映像，将 PythonIDE Connect 拖到“应用程序”后打开。选择或拖入项目文件夹。','Open the disk image, drag PythonIDE Connect to Applications, then open it and choose or drop a project folder.')],
[tr('选择权限，扫码连接','Set access and scan'),tr('选择要共享的目录和读写权限，点「显示配对码」。在手机或 iPad 的 PythonIDE 侧栏中点「连接电脑」，再点「扫码连接电脑」。已有共享目录时，从电脑端「配对设备」进入。','Choose the folders and access levels, then show the pairing code. In PythonIDE on your iPhone or iPad, open the sidebar, choose Connect Computer and scan the code. If you already share a folder, start with Pair Device on the Mac.')],
[tr('核对数字，允许配对','Check the numbers and approve'),tr('确认两端显示的六位数字完全相同，在 Mac 上点「允许配对」。回到手机，点「打开共享文件夹」即可开始。','Make sure the six digits on both screens match. Approve the pairing on your Mac, then open the shared folders in PythonIDE.')]
],
win:[
[tr('安装并打开 Connect','Install and open Connect'),useStore()?tr('在 Windows 电脑上从 Microsoft Store 安装 PythonIDE Connect，然后打开它。已内置运行环境，无需另装 .NET。','Install PythonIDE Connect from Microsoft Store on your PC, then open it. The desktop runtime is included.'):tr('在 Windows x64 电脑上打开官网提供的 EXE，按提示安装后从开始菜单打开。已内置 .NET。','Open the EXE on your x64 PC and follow the setup steps. Launch Connect from Start. The .NET runtime is included.')],
[tr('添加文件夹，扫码连接','Share a folder and scan'),tr('选择项目文件夹，点「添加并配对」，设置权限后点「显示配对码」。打开手机或 iPad 的 PythonIDE，从侧栏进入「连接电脑」，点「扫码连接电脑」。','Choose your project folder and select Add and Pair. Set permissions and show the pairing code. On your iPhone or iPad, open Connect Computer in the PythonIDE sidebar and scan the code.')],
[tr('在 Windows 上确认','Confirm on Windows'),tr('核对两端的六位数字，一致时才允许配对。回到手机，点「打开共享文件夹」。关闭电脑端窗口后，仍可在系统托盘中管理连接。','Only approve the pairing if the six digits match. Open the shared folders on your mobile device. When the window is closed, manage the connection from the system tray.')]
],
linux:[
[tr('选择处理器架构','Choose your architecture'),tr('在电脑终端中查看处理器架构。x86_64 对应 x64，aarch64 对应 ARM64。解压对应的 tar.gz，进入解压目录。','Check your processor in a terminal. Choose x64 for x86_64 or ARM64 for aarch64. Extract the matching tar.gz and change into the extracted directory.')],
[tr('指定项目并扫码','Select a project and scan'),tr('在解压目录运行命令，输入 1，再输入项目文件夹的完整路径。项目默认只读。用 PythonIDE 侧栏「连接电脑」中的「扫码连接电脑」扫描终端显示的配对码。','Run the command in the extracted directory. Enter 1, then the full path to your project folder. Access is read-only by default. Scan the code shown in the terminal from Connect Computer in the PythonIDE sidebar.')],
[tr('核对并检查连接','Confirm and check status'),tr('确认两端的六位数字完全一致后，在电脑终端批准连接。手机上点「打开共享文件夹」。用下方命令查看服务状态。','If the six digits match on both devices, approve in the terminal. Open shared folders in PythonIDE. Use this command to check the service status.')]
]});
function toast(msg){
 clearTimeout(timer);$('#toast').textContent=msg;$('#toast').hidden=false;
 timer=setTimeout(()=>$('#toast').hidden=true,2600);
}
async function copy(value,onSuccess){
 let ok=false;
 try{await navigator.clipboard.writeText(value);ok=true}catch{
 const textarea=document.createElement('textarea');textarea.value=value;textarea.style.cssText='position:fixed;left:-500px;top:0';(document.querySelector('dialog[open]')||document.body).appendChild(textarea);textarea.select();
 try{ok=document.execCommand('copy')}catch{}textarea.remove();
 }
 if(ok){if(onSuccess)onSuccess();else toast(tr('已复制','Copied'))}
 else window.prompt(tr('请手动复制','Copy this text'),value);
}
$('#copyurl').onclick=()=>copy(host);
$('#shareurl').onclick=async()=>{
 if(!navigator.share)return copy(host);
 try{await navigator.share({title:'PythonIDE Connect',url:host})}catch(err){if(err.name!=='AbortError')copy(host)}
};
function menus(){
 $$('button[aria-controls][aria-expanded]:not([data-step])').forEach(b=>{b.setAttribute('aria-expanded','false');const target=document.getElementById(b.getAttribute('aria-controls'));if(target.id==='links')target.classList.remove('open');else target.hidden=true});
}
$$('button[aria-controls]:not([data-step])').forEach(b=>b.onclick=()=>{
 const opening=b.getAttribute('aria-expanded')!=='true'; menus();if(!opening)return;
 b.setAttribute('aria-expanded','true');const target=document.getElementById(b.getAttribute('aria-controls'));if(target.id==='links')target.classList.add('open');else target.hidden=false;
});
document.addEventListener('click',e=>{if(!e.target.closest('button[aria-controls]:not([data-step])'))menus()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){const b=$('button[aria-expanded=true]:not([data-step])');if(b){menus();b.focus()}}
 if($('#zoom').open&&['ArrowLeft','ArrowRight'].includes(e.key))jump(e.key==='ArrowLeft'?-1:1);
});
function renderGuide(){
 const rows=help()[os],sample=$('#sample'),pic=['start','pair','match'][step];
 $$('[data-step]').forEach((b,k)=>{
 b.setAttribute('aria-expanded',String(k===step));b.setAttribute('aria-disabled',String(k===step));b.querySelector('.stepTitle').textContent=rows[k][0];
 const desc=$('#desc'+k);desc.hidden=step!==k;desc.textContent=rows[k][1];
 });
 const label=rows[step][0],lang=en()?'en':'zh';
 $('#stepName').textContent=osNames[os]+'  ·  '+(step+1)+' / 3';
 $('#zoomLabel').textContent=label;
 if(os==='mac'){
 const src=pictures[pic+'-'+lang];$('#magnified').src=src;$('#magnified').alt=label;
 sample.innerHTML='<button class="guidePic '+(step===0?'withlight':'')+'" aria-label="'+tr('放大查看','Enlarge')+'"><img draggable="false" alt="">'+(step===0?'<i></i><i></i><i></i>':'')+'</button>';
 const image=sample.querySelector('img');image.src=src;image.alt=label;
 sample.querySelector('button').onclick=()=>$('#zoom').showModal();
 }else{
 const cmd=['uname -m','./pythonide-connect','./pythonide-connect status'][step];
 const prompt=tr(['x86_64  →  x64\naarch64  →  ARM64','输入 1，然后输入项目文件夹的完整路径。','查看连接状态和已授权设备。'][step],['x86_64  →  x64\naarch64  →  ARM64','Enter 1, then the full path to your project folder.','Check status and authorized devices.'][step]);
 const winTitles=tr(['打开主程序','从手机扫码','完成配对'],['Open the desktop app','Scan from your phone','Finish pairing']);
 const winLines=tr(['PythonIDE Connect.exe','添加并配对 → 显示配对码','允许配对 → 打开共享文件夹'],['PythonIDE Connect.exe','Add and Pair → Show Pairing Code','Approve → Open Shared Folders']);
 const winTips=tr(['打开后可从系统托盘管理连接。','已有共享目录时，直接点「配对设备」。','数字不一致时，请拒绝本次连接。'],['Manage connections from the system tray.','Choose Pair Device if you already share a folder.','Reject the request if the numbers differ.']);
 const panel=document.createElement('div');panel.className='command';
 if(os==='linux'){
 panel.innerHTML='<div class="terminalTop">'+icon('terminal')+'Linux<button class="round" aria-label="'+tr('复制命令','Copy command')+'">'+icon('copy')+'</button></div><code>'+cmd+'</code><p style="white-space:pre-line;margin-top:21px">'+prompt+'</p>';
 panel.querySelector('button').onclick=()=>copy(cmd);
 }else panel.innerHTML='<div class="terminalTop">'+icon('win')+'Windows</div><strong>'+winTitles[step]+'</strong><div class="fileinfo">'+winLines[step]+'</div><p style="margin-top:17px">'+winTips[step]+'</p>';
 sample.replaceChildren(panel);
 }
}
// The public site never guesses a release from its guide, the phone version
// or the newest GitHub tag. A missing, invalid or empty index stays closed.
const feedKey='SwdT1+0yKWjc9ODe/o8MqPDG201F0+xLJrOvmZH/noU=';
const platforms={mac:'macos',win:'windows',linux:'linux'};
let catalog={},feedState='loading';
function bytes(encoded){return Uint8Array.from(atob(encoded),c=>c.charCodeAt(0))}
async function loadReleases(){
 const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),8000);
 try{
  const result=await fetch('/connect/releases.json',{credentials:'omit',redirect:'error',cache:'no-cache',signal:stop.signal});
  if(result.status!==200||Number(result.headers.get('content-length'))>131072)return;
  const reader=result.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true});
  let length=0,body='';
  while(true){
   const {done,value}=await reader.read();if(done)break;
   if((length+=value.length)>131072){await reader.cancel();return}
   body+=decoder.decode(value,{stream:true});
  }
  const e=JSON.parse(body+decoder.decode()),raw=bytes(e.payload);
  const key=await crypto.subtle.importKey('raw',bytes(feedKey),'Ed25519',false,['verify']);
  if(!await crypto.subtle.verify('Ed25519',key,bytes(e.signature),raw))return;
  const index=JSON.parse(decoder.decode(raw));
  if(index.product!=='org.byabu.pythonide.connect'||index.schemaVersion!==1||!index.platforms)return;
  catalog=index.platforms;
  feedState='verified';
 }catch{/* Unverified responses never supply download links. */}
 finally{
  clearTimeout(timer);
  if(feedState==='loading')feedState='unverified';
  renderOS();renderGuide();renderHistory();
 }
}
const requestedChannel=new URLSearchParams(location.search).get('channel');
function useStore(){
 if(requestedChannel==='direct')return false;
 if(requestedChannel==='store'&&catalog.windows?.storeId)return true;
 const win=catalog.windows;
 return win?.channel==='store'||(win?.channel==null&&!!win?.storeId);
}
function releaseFor(system){
 const item=catalog[platforms[system]];
 if(!item||typeof item.version!=='string'||item.version.length>32||!/^\d+\.\d+\.\d+$/.test(item.version)||!Number.isSafeInteger(item.build)||item.build<1||!Number.isSafeInteger(item.minimumBuild)||item.minimumBuild<0||item.minimumBuild>item.build)return null;
 if(system==='win'&&useStore()){
  if(typeof item.storeId!=='string'||!/^[A-Z0-9]{12}$/.test(item.storeId))return null;
  return {item,href:'https://apps.microsoft.com/detail/'+item.storeId+'?mode=direct'};
 }
 if(system==='win'&&item.channel!=='direct')return null;
 const cpu=system==='mac'?'arm64':system==='win'?'x64':arch.toLowerCase();
 const file=item.assets?.[cpu];
 if(!file||!Number.isSafeInteger(file.bytes)||file.bytes<1||file.bytes>134217728||!/^[0-9a-f]{64}$/.test(file.sha256))return null;
 const stem=item.version+'-'+item.build;
 const name='pythonide-connect-'+stem+'-'+(system==='mac'?'macos-arm64.dmg':system==='win'?'windows-x64.exe':'linux-'+cpu+'.tar.gz');
 if(typeof file.url!=='string')return null;
 const repo=file.url.match(/^https:\/\/github\.com\/[a-z0-9_-]+\/[a-z0-9_.-]+\//i);
 if(!repo||repo[0].includes('..')||repo[0].endsWith('/./')||file.url!==repo[0]+'releases/download/v'+stem+'/'+name)return null;
 return {item,file,href:file.url};
}
const downloadLocales={
 "en":{"title":"Desktop apps","download":"Download","guide":"Setup guide","win":"The installer has no Windows publisher signature. Windows may show “Unknown publisher”. Check the SHA-256 after downloading.","mac":"Drag Connect to Applications.","linux":"Extract the archive and check for updates.","copyURL":"Copy URL","copiedURL":"Link copied","close":"Close","updateCheck":"Check for Updates","copyHash":"Copy SHA-256","copied":"Copied"},
 "es":{"title":"Aplicaciones de escritorio","download":"Descargar","guide":"Guía de instalación","win":"El instalador no está firmado. Windows puede mostrar «Editor desconocido». Comprueba el SHA-256.","mac":"Arrastra Connect a Aplicaciones.","linux":"Descomprime el archivo y busca actualizaciones.","copyURL":"Copiar URL","copiedURL":"URL · Copiado","close":"Cerrar","updateCheck":"Buscar actualizaciones","copyHash":"Copiar SHA-256","copied":"Copiado"},
 "pt-BR":{"title":"Aplicativos para computador","download":"Baixar","guide":"Guia de instalação","win":"O instalador não é assinado. O Windows pode exibir “Fornecedor desconhecido”. Confira o SHA-256.","mac":"Arraste o Connect para Aplicativos.","linux":"Extraia o arquivo e verifique se há atualizações.","copyURL":"Copiar URL","copiedURL":"URL · Copiado","close":"Fechar","updateCheck":"Buscar atualizações","copyHash":"Copiar SHA-256","copied":"Copiado"},
 "de":{"title":"Desktop-Apps","download":"Herunterladen","guide":"Installationsanleitung","win":"Die EXE ist nicht signiert. Windows kann „Unbekannter Herausgeber“ anzeigen. Prüfe den SHA-256-Wert.","mac":"Ziehe Connect in den Ordner „Programme“.","linux":"Entpacke das Archiv und suche nach Updates.","copyURL":"Kopieren URL","copiedURL":"URL · Kopiert","close":"Schließen","updateCheck":"Nach Updates suchen","copyHash":"SHA-256 kopieren","copied":"Kopiert"},
 "fr":{"title":"Applications de bureau","download":"Télécharger","guide":"Guide d’installation","win":"Le programme d’installation n’est pas signé. Windows peut indiquer « Éditeur inconnu ». Vérifiez le SHA-256.","mac":"Faites glisser Connect dans Applications.","linux":"Décompressez l’archive et recherchez les mises à jour.","copyURL":"Copier URL","copiedURL":"URL · Copié","close":"Fermer","updateCheck":"Rechercher une mise à jour","copyHash":"Copier SHA-256","copied":"Copié"},
 "zh-Hans":{"title":"电脑端版本","download":"下载","guide":"安装指南","win":"安装包没有 Windows 发布者签名，系统可能显示“未知发布者”。下载后请核对 SHA-256。","mac":"将 Connect 拖入“应用程序”。","linux":"解压后检查更新。","copyURL":"复制 URL","copiedURL":"已复制网址","close":"关闭","updateCheck":"检查更新","copyHash":"复制SHA-256","copied":"已复制"},
 "zh-Hant":{"title":"電腦版","download":"下載","guide":"安裝指南","win":"安裝程式未簽署，Windows 可能會顯示「未知的發行者」。下載後請核對 SHA-256。","mac":"將 Connect 拖入「應用程式」。","linux":"解壓縮後檢查更新。","copyURL":"複製 URL","copiedURL":"已拷貝網址","close":"關閉","updateCheck":"檢查新版本","copyHash":"拷貝SHA-256","copied":"已複製"},
 "ja":{"title":"デスクトップ版","download":"ダウンロード","guide":"設定ガイド","win":"インストーラは未署名です。Windows に「不明な発行元」と表示される場合があります。SHA-256 を確認してください。","mac":"Connect を「アプリケーション」にドラッグします。","linux":"展開したらアップデートを確認してください。","copyURL":"コピー URL","copiedURL":"URL · コピーしました","close":"閉じる","updateCheck":"アップデートを確認","copyHash":"SHA-256をコピー","copied":"コピーしました"},
 "ko":{"title":"데스크톱 앱","download":"다운로드","guide":"설치 가이드","win":"서명되지 않은 설치 파일입니다. Windows에서 ‘알 수 없는 게시자’로 표시할 수 있습니다. SHA-256을 확인하세요.","mac":"Connect를 응용 프로그램 폴더로 드래그하세요.","linux":"압축을 풀고 업데이트를 확인하세요.","copyURL":"복사 URL","copiedURL":"URL · 복사됨","close":"닫기","updateCheck":"업데이트 확인","copyHash":"SHA-256 복사","copied":"복사됨"},
 "ru":{"title":"Приложения для компьютера","download":"Скачать","guide":"Инструкция по установке","win":"Установщик не подписан. Windows может показать «Неизвестный издатель». Проверьте SHA-256.","mac":"Перетащите Connect в «Программы».","linux":"Распакуйте архив и проверьте наличие обновлений.","copyURL":"Копировать URL","copiedURL":"URL · Скопировано","close":"Закрыть","updateCheck":"Проверить обновления","copyHash":"Скопировать SHA-256","copied":"Скопировано"},
 "vi":{"title":"Ứng dụng máy tính","download":"Tải xuống","guide":"Hướng dẫn cài đặt","win":"Trình cài đặt chưa được ký. Windows có thể hiển thị “Nhà phát hành không xác định”. Hãy kiểm tra SHA-256.","mac":"Kéo Connect vào Ứng dụng.","linux":"Giải nén và kiểm tra bản cập nhật.","copyURL":"Sao chép URL","copiedURL":"URL · Đã sao chép","close":"Đóng","updateCheck":"Kiểm tra bản cập nhật","copyHash":"Sao chép SHA-256","copied":"Đã sao chép"},
 "id":{"title":"Aplikasi desktop","download":"Unduh","guide":"Panduan instalasi","win":"Penginstal belum ditandatangani. Windows mungkin menampilkan “Penerbit tidak dikenal”. Periksa SHA-256.","mac":"Seret Connect ke Aplikasi.","linux":"Ekstrak arsip dan periksa pembaruan.","copyURL":"Salin URL","copiedURL":"URL · Disalin","close":"Tutup","updateCheck":"Periksa pembaruan","copyHash":"Salin SHA-256","copied":"Disalin"},
 "it":{"title":"App desktop","download":"Scarica","guide":"Guida all’installazione","win":"Il programma di installazione non è firmato. Windows può mostrare “Autore sconosciuto”. Verifica lo SHA-256.","mac":"Trascina Connect in Applicazioni.","linux":"Estrai l’archivio e controlla gli aggiornamenti.","copyURL":"Copia URL","copiedURL":"URL · Copiato","close":"Chiudi","updateCheck":"Cerca aggiornamenti","copyHash":"Copia SHA-256","copied":"Copiato"},
 "th":{"title":"แอปเดสก์ท็อป","download":"ดาวน์โหลด","guide":"คู่มือการติดตั้ง","win":"ตัวติดตั้งไม่มีลายเซ็น Windows อาจแสดง “ผู้เผยแพร่ที่ไม่รู้จัก” โปรดตรวจสอบ SHA-256","mac":"ลาก Connect ไปยังแอปพลิเคชัน","linux":"แตกไฟล์แล้วตรวจหารายการอัปเดต","copyURL":"คัดลอก URL","copiedURL":"URL · คัดลอกแล้ว","close":"ปิด","updateCheck":"ตรวจสอบอัปเดต","copyHash":"คัดลอก SHA-256","copied":"คัดลอกแล้ว"},
 "pl":{"title":"Aplikacje komputerowe","download":"Pobierz","guide":"Instrukcja instalacji","win":"Instalator nie ma podpisu. Windows może wyświetlić „Nieznany wydawca”. Sprawdź sumę SHA-256.","mac":"Przeciągnij Connect do folderu Aplikacje.","linux":"Rozpakuj archiwum i sprawdź aktualizacje.","copyURL":"Kopiuj URL","copiedURL":"URL · Skopiowano","close":"Zamknij","updateCheck":"Sprawdź uaktualnienia","copyHash":"Kopiuj SHA-256","copied":"Skopiowano"},
 "tr":{"title":"Masaüstü uygulamaları","download":"İndir","guide":"Kurulum kılavuzu","win":"Yükleyici imzasızdır. Windows “Bilinmeyen yayımcı” uyarısı gösterebilir. SHA-256 değerini doğrulayın.","mac":"Connect’i Uygulamalar klasörüne sürükleyin.","linux":"Arşivi açıp güncellemeleri denetleyin.","copyURL":"Kopyala URL","copiedURL":"URL · Kopyalandı","close":"Kapat","updateCheck":"Güncellemeleri denetle","copyHash":"SHA-256 öğesini kopyala","copied":"Kopyalandı"},
 "uk":{"title":"Програми для комп’ютера","download":"Завантажити","guide":"Посібник зі встановлення","win":"Інсталятор не підписано. Windows може показати «Невідомий видавець». Перевірте SHA-256.","mac":"Перетягніть Connect до папки «Програми».","linux":"Розпакуйте архів і перевірте оновлення.","copyURL":"Копіювати URL","copiedURL":"URL · Скопійовано","close":"Закрити","updateCheck":"Перевірити оновлення","copyHash":"Копіювати SHA-256","copied":"Скопійовано"},
 "nl":{"title":"Desktopapps","download":"Downloaden","guide":"Installatiehandleiding","win":"Het installatiebestand is niet ondertekend. Windows kan ‘Onbekende uitgever’ tonen. Controleer de SHA-256.","mac":"Sleep Connect naar Apps.","linux":"Pak het bestand uit en controleer op updates.","copyURL":"Kopieer URL","copiedURL":"URL · Gekopieerd","close":"Sluit","updateCheck":"Zoek naar updates","copyHash":"Kopieer SHA-256","copied":"Gekopieerd"},
 "sv":{"title":"Datorappar","download":"Hämta","guide":"Installationsguide","win":"Installationsprogrammet är osignerat. Windows kan visa ”Okänd utgivare”. Kontrollera SHA-256.","mac":"Dra Connect till Program.","linux":"Packa upp arkivet och sök efter uppdateringar.","copyURL":"Kopiera URL","copiedURL":"URL · Kopierat","close":"Stäng","updateCheck":"Sök efter uppdateringar","copyHash":"Kopiera SHA-256","copied":"Kopierat"},
 "ms":{"title":"Aplikasi desktop","download":"Muat turun","guide":"Panduan pemasangan","win":"Pemasang tidak ditandatangani. Windows mungkin memaparkan “Penerbit tidak diketahui”. Semak SHA-256.","mac":"Seret Connect ke Aplikasi.","linux":"Ekstrak arkib dan semak kemas kini.","copyURL":"Salin URL","copiedURL":"URL · Disalin","close":"Tutup","updateCheck":"Semak kemas kini","copyHash":"Salin SHA-256","copied":"Disalin"},
 "hi":{"title":"डेस्कटॉप ऐप","download":"डाउनलोड करें","guide":"इंस्टॉलेशन गाइड","win":"इंस्टॉलर पर डिजिटल हस्ताक्षर नहीं हैं। Windows “अज्ञात प्रकाशक” दिखा सकता है। SHA-256 की जाँच करें।","mac":"Connect को ऐप्लिकेशन फ़ोल्डर में खींचें।","linux":"फ़ाइल निकालें और अपडेट जाँचें।","copyURL":"कॉपी करें URL","copiedURL":"URL · कॉपी हो गया","close":"बंद करें","updateCheck":"अपडेट की जाँच करें","copyHash":"SHA-256 कॉपी करें","copied":"कॉपी हो गया"},
 "kk":{"title":"Компьютер қолданбалары","download":"Жүктеп алу","guide":"Орнату нұсқаулығы","win":"Орнатушыға қол қойылмаған. Windows «Белгісіз баспагер» деп көрсетуі мүмкін. SHA-256 мәнін тексеріңіз.","mac":"Connect қолданбасын «Қолданбалар» қалтасына сүйреңіз.","linux":"Мұрағатты ашып, жаңартуларды тексеріңіз.","copyURL":"Көшіру URL","copiedURL":"URL · Көшірілді","close":"Жабу","updateCheck":"Жаңартуларды тексеру","copyHash":"SHA-256 мәнін көшіру","copied":"Көшірілді"},
 "fil":{"title":"Mga desktop app","download":"I-download","guide":"Gabay sa pag-install","win":"Walang digital na lagda ang installer. Maaaring ipakita ng Windows ang “Unknown publisher”. Suriin ang SHA-256.","mac":"I-drag ang Connect sa Applications.","linux":"I-extract ang archive at tingnan kung may mga update.","copyURL":"Kopyahin URL","copiedURL":"URL · Nakopya","close":"Isara","updateCheck":"Tingnan kung may update","copyHash":"Kopyahin ang SHA-256","copied":"Nakopya"},
 "az":{"title":"Masaüstü tətbiqləri","download":"Endir","guide":"Quraşdırma təlimatı","win":"Quraşdırıcı imzalanmayıb. Windows “Naməlum naşir” göstərə bilər. SHA-256 dəyərini yoxlayın.","mac":"Connect-i Tətbiqlər qovluğuna sürüşdürün.","linux":"Arxivi açın və yeniləmələri yoxlayın.","copyURL":"Köçür URL","copiedURL":"URL · Köçürüldü","close":"Bağla","updateCheck":"Yeniləmələri yoxla","copyHash":"SHA-256 mətnini kopyala","copied":"Köçürüldü"},
 "uz":{"title":"Kompyuter ilovalari","download":"Yuklab olish","guide":"Oʻrnatish qoʻllanmasi","win":"Oʻrnatuvchi imzolanmagan. Windows “Nomaʼlum noshir” deb koʻrsatishi mumkin. SHA-256 qiymatini tekshiring.","mac":"Connect’ni Ilovalar jildiga torting.","linux":"Arxivni oching va yangilanishlarni tekshiring.","copyURL":"Nusxalash URL","copiedURL":"URL · Nusxalandi","close":"Yopish","updateCheck":"Yangilanishlarni tekshirish","copyHash":"SHA-256 ni nusxalash","copied":"Nusxalandi"},
 "ky":{"title":"Компьютер колдонмолору","download":"Жүктөп алуу","guide":"Орнотуу нускамасы","win":"Орноткучка кол коюлган эмес. Windows «Белгисиз жарыялоочу» деп көрсөтүшү мүмкүн. SHA-256 маанисин текшериңиз.","mac":"Connect колдонмосун «Колдонмолор» папкасына сүйрөңүз.","linux":"Архивди ачып, жаңыртууларды текшериңиз.","copyURL":"Көчүрүү URL","copiedURL":"URL · Көчүрүлдү","close":"Жабуу","updateCheck":"Жаңыртууларды текшерүү","copyHash":"SHA-256 көчүрүү","copied":"Көчүрүлдү"},
 "cs":{"title":"Aplikace pro počítač","download":"Stáhnout","guide":"Průvodce instalací","win":"Instalační soubor není podepsaný. Windows může zobrazit „Neznámý vydavatel“. Ověřte SHA-256.","mac":"Přetáhněte Connect do složky Aplikace.","linux":"Rozbalte archiv a vyhledejte aktualizace.","copyURL":"Kopírovat URL","copiedURL":"URL · Zkopírováno","close":"Zavřít","updateCheck":"Vyhledat aktualizace","copyHash":"Kopírovat SHA-256","copied":"Zkopírováno"},
 "ro":{"title":"Aplicații desktop","download":"Descarcă","guide":"Ghid de instalare","win":"Programul de instalare nu este semnat. Windows poate afișa „Editor necunoscut”. Verifică SHA-256.","mac":"Trage Connect în Aplicații.","linux":"Dezarhivează și caută actualizări.","copyURL":"Copiază URL","copiedURL":"URL · Copiat","close":"Închide","updateCheck":"Caută actualizări","copyHash":"Copiază SHA-256","copied":"Copiat"},
 "sk":{"title":"Aplikácie pre počítač","download":"Stiahnuť","guide":"Návod na inštaláciu","win":"Inštalátor nie je podpísaný. Windows môže zobraziť „Neznámy vydavateľ“. Overte SHA-256.","mac":"Potiahnite Connect do priečinka Aplikácie.","linux":"Rozbaľte archív a skontrolujte aktualizácie.","copyURL":"Kopírovať URL","copiedURL":"URL · Skopírované","close":"Zavrieť","updateCheck":"Vyhľadať aktualizácie","copyHash":"Kopírovať SHA-256","copied":"Skopírované"},
 "km":{"title":"កម្មវិធីកុំព្យូទ័រ","download":"ទាញយក","guide":"មគ្គុទ្ទេសក៍ដំឡើង","win":"កម្មវិធីដំឡើងមិនមានហត្ថលេខាឌីជីថលទេ។ Windows អាចបង្ហាញ «អ្នកបោះពុម្ពមិនស្គាល់»។ សូមផ្ទៀងផ្ទាត់ SHA-256។","mac":"អូស Connect ទៅក្នុងថតកម្មវិធី។","linux":"ពន្លាឯកសារ ហើយពិនិត្យបច្ចុប្បន្នភាព។","copyURL":"ចម្លង URL","copiedURL":"URL · បានចម្លង","close":"បិទ","updateCheck":"ពិនិត្យរកកំណែថ្មី","copyHash":"ចម្លង SHA-256","copied":"បានចម្លង"},
 "hy":{"title":"Համակարգչային հավելվածներ","download":"Ներբեռնել","guide":"Տեղադրման ուղեցույց","win":"Տեղադրիչը ստորագրված չէ։ Windows-ը կարող է ցույց տալ «Անհայտ հրատարակիչ»։ Ստուգեք SHA-256-ը։","mac":"Connect-ը քաշեք «Ծրագրեր» պանակ։","linux":"Բացեք արխիվը և ստուգեք թարմացումները։","copyURL":"Պատճենել URL","copiedURL":"URL · Պատճենվել է","close":"Փակել","updateCheck":"Ստուգել թարմացումները","copyHash":"Պատճենել SHA-256","copied":"Պատճենվել է"},
 "el":{"title":"Εφαρμογές υπολογιστή","download":"Λήψη","guide":"Οδηγός εγκατάστασης","win":"Το πρόγραμμα εγκατάστασης δεν έχει υπογραφή. Τα Windows μπορεί να εμφανίσουν «Άγνωστος εκδότης». Ελέγξτε το SHA-256.","mac":"Σύρετε το Connect στις Εφαρμογές.","linux":"Αποσυμπιέστε το αρχείο και ελέγξτε για ενημερώσεις.","copyURL":"Αντιγραφή URL","copiedURL":"URL · Αντιγράφηκε","close":"Κλείσιμο","updateCheck":"Έλεγχος για ενημερώσεις","copyHash":"Αντιγραφή SHA-256","copied":"Αντιγράφηκε"},
 "hu":{"title":"Asztali alkalmazások","download":"Letöltés","guide":"Telepítési útmutató","win":"A telepítő nincs aláírva. A Windows „Ismeretlen közzétevő” üzenetet jeleníthet meg. Ellenőrizze az SHA-256 értéket.","mac":"Húzza a Connectet az Alkalmazások mappába.","linux":"Csomagolja ki az archívumot, és keressen frissítéseket.","copyURL":"Másolás URL","copiedURL":"URL · Másolva","close":"Bezárás","updateCheck":"Frissítések keresése","copyHash":"SHA-256 másolása","copied":"Másolva"},
 "fi":{"title":"Työpöytäsovellukset","download":"Lataa","guide":"Asennusohje","win":"Asennusohjelmalla ei ole allekirjoitusta. Windows voi näyttää tekstin ”Tuntematon julkaisija”. Tarkista SHA-256.","mac":"Vedä Connect Ohjelmat-kansioon.","linux":"Pura paketti ja tarkista päivitykset.","copyURL":"Kopioi URL","copiedURL":"URL · Kopioitu","close":"Sulje","updateCheck":"Tarkista päivitykset","copyHash":"Kopioi SHA-256","copied":"Kopioitu"},
 "da":{"title":"Computerapps","download":"Hent","guide":"Installationsvejledning","win":"Installationsprogrammet er ikke signeret. Windows kan vise ”Ukendt udgiver”. Kontrollér SHA-256.","mac":"Træk Connect til Programmer.","linux":"Pak arkivet ud, og søg efter opdateringer.","copyURL":"Kopier URL","copiedURL":"URL · Kopieret","close":"Luk","updateCheck":"Søg efter opdateringer","copyHash":"Kopiér SHA-256","copied":"Kopieret"},
 "ar":{"title":"تطبيقات الكمبيوتر","download":"تنزيل","guide":"دليل التثبيت","win":"ملف التثبيت غير موقّع وقد يعرض Windows عبارة «ناشر غير معروف». تحقّق من قيمة SHA-256 بعد التنزيل.","mac":"اسحب Connect إلى مجلد التطبيقات.","linux":"فكّ ضغط الأرشيف وتحقّق من التحديثات.","copyURL":"نسخ الرابط","copiedURL":"تم نسخ الرابط","close":"إغلاق","updateCheck":"البحث عن تحديثات","copyHash":"نسخ SHA-256","copied":"تم النسخ"}
};
// Only the download dialog uses the full desktop language set. Never route a
// request using translated content or user-provided URLs.
function savedGuideLanguage(){
 try{return localStorage.getItem('pythonide_site_lang')}catch{return null}
}
function downloadLanguage(){
 const q=new URLSearchParams(location.search);
 const raw=q.get('locale')||(!q.get('lang')&&!savedGuideLanguage()&&navigator.language)||'';
 const exact=Object.keys(downloadLocales).find(code=>code.toLowerCase()===raw.toLowerCase());
 if(exact)return exact;
 if(/^zh-(TW|HK|MO|Hant)\b/i.test(raw))return 'zh-Hant';
 const base=raw.toLowerCase().split('-')[0];
 if(base==='zh')return 'zh-Hans';
 if(base==='pt')return 'pt-BR';
 if(Object.hasOwn(downloadLocales,base))return base;
 return en()?'en':'zh-Hans';
}
let language=downloadLanguage();
const strings=()=>downloadLocales[language];
const bilingual=()=>language==='en'||language==='zh-Hans';
function releaseCopy(item){
 const body=item.notes?.[language]??item.notes?.en;
 return typeof body==='string'&&body.length<=480?body:'';
}
function copyLabel(){
 return bilingual()?tr('\u590d\u5236\u7535\u8111\u4e0b\u8f7d\u9875\u94fe\u63a5','Copy desktop page link'):strings().copyURL;
}
function translateDialog(){
 const d=$('#downloads'),s=strings();
 d.lang=language;
 d.dir=language==='ar'?'rtl':'ltr';
 $('#dlTitle').textContent=s.title;
 $('#downloads .close').setAttribute('aria-label',s.close);
 $('#downloads .osline').setAttribute('aria-label',s.title);
 $('#start span').textContent=bilingual()?tr('\u67e5\u770b\u8fde\u63a5\u6307\u5357','View setup guide'):s.guide;
 if(bilingual())return;
 const info={mac:'macOS 14.5+ \u00b7 DMG',win:'Windows 10 (2004+) / 11 \u00b7 '+(useStore()?'Microsoft Store':'EXE'),linux:'glibc 2.28+ \u00b7 tar.gz'};
 $('#osInfo').textContent=info[os];
 $('#install').textContent={mac:s.mac+' '+s.updateCheck,win:useStore()?'Microsoft Store \u00b7 x64 \u00b7 .NET':s.win+' '+s.updateCheck,linux:s.linux}[os];
 if(os==='linux'){
  const cmd=document.createElement('code');
  cmd.dir='ltr';cmd.textContent='uname -m \u00b7 x86_64 \u2192 x64 \u00b7 aarch64 \u2192 ARM64\n./pythonide-connect\n./pythonide-connect check-update';
  $('#install').append(cmd);
 }
}
function renderHistory(){
 const groups=new Map();
 for(const system of Object.keys(platforms)){
  const entry=releaseFor(system);
  if(!entry)continue;
  const {version,build}=entry.item,body=releaseCopy(entry.item);
  const key=JSON.stringify([version,build,body]);
  if(!groups.has(key))groups.set(key,{version,build,body,names:[]});
  groups.get(key).names.push(osNames[system]);
 }
 if(!groups.size)return;
 const rows=[];
 for(const {version,build,body,names} of groups.values()){
  const p=document.createElement('p'),title=document.createElement('b');
  title.textContent=(names.length===3?'PythonIDE Connect':names.join(' / '))+' '+version+' ('+build+')';
  p.append(title);
  if(body){
   const content=document.createElement('bdi');
   content.textContent=body;content.lang=language;content.dir='auto';
   p.append(document.createElement('br'),content);
  }
  rows.push(p);
 }
 $('#versionHistory').replaceChildren(...rows);
}
function desktopLink(){
 const url=new URL(host);
 url.searchParams.set('platform',platforms[os]);
 if(os==='win')url.searchParams.set('channel',useStore()?'store':'direct');
 if(os==='linux')url.searchParams.set('arch',arch);
 url.searchParams.set('locale',language);
 url.hash='downloads';
 return url.href;
}
const handoff=$('#handoffRelease');
let copied;
handoff.onclick=()=>{
 const url=desktopLink();
 if(!releaseFor(os))return;
 copy(url,()=>{
  if(url!==desktopLink())return;
  clearTimeout(copied);
  handoff.textContent=bilingual()?tr('链接已复制','Link copied'):strings().copiedURL;
  copied=setTimeout(()=>{handoff.textContent=copyLabel()},2200);
 });
};
const copyHash=$('#copyHash');
let resetHash;
copyHash.onclick=()=>{
 const digest=releaseFor(os)?.file?.sha256;
 if(!digest)return;
 copy(digest,()=>{
  if(releaseFor(os)?.file?.sha256!==digest)return;
  clearTimeout(resetHash);
  copyHash.innerHTML=icon('ok');
  copyHash.setAttribute('aria-label',strings().copied);
  resetHash=setTimeout(setCopyLabel,1800);
 });
};
function setCopyLabel(){
 clearTimeout(resetHash);
 copyHash.innerHTML=icon('copy');
 copyHash.setAttribute('aria-label',strings().copyHash);
 copyHash.title=strings().copyHash;
}
function renderRelease(){
 const entry=releaseFor(os),button=$('#getRelease');
 const box=$('#checks'),notes=$('#changes'),get=$('#download');
 get.innerHTML=icon(root.dataset.os)+'<span>'+tr('下载 '+osNames[root.dataset.os]+' 版','Download for '+osNames[root.dataset.os])+'</span>'+icon('arrow').replace('class="ico"','class="ico dlmark"');
 clearTimeout(copied);
 handoff.hidden=!entry||root.dataset.mobile!=='true';
 handoff.textContent=copyLabel();
 button.classList.toggle('secondary',!handoff.hidden);
 button.hidden=$('#integrity').hidden=notes.hidden=true;button.removeAttribute('href');box.textContent='';notes.textContent='';
 const failed=feedState==='unverified';
 $('#officialReleases').hidden=!failed;
 $('#start').classList.toggle('secondary',!!entry||failed);
 $('.releaseState').hidden=feedState==='loading';
 $('#downloads').setAttribute('aria-busy',String(feedState==='loading'));
 translateDialog();
 const info=$('#fileInfo');
 info.dir=entry&&language==='ar'?'ltr':'auto';
 $('#releaseLabel').textContent=entry?'PythonIDE Connect '+entry.item.version:strings().title;
 if(!entry){
  info.textContent=failed?tr('无法验证下载信息。请在 GitHub 发行页核对版本和 SHA-256。','The download details could not be verified. Check the version and SHA-256 on GitHub Releases.'):strings().guide;
  return;
 }
 const {item,file,href}=entry;
 info.textContent=file?(file.bytes/1048576).toFixed(1)+' MiB · '+tr('构建 ','Build ')+item.build:tr('由 Microsoft Store 安装和更新','Installed and updated by Microsoft Store');
 button.textContent=os==='win'&&!file?tr('从 Microsoft Store 安装','Install from Microsoft Store'):tr('下载 '+osNames[os]+' 版','Download for '+osNames[os]);
 if(!bilingual()){
  info.textContent=file?(file.bytes/1048576).toFixed(1)+' MiB · '+item.version+' ('+item.build+')':'Microsoft Store';
  button.textContent=strings().download+' · '+(file?osNames[os]:'Microsoft Store');
 }
 button.href=href;button.hidden=false;
 if(file){box.textContent=file.sha256;setCopyLabel();$('#integrity').hidden=false}
 const detail=releaseCopy(item);
 if(detail){notes.textContent=detail;notes.hidden=false}
}
function renderOS(){
 $$('[data-platform]').forEach(b=>b.setAttribute('aria-pressed',String(os===b.dataset.platform)));
 $$('[data-arch]').forEach(b=>b.setAttribute('aria-pressed',String(arch===b.dataset.arch)));
 $('.arch').hidden=os!=='linux';
 const names=osNames[os];
 $('#osLabel').textContent=names+' · '+({mac:'Apple silicon',win:'x64',linux:arch})[os];
 $('#osLogo').innerHTML=icon(os);
 $('#osInfo').textContent={mac:tr('macOS 14.5 或更高版本 · DMG','macOS 14.5 or later · DMG'),win:'Windows 10 (2004+) / 11 · '+(useStore()?'Microsoft Store':'EXE'),linux:tr('glibc 2.28 或更高版本 · tar.gz','glibc 2.28 or later · tar.gz')}[os];
 $('#install').textContent={mac:tr('打开磁盘映像，将 Connect 拖入“应用程序”。可以在设置中检查更新。','Open the disk image and drag Connect to Applications. Check for updates in Settings.'),win:useStore()?tr('支持 x64，已内置 .NET。由 Microsoft Store 提供更新。','For x64 PCs. Includes .NET. Updates come from Microsoft Store.'):tr('仅为当前用户安装，已内置 .NET。安装包没有 Windows 发布者签名，系统可能显示“未知发布者”。下载后请核对 SHA-256。可在设置中检查更新。','Installs for your account with .NET included. The EXE has no Windows publisher signature. Windows may show “Unknown publisher”. Check the SHA-256 after downloading. Check for updates in Settings.'),linux:tr('运行 uname -m，x86_64 选 x64，aarch64 选 ARM64。解压后在终端运行 ./pythonide-connect，输入 1 选择项目。','Run uname -m. Choose x64 for x86_64 or ARM64 for aarch64. Extract the archive, run ./pythonide-connect and enter 1 to select a project.')}[os];
 renderRelease();
}
function selectOS(v){
 if(os!==v){os=v;step=0}
 renderOS();renderGuide();
 if($('#downloads').open)$('#downloads').scrollTop=0;
}
function showDownloads(v){menus();selectOS(v);$('#downloads').showModal();$('#downloads').scrollTop=0}
$('#download').onclick=()=>showDownloads(root.dataset.os);
$$('[data-dl]').forEach(b=>b.onclick=()=>showDownloads(os));
$$('[data-pick]').forEach(b=>b.onclick=()=>showDownloads(b.dataset.pick));
$$('[data-arch]').forEach(b=>b.onclick=()=>{arch=b.dataset.arch;renderOS()});
$$('[data-platform]').forEach(b=>b.onclick=()=>selectOS(b.dataset.platform));
$$('[data-dismiss]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('dialog').forEach(d=>d.addEventListener('click',e=>{
 const a=d.getBoundingClientRect();
 if(e.target===d&&(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom))d.close();
}));
$('#start').onclick=()=>{$('#downloads').close();step=0;renderGuide();$('#guide').scrollIntoView({block:'start'});history.replaceState(null,'','#guide');$('#guide').focus({preventScroll:true})};
function jump(n){step=(step+n+3)%3;renderGuide()}
$$('[data-jump]').forEach(b=>b.onclick=()=>jump(+b.dataset.jump));
$$('[data-step]').forEach(b=>b.onclick=()=>{if(step!==+b.dataset.step){step=+b.dataset.step;renderGuide()}});
function paint(){
 $$('[data-label]').forEach(x=>{const a=x.dataset.label.split('|');x.setAttribute('aria-label',tr(a[0],a[1]))});
 $$('[data-lang]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.lang===root.lang)));
 $$('[data-asset]').forEach(x=>x.src=pictures[x.dataset.asset+'-'+tr('zh','en')]);
 document.title='PythonIDE Connect · '+tr('连接电脑','Connect your computer');
 const meta=$('meta[name="description"]');
 meta.content=en()?meta.dataset.en:meta.dataset.zh;
 $('meta[property="og:title"]').content=document.title;
 $('meta[property="og:description"]').content=meta.content;
 $('link[rel="canonical"]').href=host+(en()?'?lang=en':'');
 $('meta[property="og:url"]').content=$('link[rel="canonical"]').href;
 $('#appearance').setAttribute('aria-pressed',String(root.dataset.theme==='dark'));
 renderOS();renderGuide();renderHistory();
}
function remember(key,value){try{localStorage.setItem('pythonide_site_'+key,value)}catch{}}
$$('[data-lang]').forEach(b=>b.onclick=()=>{
 root.lang=b.dataset.lang;
 const code=en()?'en':'zh';
 remember('lang',code);
 const url=new URL(location.href);
 url.searchParams.set('lang',code);
 url.searchParams.delete('locale');
 language=en()?'en':'zh-Hans';
 history.replaceState(null,'',url);
 paint();$('.lang').focus();
});
$('#appearance').onclick=()=>{
 const dark=root.dataset.theme!=='dark';
 root.dataset.theme=dark?'dark':'light';
 remember('theme',root.dataset.theme);
 $('#appearance').setAttribute('aria-pressed',String(dark));
};
function updateNav(){
 const anchors=$$('#links a');
 let at=0;
 for(let k=0;k<anchors.length;k++){if($(anchors[k].hash).getBoundingClientRect().top<=112)at=k}
 if(Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-2)at=anchors.length-1;
 anchors.forEach((a,k)=>{if(k===at)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
let frame=0;window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;updateNav()})},{passive:true});
let touch=null;
$('.stageview').addEventListener('touchstart',evt=>{touch=evt.touches.length===1?evt.touches[0]:null},{passive:true});
$('.stageview').addEventListener('touchend',evt=>{
 const first=touch;touch=null;if(!first||!evt.changedTouches.length||evt.touches.length)return;
 const x=evt.changedTouches[0].clientX-first.clientX,y=evt.changedTouches[0].clientY-first.clientY;
 if(Math.abs(x)>49&&Math.abs(x)>Math.abs(y)*1.5)jump(x>0?-1:1);
},{passive:true});
$('.stageview').addEventListener('touchcancel',()=>{touch=null},{passive:true});
paint();updateNav();
const requested=new URLSearchParams(location.search).get('platform');
const destination=Object.keys(platforms).find(k=>platforms[k]===requested);
if(location.hash==='#downloads'){
 if(destination==='linux'&&new URLSearchParams(location.search).get('arch')?.toLowerCase()==='arm64')arch='ARM64';
 showDownloads(destination||os);
}
loadReleases();
})();
