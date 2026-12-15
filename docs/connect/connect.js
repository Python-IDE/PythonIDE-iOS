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
[tr('安装并选择文件夹','Install and choose a folder'),tr('在 Mac 上解压并打开 PythonIDE Connect。点「选择文件夹」或拖入项目，首次连接时点「添加并配对」。','Unzip and open PythonIDE Connect on your Mac. Select or drag in a project folder. For your first connection, choose Add and Pair.')],
[tr('选择权限，扫码连接','Set access and scan'),tr('选择要共享的目录和读写权限，点「显示配对码」。在手机或 iPad 的 PythonIDE 侧栏中点「连接电脑」，再点「扫码连接电脑」。已有共享目录时，从电脑端「配对设备」进入。','Choose the folders and access levels, then show the pairing code. In PythonIDE on your iPhone or iPad, open the sidebar, choose Connect Computer and scan the code. If you already share a folder, start with Pair Device on the Mac.')],
[tr('核对数字，允许配对','Check the numbers and approve'),tr('确认两端显示的六位数字完全相同，在 Mac 上点「允许配对」。回到手机，点「打开共享文件夹」即可开始。','Make sure the six digits on both screens match. Approve the pairing on your Mac, then open the shared folders in PythonIDE.')]
],
win:[
[tr('安装运行时并解压','Set up the Windows app'),tr('安装 .NET 8 桌面运行时 x64。完整解压 Windows 版，双击名称中带空格的 PythonIDE Connect.exe。请将同目录的服务程序保留在原处。','Install .NET 8 Desktop Runtime x64. Extract the entire ZIP and open PythonIDE Connect.exe, the file with a space in its name. Keep the companion service in the same folder.')],
[tr('添加文件夹，扫码连接','Share a folder and scan'),tr('选择项目文件夹，点「添加并配对」，设置权限后点「显示配对码」。打开手机或 iPad 的 PythonIDE，从侧栏进入「连接电脑」，点「扫码连接电脑」。','Choose your project folder and select Add and Pair. Set permissions and show the pairing code. On your iPhone or iPad, open Connect Computer in the PythonIDE sidebar and scan the code.')],
[tr('在 Windows 上确认','Confirm on Windows'),tr('核对两端的六位数字，一致时才允许配对。回到手机，点「打开共享文件夹」。关闭电脑端窗口后，仍可在系统托盘中管理连接。','Only approve the pairing if the six digits match. Open the shared folders on your mobile device. When the window is closed, manage the connection from the system tray.')]
],
linux:[
[tr('选择处理器架构','Choose your architecture'),tr('在电脑终端中查看处理器架构。x86_64 对应 x64，aarch64 对应 ARM64。解压对应的 tar.gz，进入解压目录。','Check your processor in a terminal. Choose x64 for x86_64 or ARM64 for aarch64. Extract the matching tar.gz and change into the extracted directory.')],
[tr('指定项目并扫码','Select a project and scan'),tr('将命令中的示例路径替换为你的项目路径。运行后，项目默认以只读方式共享。用 PythonIDE 侧栏「连接电脑」中的「扫码连接电脑」扫描终端显示的配对码。','Replace the example path with your project path. This starts a read-only share. Scan the code shown in the terminal from Connect Computer in the PythonIDE sidebar.')],
[tr('核对并检查连接','Confirm and check status'),tr('确认两端的六位数字完全一致后，在电脑终端批准连接。手机上点「打开共享文件夹」。随时可以用示例命令查询服务状态。','If the six digits match on both devices, approve in the terminal. Open shared folders in PythonIDE. Use this command to check the service status.')]
]});
function toast(msg){
 clearTimeout(timer);$('#toast').textContent=msg;$('#toast').hidden=false;
 timer=setTimeout(()=>$('#toast').hidden=true,2600);
}
async function copy(value){
 let ok=false;
 try{await navigator.clipboard.writeText(value);ok=true}catch{
 const textarea=document.createElement('textarea');textarea.value=value;textarea.style.cssText='position:fixed;left:-500px;top:0';document.body.appendChild(textarea);textarea.select();
 try{ok=document.execCommand('copy')}catch{}textarea.remove();
 }
 if(ok)toast(tr('已复制','Copied'));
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
 const cmd=['uname -m','./pythonide-connect project ~/Projects/Example','./pythonide-connect status'][step];
 const prompt=tr(['x86_64  →  x64\naarch64  →  ARM64','请替换示例路径。','查看连接状态和已授权设备。'][step],['x86_64  →  x64\naarch64  →  ARM64','Replace the example path.','Check status and authorized devices.'][step]);
 const winTitles=tr(['打开主程序','从手机扫码','完成配对'],['Open the desktop app','Scan from your phone','Finish pairing']);
 const winLines=tr(['PythonIDE Connect.exe','添加并配对 → 显示配对码','允许配对 → 打开共享文件夹'],['PythonIDE Connect.exe','Add and Pair → Show Pairing Code','Approve → Open Shared Folders']);
 const winTips=tr(['请保留同目录的 pythonide-connect.exe。','已有共享目录时，直接点「配对设备」。','数字不一致时，请拒绝本次连接。'],['Keep pythonide-connect.exe alongside the app.','Choose Pair Device if you already share a folder.','Reject the request if the numbers differ.']);
 const panel=document.createElement('div');panel.className='command';
 if(os==='linux'){
 panel.innerHTML='<div class="terminalTop">'+icon('terminal')+'Linux<button class="round" aria-label="'+tr('复制命令','Copy command')+'">'+icon('copy')+'</button></div><code>'+cmd+'</code><p style="white-space:pre-line;margin-top:21px">'+prompt+'</p>';
 panel.querySelector('button').onclick=()=>copy(cmd);
 }else panel.innerHTML='<div class="terminalTop">'+icon('win')+'Windows</div><strong>'+winTitles[step]+'</strong><div class="fileinfo">'+winLines[step]+'</div><p style="margin-top:17px">'+winTips[step]+'</p>';
 sample.replaceChildren(panel);
 }
}
function renderOS(){
 $$('[data-platform]').forEach(b=>b.setAttribute('aria-pressed',String(os===b.dataset.platform)));
 $$('[data-arch]').forEach(b=>b.setAttribute('aria-pressed',String(arch===b.dataset.arch)));
 $('.arch').hidden=os!=='linux';
 const names=osNames[os];
 $('#osLabel').textContent=names+' · '+({mac:'Apple silicon',win:'x64',linux:arch})[os];
 $('#osLogo').innerHTML=icon(os);
 $('#osInfo').textContent={mac:tr('macOS 14.5 或更高版本 · ZIP','macOS 14.5 or later · ZIP'),win:'.NET 8 Desktop Runtime · ZIP',linux:tr('glibc 2.28 或更高版本 · tar.gz','glibc 2.28 or later · tar.gz')}[os];
 $('#install').textContent={mac:tr('适用于搭载 Apple 芯片的 Mac。解压后，将 PythonIDE Connect 拖入「应用程序」文件夹并打开。','For Macs with Apple silicon. Unzip the file, drag PythonIDE Connect to Applications, and open it.'),win:tr('完整解压后启动 PythonIDE Connect.exe。首次使用请确认已安装 .NET 8 桌面运行时 x64。','Extract the entire archive. Install the .NET 8 Desktop Runtime x64, then open PythonIDE Connect.exe.'),linux:tr('Linux 版使用命令行。运行 uname -m，x86_64 选择 x64，aarch64 选择 ARM64。','Use Connect from the terminal. Run uname -m and select x64 for x86_64 or ARM64 for aarch64.')}[os];
 $('#pending').textContent=tr(names+' 版尚未开放下载。可先查看安装与配对步骤。','The '+names+' release is not available to download yet. Explore the setup guide below.');
 $('#net').hidden=os!=='win';
 const src=root.dataset.os;
 $('#download').innerHTML=icon(src)+'<span>'+tr(osNames[src]+' 安装指南',osNames[src]+' setup')+'</span>'+icon('arrow').replace('class="ico"','class="ico dlmark"');
}
function selectOS(v){if(os!==v){os=v;step=0}renderOS();renderGuide()}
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
 renderOS();renderGuide();
}
function remember(key,value){try{localStorage.setItem('pythonide_site_'+key,value)}catch{}}
$$('[data-lang]').forEach(b=>b.onclick=()=>{
 root.lang=b.dataset.lang;
 const code=en()?'en':'zh';
 remember('lang',code);
 const url=new URL(location.href);
 url.searchParams.set('lang',code);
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
})();
