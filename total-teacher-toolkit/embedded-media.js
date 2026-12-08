/* Optional third-party players. No provider is contacted until Load is clicked. */
(()=>{
  const definitions=[{panel:'youtubePanel',title:'YouTube'},{panel:'spotifyPanel',title:'Spotify playlists'}];
  window.TTT_MEDIA_TOOLS=definitions;
  function url(value){const text=String(value).trim();const parsed=new URL(/^https?:\/\//i.test(text)?text:'https://'+text);if(parsed.protocol!=='https:'||parsed.username||parsed.password||parsed.port)throw Error('Use a public HTTPS link.');return parsed;}
  function youtube(value){
    const u=url(value),host=u.hostname.toLowerCase(),parts=u.pathname.split('/').filter(Boolean);let video='',list=u.searchParams.get('list')||'';
    if(host==='youtu.be')video=parts[0]||'';
    else if(['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com','youtube-nocookie.com','www.youtube-nocookie.com'].includes(host)){
      if(parts[0]==='watch')video=u.searchParams.get('v')||'';
      else if(['embed','shorts','live'].includes(parts[0]))video=parts[1]==='videoseries'?'':parts[1]||'';
      else if(parts[0]!=='playlist')throw Error('Use a YouTube video or playlist URL.');
    }else throw Error('Use a youtube.com or youtu.be URL.');
    if(video&&!/^[\w-]{11}$/.test(video)||list&&!/^[\w-]{10,150}$/.test(list)||!video&&!list)throw Error('This YouTube video or playlist link is incomplete.');
    const embed=new URL('https://www.youtube-nocookie.com/embed/'+(video||'videoseries'));
    embed.searchParams.set('autoplay','0');embed.searchParams.set('rel','0');embed.searchParams.set('playsinline','1');
    if(list){embed.searchParams.set('list',list);if(!video)embed.searchParams.set('listType','playlist');}
    return {embed:embed.href,link:video?'https://www.youtube.com/watch?v='+video+(list?'&list='+list:''):'https://www.youtube.com/playlist?list='+list};
  }
  function spotify(value){
    const text=String(value).trim();let id;
    if(text.startsWith('spotify:playlist:'))id=text.slice(17);
    else {const u=url(text);if(u.hostname!=='open.spotify.com')throw Error('Use an open.spotify.com playlist URL.');id=u.pathname.match(/^\/(?:intl-[a-z-]+\/)?(?:embed\/)?playlist\/([A-Za-z0-9]{22})\/?$/)?.[1];}
    if(!/^[A-Za-z0-9]{22}$/.test(id||''))throw Error('Use a public Spotify playlist URL.');
    return {embed:'https://open.spotify.com/embed/playlist/'+id,link:'https://open.spotify.com/playlist/'+id};
  }
  window.TTTMedia={youtube,spotify};
  window.initEmbeddedMedia=function(dock){
    let saved={};try{saved=JSON.parse(localStorage.getItem('ttt-embedded-media'))||{};}catch(_){}
    const stops={};
    for(const {panel,title} of definitions){
      const isYouTube=panel==='youtubePanel',node=document.createElement('section');node.id=panel;node.className='tool-card embedded-media';
      node.innerHTML='<header><h2>'+title+'</h2><button id="hide'+panel+'" hidden>Hide</button></header><div class="tool-body"><form class="media-source-form"><label for="'+panel+'Url">'+(isYouTube?'Video or playlist URL':'Public playlist URL')+'</label><input id="'+panel+'Url" type="text" inputmode="url" autocomplete="off" spellcheck="false" maxlength="2000"><div><button class="btn primary" type="submit">Load</button> <button class="btn" type="button" data-media-unload disabled>Unload</button></div><p class="media-error" role="alert"></p></form><div class="media-player"><p>Paste a link and click Load. Nothing connects to '+(isYouTube?'YouTube':'Spotify')+' until then.</p></div><p class="media-privacy-note">'+(isYouTube?'Privacy-enhanced player; related videos are limited to the same channel, not disabled. YouTube may show ads.':'Spotify controls playback and sign-in; previews or account/browser restrictions may apply. Sign in only on Spotify.')+' Embedded players use their own volume controls. If playback is unavailable, open the link on the provider.</p><a class="media-open" target="_blank" rel="noopener noreferrer" hidden>Open in '+(isYouTube?'YouTube':'Spotify')+'</a></div>';
      dock.append(node);const form=node.querySelector('form'),input=node.querySelector('input'),player=node.querySelector('.media-player'),unload=node.querySelector('[data-media-unload]'),error=node.querySelector('.media-error'),open=node.querySelector('.media-open');
      input.value=typeof saved[panel]==='string'?saved[panel]:'';
      const stop=()=>{player.querySelector('iframe')?.remove();if(!player.querySelector('p')){const note=document.createElement('p');note.textContent='Player unloaded. Click Load to connect again.';player.append(note);}unload.disabled=true;};stops[panel]=stop;unload.onclick=stop;
      form.onsubmit=e=>{e.preventDefault();error.textContent='';let parsed;try{parsed=(isYouTube?youtube:spotify)(input.value);}catch(err){error.textContent=err.message;input.focus();return;}
        stop();open.href=parsed.link;open.hidden=false;input.value=parsed.link;saved[panel]=parsed.link;try{localStorage.setItem('ttt-embedded-media',JSON.stringify(saved));}catch(_){}
        if(isYouTube&&!/^https?:$/.test(location.protocol)){error.textContent='YouTube cannot play inside a local file (Error 153). Open the toolkit through its website or a localhost preview, then click Load again. You can also use Open in YouTube below.';return;}
        const source=new URL(parsed.embed);if(isYouTube)source.searchParams.set('origin',location.origin);
        const frame=document.createElement('iframe');frame.title=title+' player';frame.referrerPolicy='strict-origin-when-cross-origin';frame.allow=isYouTube?'encrypted-media; fullscreen; picture-in-picture':'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';frame.allowFullscreen=true;frame.src=source.href;player.replaceChildren(frame);unload.disabled=false;
      };
      new MutationObserver(()=>{if(node.hidden||node.classList.contains('tool-collapsed')||node.classList.contains('tool-disabled')||document.body.classList.contains('mobile-layout')&&!node.classList.contains('mobile-tool-active'))stop();}).observe(node,{attributes:true,attributeFilter:['hidden','class']});
    }
    const stop=id=>stops[id]?.();
    new MutationObserver(()=>{const body=document.body;if(body.classList.contains('sc-editing')||body.classList.contains('tools-hidden')||body.classList.contains('mobile-layout')&&body.dataset.mobileSection!=='tools')definitions.forEach(t=>stop(t.panel));}).observe(document.body,{attributes:true,attributeFilter:['class','data-mobile-section']});
    return {stop};
  };
})();
