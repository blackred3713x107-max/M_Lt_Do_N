// Site-wide tag search using the existing nav search box.
// When adding a prompt, add an entry here with its tags (e.g. アイドル, ファンタジー, 可愛い, かっこいい).
// Tags are for search/display only; never include them in the copied prompt text.
(function(){
  var ENTRIES=[
    {title:'衣装プロンプト',url:'prompts-costume.html',tags:['衣装','コーディネート','画像生成','プロンプト']},
    {title:'構図プロンプト',url:'prompts-composition.html',tags:['構図','ポーズ','画像生成','プロンプト']},
    {title:'ChatGPT向けプロンプト',url:'prompts-chatgpt.html',tags:['ChatGPT','文章','相談','プロンプト']},
    {title:'オリキャラガチャ',url:'gacha-original-character.html',tags:['ガチャ','オリキャラ','キャラクター']},
    {title:'テーマガチャ',url:'gacha-theme.html',tags:['ガチャ','テーマ','お題']},
    {title:'カラーパレットガチャ',url:'gacha-color-palette.html',tags:['ガチャ','カラー','色']},
    {title:'ABOUT・利用ルール',url:'about.html',tags:['ABOUT','利用ルール','めると']}
  ];
  var toggle=document.getElementById('searchToggle');
  var box=document.getElementById('searchBox');
  var input=document.getElementById('siteSearch');
  var results=document.getElementById('searchResults');
  if(!toggle||!box||!input||!results) return;
  function render(){
    var q=(input.value||'').trim().toLowerCase();
    if(!q){ results.innerHTML=''; return; }
    var hits=ENTRIES.filter(function(e){
      return (e.title+' '+e.tags.join(' ')).toLowerCase().indexOf(q)>=0;
    });
    if(!hits.length){ results.innerHTML='<p class="tiny">該当するものがありません。</p>'; return; }
    results.innerHTML=hits.map(function(e){
      return '<a class="search-hit" href="'+e.url+'"><b>'+e.title+'</b><span>'+e.tags.join(' / ')+'</span></a>';
    }).join('');
  }
  toggle.addEventListener('click',function(){
    var open=box.classList.toggle('open');
    toggle.setAttribute('aria-expanded',open?'true':'false');
    if(open) input.focus();
  });
  if(location.hash==='#searchToggle'){ box.classList.add('open'); toggle.setAttribute('aria-expanded','true'); }
  input.addEventListener('input',render);
  [].slice.call(box.querySelectorAll('.tag-chip')).forEach(function(chip){
    chip.addEventListener('click',function(){ input.value=chip.getAttribute('data-tag')||''; render(); input.focus(); });
  });
})();
