(() => {
  const overlay = document.querySelector('#story');
  const title = document.querySelector('#storyTitle');
  const text = document.querySelector('#storyText');
  const actions = document.querySelector('#storyActions');
  const hint = document.querySelector('#storyHint');
  const status = document.querySelector('#storyStatus');
  const route = document.querySelector('#routeHint');
  let step = -1, startedAt = 0, found = new Set(), finished = false;
  const items = [
    {name:'點名簿', pos:[-1.5,58], message:'點名簿上，今天最後一位學生的名字被反覆寫了七次。旁邊有人用紅筆留下：門禁碼是「缺席者的座號」。', action:'檢查點名簿', clue:'線索：缺席者的座號是門禁碼。'},
    {name:'置物櫃', pos:[-1.5,50], message:'櫃門內側刻著「17」。底下還有一行新鮮的刮痕：不要回應廣播。', action:'輸入置物櫃密碼', clue:'線索：廣播正在呼叫你。'},
    {name:'走廊廣播', pos:[-1.5,40], message:'喇叭裡傳來你的聲音：「我在校門等你。」但你明明還在校內。門禁面板亮起。', action:'聽取廣播', clue:'線索：聲音從校門方向傳來。'},
    {name:'校門門禁', pos:[0,62], message:'門禁螢幕顯示：輸入缺席者座號。校內廣播開始倒數，快離開這裡。', action:'輸入門禁碼', clue:'目標：解開門禁，逃出校園。'}
  ];
  function render(){
    status.hidden = step < 0 || finished;
    status.innerHTML = `逃脫進度：${Math.min(found.size,4)} / 4<br>WASD 移動・E 調查`;
    if(step < 0 || finished){hint.hidden=true;return}
    const here=items[Math.min(step,3)], p=window.__campusPlayer;
    const near=p&&Math.hypot(p.x-here.pos[0],p.z-here.pos[1])<9;
    hint.hidden=!near;
    if(near) hint.textContent=`E　調查${here.name}`;
  }
  function panel(head,body,buttons){title.textContent=head;text.textContent=body;actions.replaceChildren(...buttons);overlay.classList.remove('hide')}
  function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;return b}
  function begin(){overlay.classList.add('hide');step=0;startedAt=performance.now();document.querySelector('#mode').click();document.querySelector('footer button:nth-child(2)').click();route.hidden=false;render()}
  document.querySelector('#storyStart').onclick=begin;
  function inspect(){if(step<0||finished)return;const item=items[step];if(found.has(step))return;
    if(step===1){const code=prompt('置物櫃上鎖了。輸入四位數密碼：');if(code!=='0317'){panel('密碼錯誤','刮痕旁的粉筆字像是在提醒你：三月十七日。', [button('再試一次',()=>{overlay.classList.add('hide')})]);return}}
    if(step===3){const code=prompt('門禁面板：輸入座號');if(code!=='17'){panel('門禁拒絕','廣播裡傳來一聲笑。答案就在點名簿上。', [button('再試一次',()=>overlay.classList.add('hide'))]);return}}
    found.add(step);panel(item.name,item.message,[button('繼續',()=>{overlay.classList.add('hide');step=Math.min(step+1,3);if(step===3&&found.has(3))win();render()})]);
  }
  function win(){finished=true;const sec=Math.max(1,Math.round((performance.now()-startedAt)/1000));panel('你逃出去了',`校門在身後關上。校內廣播再次響起：「明天見。」\n\n本次逃脫時間：${Math.floor(sec/60)} 分 ${sec%60} 秒。`,[button('重新遊玩',()=>location.reload())]);status.hidden=true}
  window.addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat&&!overlay.classList.contains('hide'))return;if(e.code==='KeyE'&&!e.repeat)inspect()});
  window.__storyRender=render;
  setInterval(render,250);
})();
