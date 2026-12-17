'use strict';
const https = require('https');
const {createHash} = require('crypto');

const pages = ['Room', 'Mac', 'Photos', 'Spotify', 'Camera'];
const lightNames = ['Wall LEDs', 'Main lights', 'GU10s', 'Photo ambient', 'Photo left', 'Photo right'];
const macNames = ['Photoshop', 'Final Cut Pro', 'Cameras', 'Gmail', 'Video ideas', 'Spotify'];
const macIcons = [
  'M4,4H7L9,2H15L17,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9Z',
  'M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z',
  'M6.03 12.03L8.03 15.5L5.5 18.68L2 12.62L6.03 12.03M17 18V15.29C17.88 14.9 18.5 14.03 18.5 13C18.5 12.43 18.3 11.9 17.97 11.5L19.94 10.35C20.95 9.76 21.3 8.47 20.71 7.46L19.33 5.06C18.74 4.05 17.45 3.7 16.44 4.28L8.31 9C7.36 9.53 7.03 10.75 7.58 11.71L9.08 14.31C9.63 15.26 10.86 15.59 11.81 15.04L13.69 13.96C13.94 14.55 14.41 15.03 15 15.29V18C15 19.1 15.9 20 17 20H22V18H17Z',
  'M20,18H18V9.25L12,13L6,9.25V18H4V6H5.2L12,10.25L18.8,6H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z',
  'M21.17 3.25Q21.5 3.25 21.76 3.5 22 3.74 22 4.08V19.92Q22 20.26 21.76 20.5 21.5 20.75 21.17 20.75H7.83Q7.5 20.75 7.24 20.5 7 20.26 7 19.92V17H2.83Q2.5 17 2.24 16.76 2 16.5 2 16.17V7.83Q2 7.5 2.24 7.24 2.5 7 2.83 7H7V4.08Q7 3.74 7.24 3.5 7.5 3.25 7.83 3.25M7 13.06L8.18 15.28H9.97L8 12.06L9.93 8.89H8.22L7.13 10.9L7.09 10.96L7.06 11.03Q6.8 10.5 6.5 9.96 6.25 9.43 5.97 8.89H4.16L6.05 12.08L4 15.28H5.78M13.88 19.5V17H8.25V19.5M13.88 15.75V12.63H12V15.75M13.88 11.38V8.25H12V11.38M13.88 7V4.5H8.25V7M20.75 19.5V17H15.13V19.5M20.75 15.75V12.63H15.13V15.75M20.75 11.38V8.25H15.13V11.38M20.75 7V4.5H15.13V7Z',
  'M17.9,10.9C14.7,9 9.35,8.8 6.3,9.75C5.8,9.9 5.3,9.6 5.15,9.15C5,8.65 5.3,8.15 5.75,8C9.3,6.95 15.15,7.15 18.85,9.35C19.3,9.6 19.45,10.2 19.2,10.65C18.95,11 18.35,11.15 17.9,10.9M17.8,13.7C17.55,14.05 17.1,14.2 16.75,13.95C14.05,12.3 9.95,11.8 6.8,12.8C6.4,12.9 5.95,12.7 5.85,12.3C5.75,11.9 5.95,11.45 6.35,11.35C10,10.25 14.5,10.8 17.6,12.7C17.9,12.85 18.05,13.35 17.8,13.7M16.6,16.45C16.4,16.75 16.05,16.85 15.75,16.65C13.4,15.2 10.45,14.9 6.95,15.7C6.6,15.8 6.3,15.55 6.2,15.25C6.1,14.9 6.35,14.6 6.65,14.5C10,13.65 13.75,14 16.35,15.6C16.7,15.75 16.75,16.15 16.6,16.45M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z'
];
const photos = [
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1000',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000',
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1000'
];
const demoMedia = [
  { name: 'Focus mix', subtitle: 'Sample playlist', image: photos[0] },
  { name: 'Studio favourites', subtitle: 'Sample playlist', image: photos[1] },
  { name: 'After hours', subtitle: 'Sample playlist', image: photos[2] }
];
const c = { ink: '#0b0b0d', card: '#242427', white: '#ffffff', soft: '#9a9aa2', gold: '#ffcc00', purple: '#2f2f34', coral: '#3a3a40' };
// Wallpaper source: either a /local/... path served by Home Assistant, or an absolute https URL.
// NOTE: the Show refuses to fetch media from a PRIVATE address (RFC1918), so the HA hostname must
// resolve to the PUBLIC IP (via hairpin NAT) for the device-rendered images/video to load.
const wallpaperSource='/local/studio-panel-bg.jpg';
// Vertical space reserved for the wallpaper's logo band, so cards never cover it.
const logoBand='12vh';
// Per-display camera audio. Muted unless the layout explicitly enables it.
const camMuted = state => state.cameraAudioMuted ?? !(state.layout && state.layout.camera_muted === false);
const clockText=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date());
const env = process.env;
const entity = value => typeof value === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(value) ? value : '';
const list = value => (value || '').split(',').map(s => s.trim());
const config = {
  owner: env.PANEL_OWNER_ID, base: env.PANEL_HA_URL, token: env.PANEL_HA_TOKEN,
  lights: list(env.PANEL_LIGHTS).map(entity), mac: list(env.PANEL_MAC_SCRIPTS).map(entity),
  room: entity(env.PANEL_ROOM), lock: entity(env.PANEL_LOCK), media: entity(env.PANEL_MEDIA),
  studio: entity(env.PANEL_STUDIO_SCENE), chill: entity(env.PANEL_CHILL_SCENE),
  spotify: entity(env.PANEL_SPOTIFY), speaker: env.PANEL_SPOTIFY_DEVICE, speakerName:env.PANEL_SPOTIFY_DEVICE_NAME,
  camera: env.PANEL_CAMERA_VIDEO, cameraStill: env.PANEL_CAMERA_POSTER,
  photos: list(env.PANEL_PHOTOS)
};
const connectionObject = 'Media/studio-panel-lab/private-connection.json';
let connectionLoad;
async function loadConnection() {
  if (!env.S3_PERSISTENCE_BUCKET && !env.PANEL_CONNECTION_FILE) return;
  if (!connectionLoad) {
    const readConnection = env.PANEL_CONNECTION_FILE
      ? require('node:fs').promises.readFile(env.PANEL_CONNECTION_FILE).then(Body=>({Body}))
      : new (require('aws-sdk').S3)({region:env.S3_PERSISTENCE_REGION,httpOptions:{timeout:1500},maxRetries:0})
        .getObject({Bucket:env.S3_PERSISTENCE_BUCKET,Key:connectionObject}).promise();
    connectionLoad = readConnection
      .then(({Body})=>{
        const privateConfig=JSON.parse(Body.toString());
        if(!web(privateConfig.base)||!/^[a-f0-9]{64}$/.test(privateConfig.key)||!(/^[a-f0-9]{64}$/.test(privateConfig.ownerFingerprint)||privateConfig.owner))throw Error('Invalid connection');
        Object.assign(config,{
          base:privateConfig.base, token:privateConfig.key, owner:privateConfig.owner, ownerFingerprint:privateConfig.ownerFingerprint, bridge:true,
          lights:[], mac:[], room:'', lock:'', canLock:false,
          customAcknowledgements:privateConfig.customAcknowledgements===true,
          media:entity(privateConfig.mediaEntity),
          spotify:entity(privateConfig.spotifyEntity),
          speaker:typeof privateConfig.spotifyDevice==='string'?privateConfig.spotifyDevice:'',
          speakerName:typeof privateConfig.spotifyDeviceName==='string'?privateConfig.spotifyDeviceName:'',
          photos:Array.isArray(privateConfig.photos)?privateConfig.photos.map(web).filter(Boolean):[],
        });
        return true;
      }).catch(()=>false);
  }
  if (!await connectionLoad) connectionLoad=undefined;
}
const web = value => {
  try {const url = new URL(value);return url.protocol==='https:' && !url.username && !url.password ? url.href : '';}
  catch {return '';}
};
const safe = value => String(value ?? '').replace(/[&<>]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[ch])).slice(0,160);
const bounded = value => Math.max(0,Math.min(100,Math.round(Number(value)||0)));
const setPage = (value, id='studioPages', position='absolute') => ({type:'SetPage',componentId:id,position,value});
const send = (...args) => ({type:'SendEvent',arguments:args,components:['studioPages']});
const t = (text,fontSize=18,extra={}) => ({type:'Text',text,fontSize,color:c.white,...extra});
const container = (items, extra={}) => ({type:'Container',items,...extra});
const row = (items,extra={}) => container(items,{direction:'row',alignItems:'center',...extra});
const frame = (item,backgroundColor=c.card,extra={}) => ({type:'Frame',backgroundColor,borderRadius:13,item,...extra});
function pressMotion(id){
  const scale=(from,to,duration)=>({type:'AnimateItem',componentId:id,sequencer:id,easing:'ease-out',duration,
    value:[{property:'transform',from:[{scale:from}],to:[{scale:to}]}]});
  return {onDown:[scale(1,.96,85)],onUp:[scale(.96,1,115)],onCancel:[scale(.96,1,115)]};
}
function button(label, command, bg=c.purple, {labelSize=17,...extra}={}) {
  const visual=extra.id?extra.id+'-surface':undefined;
  return {type:'TouchWrapper',...(visual?pressMotion(visual):{}),accessibilityLabel:label,onPress:Array.isArray(command)?command:[command],
    ...extra,item:frame(t(safe(label),labelSize,{id:extra.id?extra.id+'-label':undefined,color:bg===c.gold?c.ink:c.white,fontWeight:'bold',textAlign:'center',textAlignVertical:'center',width:'100%',height:'100%',maxLines:2}),bg,{id:visual,width:'100%',height:'100%',borderRadius:23})};
}
const picture = (url,extra={}) => ({type:'Image',source:web(url),scale:'best-fit',width:'100%',height:'100%',...extra});
const center = (label,height='100%') => container([t(safe(label),19,{color:c.soft,textAlign:'center'})],{width:'100%',height,justifyContent:'center',alignItems:'center'});
const pick = value => ({room:0,dashboard:0,mac:1,photos:2,spotify:3,music:3,camera:4})[String(value||'').toLowerCase().trim()] ?? 0;

function ha(path, data, timeout=3300) {
  const root = web(config.base);
  if (!root) return Promise.reject(new Error('Invalid Home Assistant URL'));
  const url = new URL(config.bridge ? path.replace(/^\/api\//,'/api/studio_panel_lab/') : path, root);
  const body = data === undefined ? null : JSON.stringify(data);
  return new Promise((resolve,reject)=>{
    const req=https.request(url,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+config.token,...(body?{'Content-Type':'application/json','Content-Length':Buffer.byteLength(body)}:{})}},res=>{
      if(res.statusCode<200||res.statusCode>299){res.resume();reject(Object.assign(new Error('Home Assistant request failed'),{status:res.statusCode}));return;}
      let content='';res.setEncoding('utf8');res.on('data',part=>{content+=part;if(content.length>1500000)res.destroy(new Error('Response too large'));});
      res.on('error',reject);res.on('end',()=>{try{resolve(JSON.parse(content));}catch(e){reject(e);}});
    });
    const deadline=setTimeout(()=>req.destroy(new Error('Home Assistant timed out')),timeout);
    req.once('close',()=>clearTimeout(deadline));
    req.on('error',reject);req.end(body||undefined);
  });
}
// A bar-strip history graph. Bars rather than a line: APL has no path drawing we can rely on
// across Silk versions, and a strip of frames renders everywhere.
function sparkline(values,colour,id){
  if(!Array.isArray(values)||values.length<2)return null;
  const min=Math.min(...values),max=Math.max(...values),span=(max-min)||1;
  return row(values.map(value=>frame({type:'Container'},colour,
    {grow:1,height:Math.round(12+88*((value-min)/span))+'%',borderRadius:1})),
    {id,width:'100%',height:'100%',spacing:1,alignItems:'end'});
}
// Pull the first stat's history and keep ~24 points (six hours at ~15-minute resolution).
async function loadHistory(state){
  const slot=(state.layout?.stats||[])[0];
  // NOTE: no `demo` here - it is a local const inside the request handler (and a parameter of the
  // document builders), so referencing it at this scope throws a ReferenceError that the caller's
  // .catch() swallows, silently killing the sparkline. `!config.bridge` is the correct guard.
  if(!slot?.entity_id||!config.bridge)return false;
  // The integration serves this: the skill's key is only valid for the panel's own endpoints, so
  // reading HA's core /api/history/ directly returns 401.
  const sep=(state.deviceQuery||'').includes('?')?'&':'?';
  const result=await ha('/api/history/stat'+(state.deviceQuery||'')+sep
    +'entity='+encodeURIComponent(slot.entity_id)+'&hours=6').catch(()=>null);
  const values=Array.isArray(result?.points)?result.points.map(Number).filter(Number.isFinite):[];
  if(values.length<2)return false;
  (state.history??={})[slot.entity_id]=values.slice(-24);
  state.historyLoadedAt=Date.now();
  return true;
}
async function renewCameraPreview(state,visibility,page){
  if(visibility!=='foreground'||page!==0||state.page===4||!state.cameraUrl)return [];
  const expiry=Number(/[?&]expires=(\d+)/.exec(state.cameraUrl)?.[1])*1000;
  if(!expiry||expiry-Date.now()>120000||Date.now()-(state.cameraPreviewRenewAttemptAt||0)<30000)return [];
  state.cameraPreviewRenewAttemptAt=Date.now();
  const live=await getCamera(state).catch(()=>null);
  if(!live?.video)return [];
  state.cameraUrl=live.video;
  state.cameraPoster=live.poster||state.cameraPoster;
  return [{type:'PlayMedia',componentId:'x16Preview',audioTrack:camMuted(state)?'none':'foreground',source:[{url:live.video}]}];
}
async function getCamera(state){
  // Only send an index when this display actually has a switcher list, so the
  // request stays byte-identical to before for single-camera displays.
  const list=(state?.layout?.cameras||[]).filter(item=>item?.entity_id);
  const index=Number.isInteger(state?.cameraIndex)?state.cameraIndex:0;
  const sep=(state?.deviceQuery||'').startsWith('?')?'&':'?';
  const suffix=list.length>1?(sep+'cam='+index):'';
  const result=await ha('/api/camera/x16'+(state?.deviceQuery||'')+suffix);
  return {video:mediaUrl(result.path),poster:mediaUrl(result.poster)};
}
const mediaUrl = path => typeof path==='string' && path.startsWith('/api/studio_panel_lab/media/') ? new URL(path,config.base).href : '';
async function loadPhotos(state){
  const result=await ha('/api/photos/slideshow');
  state.photoSources=(result.paths||[]).map(mediaUrl).filter(Boolean);
  state.photoDelay=result.seconds*1000;
  state.photoLinksLoadedAt=Date.now();
}
const service = (domain,name,data,deviceQuery='') => ha('/api/services/'+domain+'/'+name+deviceQuery,data);
const slotLookup = (id,state) => id ? ha('/api/states/'+encodeURIComponent(id)+(state.deviceQuery||''),undefined,1350).catch(()=>null) : null;
const roomSlots = state => state.layout?.controls || (config.bridge ? [] : lightNames.map((label,index)=>({label,entity_id:config.lights[index]})));
const shortcutSlots = state => state.layout?.scripts || (config.bridge ? [] : macNames.map((label,index)=>({label,entity_id:config.mac[index]})));
const pageOrder = state => state.layout ? state.layout.pages.map(page=>page-1) : [0,1,2,3,4];
async function lookup(id){return id ? ha('/api/states/'+encodeURIComponent(id),undefined,1350).catch(()=>null) : null;}
function mediaItem(item){
  if(!/^spotify:(playlist|album|track):[A-Za-z0-9]+$/.test(item?.uri||''))return null;
  return {name:item.name,
    image:item.images?.[0]?.url||item.album?.images?.[0]?.url||item.image_url,uri:item.uri};
}
async function loadLibrary(query){
  if(!config.spotify)return [];
  const data = query ? {criteria:query,criteria_type:'playlist,album,track',limit_total:6} : {limit:18};
  const serviceName=query?'search_all':'get_playlist_favorites';
  const reply=await ha('/api/services/spotifyplus/'+serviceName+'?return_response',{entity_id:config.spotify,...data});
  const result=reply.service_response?.result||{};
  const list=query?['playlists','albums','tracks'].flatMap(key=>result[key]?.items||[]):result.items||[];
  return list.map(mediaItem).filter(Boolean).slice(0,18);
}
async function spotifyQuery(action,values,timeout=1800){
  const response=await ha('/api/services/spotifyplus/'+action+'?return_response',{entity_id:config.spotify,...values},timeout);
  return response.service_response?.result;
}
async function recentlyPlayed(saved){
  if(!config.spotify)return [];
  const recent=await spotifyQuery('get_player_recent_tracks',{limit:30},2200);
  const uris=[...new Set((recent?.items||[]).map(item=>item.context?.uri)
    .filter(uri=>/^spotify:playlist:[A-Za-z0-9]+$/.test(uri||'')))].slice(0,6);
  const savedByUri=new Map(saved.map(item=>[item.uri,item]));
  const results=await Promise.all(uris.map(uri=>savedByUri.get(uri)||spotifyQuery('get_playlist',{playlist_id:uri.split(':')[2]})
    .then(mediaItem).catch(()=>null)));
  return results.filter(Boolean);
}
function setAlbumArt(state,item){
  const image=web(item?.album?.images?.[0]?.url||item?.album?.image_url);
  if(!image)return false;
  state.artwork=image;
  state.artworkTrack=state.trackId||item.id||item.uri;
  return true;
}
async function ensureTrackArtwork(state){
  const id=state.trackId;
  if(!id||state.artworkTrack===id)return;
  const track=await spotifyQuery('get_track',{track_id:id},1500).catch(()=>null);
  setAlbumArt(state,track);
}
const mediaTarget = state => state.playbackTargets ? state.playbackTargets.media : config.media;
const spotifyTarget = state => state.playbackTargets ? state.playbackTargets.spotify : config.speaker;
const normalizeSpeaker = value => String(value||'').toLowerCase().replace(/[^a-z0-9]/g,'');
async function refreshArtwork(state,liveReply){
  const target=spotifyTarget(state);
  if(!config.spotify||!target)return false;
  const reply=liveReply||await ha('/api/services/spotifyplus/get_player_playback_state?return_response',{entity_id:config.spotify},1500);
  const playback=reply.service_response?.result;
  if(!playback?.device || (playback.device.id!==target && normalizeSpeaker(playback.device.name)!==normalizeSpeaker(target)))return false;
  if(/^[A-Za-z0-9]{1,40}$/.test(playback.item?.id||''))state.trackId=playback.item.id;
  setAlbumArt(state,playback.item);
  if(playback.item?.name)state.track=playback.item.name;
  state.artist=(playback.item?.artists||[]).map(artist=>artist.name).filter(Boolean).join(', ');
  if(typeof playback.is_playing==='boolean')state.playing=playback.is_playing;
  if(!state.playbackTargets && Number.isFinite(playback.device.volume_percent))state.volume=bounded(playback.device.volume_percent);
  return true;
}
function setSpotifyState(state,result){
  const attrs=result?.attributes||{};
  const source=String(attrs.source||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  const expected=normalizeSpeaker(state.playbackTargets?.spotify || config.speakerName);
  if(!expected||source!==expected)return false;
  if(!['playing','buffering','paused','idle','standby','off'].includes(result.state))return false;
  state.playing=['playing','buffering'].includes(result.state);
  if(attrs.media_title)state.track=attrs.media_title;
  state.artist=attrs.media_artist||'';
  const track=String(attrs.media_content_id||'').match(/^spotify:track:([A-Za-z0-9]{1,40})$/);
  if(track)state.trackId=track[1];
  if(web(attrs.entity_picture)){
    state.artwork=attrs.entity_picture;
    state.artworkTrack=state.trackId;
  }
  if(!state.playbackTargets && Number.isFinite(attrs.volume_level))state.volume=bounded(attrs.volume_level*100);
  return true;
}
function spotifyPlaybackIsPlaying(spotify, active){
  const attrs=spotify?.attributes;
  const known=['playing','paused','idle','standby','off'].includes(spotify?.state);
  const sameSpeaker=attrs?.source && active?.device?.name
    && normalizeSpeaker(attrs.source)===normalizeSpeaker(active.device.name);
  const sameTrack=attrs?.media_title && active?.item?.name
    && attrs.media_title.trim().toLowerCase()===active.item.name.trim().toLowerCase();
  if(known && (!active || (sameSpeaker && sameTrack)))return spotify.state==='playing';
  return typeof active?.is_playing==='boolean'?active.is_playing:spotify?.state==='playing';
}
async function syncSpeaker(state, live=false){
  const [speaker,spotify,nowPlaying]=await Promise.all([
    slotLookup(mediaTarget(state),state),lookup(config.spotify),
    live?ha('/api/playback/now',undefined,1300).catch(()=>null):null
  ]);
  const usesSpotify=(nowPlaying&&await refreshArtwork(state,nowPlaying).catch(()=>false))
    ||setSpotifyState(state,spotify)||(!live&&await refreshArtwork(state).catch(()=>false));
  if(usesSpotify&&!live)await ensureTrackArtwork(state);
  if (live) {
    const active = nowPlaying?.service_response?.result;
    const item = active?.is_playing === true ? active.item : null;
    const attrs = spotify?.state === 'playing' ? spotify.attributes : null;
    const title = item?.name || attrs?.media_title || '';
    const identity = item?.id || title;
    const fallback = !item || (item.id && attrs?.media_content_id === 'spotify:track:' + item.id)
      || (item.name && attrs?.media_title === item.name);
    const image = web(item?.album?.images?.[0]?.url || item?.album?.image_url)
      || (fallback && (web(attrs?.entity_picture) || mediaUrl(attrs?.spotify_cover_path)));
    if (image || (identity && identity !== state.spotifyArtworkIdentity)) state.artwork = image || '';
    if (identity) state.spotifyArtworkIdentity = identity;
    state.spotifyArtworkTitle = title;
    state.artist = item ? (item.artists||[]).map(artist=>artist.name).filter(Boolean).join(', ') : (attrs?.media_artist||'');
    const destination = spotifyTarget(state);
    const source = active?.device?.name || spotify?.attributes?.source;
    const onDestination = !destination || active?.device?.id === destination
      || (source && normalizeSpeaker(source) === normalizeSpeaker(destination));
    const isPlaying = spotifyPlaybackIsPlaying(spotify,active);
    state.spotifyPlaying = Boolean(onDestination && isPlaying);
  }
  if(Number.isFinite(speaker?.attributes?.volume_level))state.volume=bounded(speaker.attributes.volume_level*100);
  if(!usesSpotify&&['playing','buffering','paused','idle','standby','off'].includes(speaker?.state)){
    state.playing=['playing','buffering'].includes(speaker.state);
    if(speaker.attributes?.media_title)state.track=speaker.attributes.media_title;
    state.artist=speaker.attributes?.media_artist||'';
  }
}
const isTransportPlaying = state => state.spotifyPlaying ?? state.playing;
const playbackLabel = state => typeof isTransportPlaying(state)==='boolean'?(isTransportPlaying(state)?'Pause':'Play'):'Play / Pause';
function speakerCommands(state){
  const commands=[
    setValue('roomTrack','text',safe(state.spotifyArtworkTitle||state.track||'Spotify')),
    setValue('roomArtist','text',safe(state.artist||'')),
    setValue('roomPlaying','text',typeof isTransportPlaying(state)==='boolean'?(isTransportPlaying(state)?'Playing':'Paused'):''),
    ...['roomTransport'].flatMap(id=>[
      setValue(id+'-label','text',playbackLabel(state)),setValue(id,'buttonPlaying',isTransportPlaying(state)===true),setValue(id,'accessibilityLabel',playbackLabel(state))
    ])
  ];
  if(Number.isFinite(state.volume))commands.push(setValue('roomVolume','volume',state.volume));
  const artwork = web(state.artwork);
  if (artwork !== (state.shownArtwork || '')) {
    commands.push(setValue('roomCover','display',artwork?'normal':'none'));
    commands.push(setValue('roomCoverPlaceholder','display','normal'));
    commands.push(setValue('roomCover','source',artwork));
    state.shownArtwork = artwork;
  }
  return commands;
}
function playUri(state,uri){
  const target=spotifyTarget(state);
  if(!/^spotify:(playlist|album|track):[A-Za-z0-9]+$/.test(uri||'')||!config.spotify||!target)throw Error('Playback target unavailable');
  const track=uri.startsWith('spotify:track:');
  return service('spotifyplus',track?'player_media_play_tracks':'player_media_play_context',{
    entity_id:config.spotify,device_id:target,...(track?{uris:uri}:{context_uri:uri,...(uri.startsWith('spotify:playlist:')?{shuffle:true}:{})})
  },state.deviceQuery);
}
const ramp = ['#ffe680','#ffdb4d','#ffcc00','#e6b800','#cc9f00'];
const whiteRamp = ['#a4caff','#c9dfff','#f7f2e5','#ffd58f','#ffad59'];
// The colour a light is actually showing, for the level bars.
function lightHex(result){
  const a=result?.attributes||{};
  const rgb=a.rgb_color;
  if(Array.isArray(rgb)&&rgb.length>=3)
    return '#'+rgb.slice(0,3).map(v=>Math.max(0,Math.min(255,Math.round(Number(v)||0))).toString(16).padStart(2,'0')).join('');
  if(Number.isFinite(a.color_temp_kelvin)){
    const min=a.min_color_temp_kelvin||2700,max=a.max_color_temp_kelvin||5500;
    const ratio=max>min?Math.max(0,Math.min(1,(a.color_temp_kelvin-min)/(max-min))):0.5;
    return whiteRamp[Math.min(4,Math.floor(ratio*5))];
  }
  return c.gold;
}
const apl = expression => '$' + '{' + expression + '}';
const setValue = (componentId, property, value) => ({type:'SetValue',componentId,property,value});
const closePalette = index => [
  setValue('palette-'+index,'display','none')
];
const openPalette = index => [
  setValue('palette-'+index,'display','normal')
];
function transportIcon(previous, extra){
  const action=previous?'media_previous_track':'media_next_track';
  const visual=extra.id+'-surface';
  return {type:'TouchWrapper',...pressMotion(visual),accessibilityLabel:previous?'Previous track':'Next track',onPress:[send('transport',action)],
    ...extra,item:frame(container([{type:'VectorGraphic',source:previous?'trackPrevious':'trackNext',width:20,height:20}],
      {width:'100%',height:'100%',justifyContent:'center',alignItems:'center'}),c.card,{id:visual,width:'100%',height:'100%',borderRadius:23})};
}
const lightColours = ['#242427'];
function brightnessTrack(index, level, gap, kind='brightness', label=lightNames[index], singlePage=false, colour=c.gold) {
  const temperature=kind==='temperature';
  const id=kind+'-'+index;
  const count = 12;
  const pointerLevel = apl('Math.round(Math.max(0, Math.min(1, event.component.x / Math.max(1, event.component.width))) * 100)');
  const previewLevel = setValue(id,'brightness',pointerLevel);
  const pagerNavigation = navigation => setValue('studioPages','navigation',navigation);
  const segments = Array.from({length:count},(_,i)=>temperature
    ? ['#a4caff','#c9dfff','#f7f2e5','#ffd58f','#ffad59'][Math.floor(i*5/count)]
    : ramp[Math.floor(i*ramp.length/count)]);
  const useColour = !temperature && ['brightness','paletteBrightness','climateTarget'].includes(kind);
  const trackBind=[{name:'brightness',type:'number',value:level},{name:'startBrightness',type:'number',value:level}];
  if(useColour)trackBind.push({name:'lightColour',type:'color',value:colour});
  return {
    type:'TouchWrapper',id,width:'100%',height:'100%',accessibilityLabel:label+(temperature?' white temperature':kind.startsWith('cover')?' position':' brightness'),
    bind:trackBind,
    onDown:[pagerNavigation('none'),setValue(id,'startBrightness',apl('brightness')),previewLevel],
    onMove:[previewLevel],
    onUp:[previewLevel,pagerNavigation(singlePage?'none':'normal'),
      {...send(temperature?'temperature':kind.startsWith('cover')?'coverPosition':'light',index,pointerLevel),sequencer:id}],
    onCancel:[pagerNavigation(singlePage?'none':'normal'),setValue(id,'brightness',apl('startBrightness'))],
    
    item:row([frame({type:'Container'},apl("brightness >= (index + .5) * 100 / 12 ? "+(useColour?'lightColour':'data')+" : '#2f2f34'"),
      {grow:1,height:'100%',spacing:apl('index ? '+gap+' : 0'),borderRadius:0})],
      {data:segments,width:'100%',height:'100%'})
  };
}
// Climate (heater/TRV) support: colour-coded by what the unit is actually doing.
// Dark text on light card backgrounds, white on dark ones.
const inkFor = hex => {
  const h=String(hex||'').replace('#','');
  if(h.length<6)return c.white;
  const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
  return (0.299*r+0.587*g+0.114*b) > 150 ? c.ink : c.white;
};
// One card shape for every control: icon, name, then its state underneath.
function controlCard({id,icon,label,state,colour,command,width='100%',height='100%',gestures,on=false}){
  const visual=id+'-surface', ink=inkFor(colour);
  return {type:'TouchWrapper',...pressMotion(visual),accessibilityLabel:label,
    onPress:Array.isArray(command)?command:[command],
    ...(gestures?{gestures}:{}),
    id,width,height,
    item:frame(container([
      row([{type:'VectorGraphic',source:icon,width:18,height:18},
        t(safe(label),15,{id:id+'-label',grow:1,fontWeight:'bold',maxLines:1,color:ink}),
        // On/off pill: the reference dashboard uses switches, and a bare tappable card gives no
        // visual cue that it is a toggle.
        frame(container([],{id:id+'-knob',width:18,height:18,borderRadius:9,
          backgroundColor:on?ink:'#6b6b73',position:'absolute',
          left:on?'50%':2,top:2}),
          on?ink:'#00000055',{id:id+'-pill',width:40,height:22,borderRadius:11})],{width:'100%',height:22,spacing:6}),
      t(state,14,{id:id+'-state',color:ink,width:'100%',maxLines:1})
    ],{width:'100%',height:'100%',justifyContent:'center',spacing:2,paddingLeft:9,paddingRight:9}),
    colour,{id:visual,width:'100%',height:'100%',borderRadius:12})};
}
const NEUTRAL='#2f2f34';
const climateColour = info => {
  const action=info?.action;
  if(action)return action==='heating' ? '#ff7043'
    : action==='cooling' ? '#4fa3ff'
    : action==='drying' ? '#ffcc00'
    : action==='fan' ? '#7fb3d5'
    : NEUTRAL;
  if(info?.state==='off')return NEUTRAL;
  // Some units (e.g. HomeWizard heaters) report no hvac_action - infer it.
  const now=Number(info?.current), target=Number(info?.target);
  if(Number.isFinite(now)&&Number.isFinite(target)&&now < target-0.3)return '#ff7043';
  return NEUTRAL;
};
const fmtTemp = value => Number.isFinite(Number(value)) ? (Math.round(Number(value)*10)/10)+'°' : '--';
function climateInfo(result){
  const a=result?.attributes||{};
  return {current:a.current_temperature, target:a.temperature, action:a.hvac_action,
    min:a.min_temp, max:a.max_temp, modes:a.hvac_modes||[], state:result?.state};
}
function lightRow(state, index, level, gap) {
  const slot=roomSlots(state)[index];
  const popOver={gestures:[{type:'LongPress',onLongPressStart:openPalette(index)}]};
  const singlePage=pageOrder(state).length===1;
  const cover=slot?.entity_id?.startsWith('cover.');
  const isSwitch=slot?.entity_id?.startsWith('switch.');
  const cameraFirst=Boolean(state.layout?.camera_primary);
  const hasSlider=!isSwitch&&(!cover||state.coverCapabilities?.[index]?.position);
  if(slot?.entity_id?.startsWith('climate.')){
    const info=(state.climate||[])[index]||{};
    const colour=climateColour(info);
    const onState=!(info.state==='off'||info.action==='off');
    const card=controlCard({id:'lightPower-'+index,icon:'iconHeat',label:slot.label,
      state:fmtTemp(info.current)+' \u2192 '+fmtTemp(info.target),
      colour,command:send('power',index),width:(hasSlider&&!cameraFirst)?'29%':'100%',
      height:cameraFirst?'50%':'100%',on:onState,...popOver});
    if(!hasSlider)return row([card],{width:'100%',height:0,grow:1,spacing:index?gap+2:0});
    if(cameraFirst)return container([card,
      container([brightnessTrack(index,level,gap,'climateTarget',slot.label,singlePage,colour)],{width:'100%',height:0,grow:1})
    ],{width:'100%',height:0,grow:1,spacing:4});
    return row([card,
      frame({type:'Container'},'#080709',{width:'1.6%',height:'100%',borderRadius:0}),
      container([brightnessTrack(index,level,gap,'climateTarget',slot.label,singlePage,colour)],{width:'69.4%',height:'100%'})
    ],{width:'100%',height:0,grow:1,spacing:index?gap+2:0});
  }
  const on=level>0;
  const stateText=isSwitch?(on?'On':'Off'):(cover?(on?Math.round(level)+'%':'Closed'):(on?Math.round(level)+'%':'Off'));
  const sliderColour=on?(state.lightHex?.[index]||c.gold):c.card;
  const label=controlCard({id:'lightPower-'+index,icon:'iconLight',label:slot.label,state:stateText,
    colour:sliderColour,command:send('power',index),on,
    width:(hasSlider&&!cameraFirst)?'29%':'100%',height:cameraFirst?'50%':'100%',...(!isSwitch?popOver:{})});
  if(cameraFirst)return container([
    label,
    ...(hasSlider?[container([brightnessTrack(index,level,gap,cover?'coverPosition':'brightness',slot.label,singlePage,state.lightHex?.[index])],
      {width:'100%',height:0,grow:1})]:[])
  ],{width:'100%',height:0,grow:1,spacing:4});
  return row([
    label,
    ...(hasSlider?[
      frame({type:'Container'},'#080709',{width:'1.6%',height:'100%',borderRadius:0}),
      container([brightnessTrack(index,level,gap,cover?'coverPosition':'brightness',slot.label,singlePage,state.lightHex?.[index])],
        {width:'69.4%',height:'100%'})
    ]:[])
  ],{width:'100%',height:0,grow:1,spacing:index?gap+2:0});
}
const lockLabel=state=>state.locked===true?(state.allowUnlock?'Unlock':'Locked'):state.locked===false?'Lock':'Check lock';
const lockAction=state=>state.locked===true?(state.allowUnlock?'unlock':'check'):state.locked===false?'lock':'check';
function lockCommands(state){
  return [setValue('roomLock-label','text',lockLabel(state)),setValue('roomLock','lockAction',lockAction(state))];
}
const quickSlots = state => state.layout?.quick_actions || [];
const quickAction = (slot, state) => {
  const domain=slot.entity_id.split('.')[0];
  if(domain==='lock'){
    const lock=state.quickStatus?.[slot.entity_id];
    if(lock?.state==='locked'&&lock.unlock)return 'unlock';
    if(lock?.state==='unlocked'&&lock.lock)return 'lock';
    return '';
  }
  return {scene:'turn_on',script:'turn_on',input_button:'press'}[domain]||'';
};
const quickLabel = (slot, state) => {
  if(!slot.entity_id.startsWith('lock.'))return slot.label;
  const action=quickAction(slot,state);
  return action ? (action==='unlock'?'Unlock ':'Lock ')+slot.label : slot.label;
};
function quickCommands(state) {
  return quickSlots(state).flatMap((slot,index)=>slot.entity_id.startsWith('lock.')?[
    setValue('quick-'+index+'-label','text',safe(quickLabel(slot,state))),
    setValue('quick-'+index,'accessibilityLabel',quickLabel(slot,state)),
    setValue('quick-'+index,'quickOperation',quickAction(slot,state)),
    setValue('quick-'+index,'disabled',!quickAction(slot,state)),
  ]:[]);
}
async function refreshQuick(state) {
  if(!quickSlots(state).some(slot=>slot.entity_id.startsWith('lock.')))return;
  const status=await ha('/api/quick/status'+(state.deviceQuery||''),undefined,850).catch(()=>null);
  state.quickStatus=status||{};
}
function room(state, demo, gap) {
  // Hide the Spotify/media block unless this display actually has a Spotify target configured.
  const showMedia = !state.layout || Boolean(state.layout.spotify_player);
  const camera = demo ? '' : web(state.cameraPoster || (!state.layout ? config.cameraStill : ''));
  const cover=web(state.artwork || (demo ? demoMedia[0].image : ''));
  const mediaLabel=state.track||(demo?'Focus mix':'Spotify');
  const volumePosition=apl('Math.round(100 * Math.max(0, Math.min(1, 1 - event.component.y / Math.max(1, event.component.height))))');
  const volume = state.volume ?? (demo ? 30 : 0);
  const setVolume = setValue('roomVolume','volumePreview',volumePosition);
  const volumeAdjusting = adjusting => ({
    ...setValue('roomVolume','volumeAdjusting',adjusting),sequencer:'volumeSettle'
  });
  const restoreNavigation = setValue('studioPages','navigation',pageOrder(state).length===1?'none':'normal');
  const volumeTrack={
    type:'TouchWrapper',id:'roomVolume',width:'12%',height:'100%',spacing:gap,accessibilityLabel:'Speaker volume',
    bind:[
      {name:'volume',type:'number',value:volume},
      {name:'volumePreview',type:'number',value:volume},
      {name:'volumeAdjusting',type:'boolean',value:false}
    ],
    onDown:[setValue('studioPages','navigation','none'),setVolume,volumeAdjusting(true)],
    onMove:[setVolume],
    onUp:[setVolume,restoreNavigation,{...send('volume',volumePosition),sequencer:'volume'},
      {...volumeAdjusting(false),delay:3500}],
    onCancel:[restoreNavigation,volumeAdjusting(false)],
    item:container(Array.from({length:10},(_,i)=>frame({type:'Container'},
      apl(`(volumeAdjusting ? volumePreview : volume) >= ${(10-i)*10-5} ? '${c.purple}' : '${c.card}'`),
      {width:'100%',height:0,grow:1,spacing:i?gap:0,borderRadius:0})),{width:'100%',height:'100%',justifyContent:'spaceBetween'})
  };
  const artworkPanel=row([
      {type:'TouchWrapper',width:'60%',height:'100%',onPress:showSpotify(),accessibilityLabel:'Open Spotify',
        item:frame(container([
          picture(cover,{id:'roomCover',position:'absolute',left:0,top:0,
            onLoad:[setValue('roomCoverPlaceholder','display','none')],
            onFail:[setValue('roomCoverPlaceholder','display','normal'),{...send('coverFailed'),sequencer:'coverDiagnostics'}]}),
          container([center('Spotify')],{id:'roomCoverPlaceholder',position:'absolute',left:0,top:0,width:'100%',height:'100%',display:cover?'none':'normal'})
        ],{width:'100%',height:'100%'}),c.card,{width:'100%',height:'100%'})},
      container([t(isTransportPlaying(state)?'Playing':'Paused',12,{id:'roomPlaying',color:c.gold}),t(safe(mediaLabel),19,{id:'roomTrack',fontWeight:'bold',maxLines:5}),t(safe(state.artist||''),15,{id:'roomArtist',color:c.soft,maxLines:3})],
        {width:0,grow:1,spacing:gap}),
      volumeTrack
    ],{width:'100%',height:0,grow:1,spacing:gap});
  const cameraPrimary=Boolean(state.layout?.camera_primary);
  // The camera tile, shared by both arrangements. In camera-first mode it fills the main column.
  const cameraTile = showMedia => ({type:'TouchWrapper',
    ...(cameraPrimary?{height:'100%'}:showMedia?{height:'25%'}:{height:0,grow:1}),
    width:'100%',spacing:4,
    onPress:[!demo && (config.bridge || web(config.camera)) ? send('cameraPlay') : setPage(4)],
    accessibilityLabel:'Open camera',item:frame(container([
      ...(!demo&&state.cameraUrl&&!(state.layout&&state.page===4)?[{type:'Video',id:'x16Preview',source:[{url:state.cameraUrl}],
        position:'absolute',left:0,top:0,width:'100%',height:'100%',
        autoplay:[0,3].includes(state.page)&&!state.cameraPlay,audioTrack:camMuted(state)?'none':'foreground',scale:state.layout?.camera_fill_preview?'best-fill':'best-fit',
        onPlay:[setValue('x16PreviewPoster','display','none')],
        onTrackFail:[setValue('x16PreviewPoster','display','normal'),
          {...send('cameraPreviewReturn'),delay:5000,sequencer:'cameraPreviewRetry'}]}]:[]),
      // If we have a stream URL the video is what we want on screen. Without this the poster
      // (a still snapshot) sits ON TOP of the video after every re-render and only gets hidden
      // by the video's onPlay - which never fires again, so the tile looks frozen.
      container([camera?picture(camera,{scale:state.layout?.camera_fill_preview?'best-fill':'best-fit'}):center('Camera')],{id:'x16PreviewPoster',
        position:'absolute',left:0,top:0,width:'100%',height:'100%',
        display:(!demo&&state.cameraUrl)?'none':'normal'})
    ],{width:'100%',height:'100%'}),c.card,{width:'100%',height:'100%'})});
  const strip=statsStrip(state,gap);
  const camList=(state.layout?.cameras||[]).filter(item=>item?.entity_id);
  const activeCam=Number.isInteger(state.cameraIndex)?state.cameraIndex:0;
  const camRow=camList.length>1?row(camList.map((item,index)=>
    button(item.label||item.entity_id.split('.',2)[1],send('cameraSelect',index),
      index===activeCam?c.gold:c.purple,{id:'camSel-'+index,grow:1,height:'100%',labelSize:13})
  ),{width:'100%',height:'8%',spacing:gap}):null;
  if(cameraPrimary)return container([
    ...(strip?[statsStrip(state,gap,'17%')]:[]),
    row([
      container([
        cameraTile(showMedia),
        ...(camRow?[camRow]:[])
      ],{width:0,grow:1,height:'100%',spacing:gap}),
      container(state.levels.map((value,index)=>lightRow(state,index,value,gap)),
        {width:'20%',height:'100%',spacing:gap,paddingLeft:16})
    ],{width:'100%',height:0,grow:1})
  ],{width:'100%',height:'100%',spacing:gap});
  return row([
    container(state.levels.map((value,index)=>lightRow(state,index,value,gap)),{width:'51%',height:'100%',paddingRight:32}),
    container([
      ...(strip?[strip]:[]),
      ...(!state.layout&&!config.bridge?[row([button(lockLabel(state),send('lock',apl('lockAction')),c.coral,{id:'roomLock',bind:[{name:'lockAction',type:'string',value:lockAction(state)}],width:'32%',height:'100%'}),button(state.roomOn?'Room off':'Room on',send('room'),c.gold,{id:'roomPower',width:'32%',height:'100%',spacing:4}),button(state.mode?'Chill out':'Studio',send('mode'),c.purple,{id:'roomMode',width:'32%',height:'100%',spacing:4})],{width:'100%',height:'6.5%'})]:[]),
      ...(quickSlots(state).length?[row(quickSlots(state).map((slot,index)=>{
        const action=quickAction(slot,state);
        return button(quickLabel(slot,state),send('quick',index,apl('quickOperation')),index===0?c.coral:c.purple,{
          id:'quick-'+index,bind:[{name:'quickOperation',type:'string',value:action}],
          disabled:!action,grow:1,height:'100%',spacing:index?4:0,labelSize:13
        });
      }),{width:'100%',height:'10%'})]:[]),
      ...(!state.layout||state.layout.camera?[cameraTile(showMedia)]:[]),
      ...(camRow?[camRow]:[]),
      ...(showMedia?[artworkPanel,
      row([transportIcon(true,{id:'roomPrev',width:'32%',height:'100%'}),button(playbackLabel(state),send('transport','media_play_pause',apl('buttonPlaying')),apl("buttonPlaying ? '#ffcc00' : '#2f2f34'"),{id:'roomTransport',bind:[{name:'buttonPlaying',type:'boolean',value:isTransportPlaying(state)===true}],width:'32%',height:'100%',spacing:4}),transportIcon(false,{id:'roomNext',width:'32%',height:'100%',spacing:4})],{width:'100%',height:'9%',spacing:gap})]:[])
    ],{width:'47%',height:'100%',spacing:gap})
  ],{width:'100%',height:'100%'});
}
function mac(state) {
  const shortcuts=shortcutSlots(state).map(({label},index)=>({
    type:'TouchWrapper',...pressMotion('macSurface-'+index),width:'32.6%',height:'100%',accessibilityLabel:label,
    onPress:[send('mac',index)],
    item:frame(row([
      {type:'VectorGraphic',source:'macIcon'+index,width:'3.5vw',height:'3.5vw',scale:'best-fit'},
      t(label,'3.1vw',{fontWeight:'bold',color:'#101019',spacing:'0.5vw',maxLines:1})
    ],{width:'100%',height:'100%',justifyContent:'center'}),'#30b5ca',
    {id:'macSurface-'+index,width:'100%',height:'100%',borderRadius:'5vw'})
  }));
  return container([0,1].map(index=>row(shortcuts.slice(index*3,index*3+3),
    {width:'100%',height:'12.6vw',spacing:index?'1.04vw':0,justifyContent:'spaceBetween'})),
  {width:'100%',height:'100%',justifyContent:'center'});
}
function slideshow(state, demo) {
  const sources=(demo?photos:state.photoSources||config.photos).map(web).filter(Boolean).slice(0,16);
  if(!sources.length)return container([center('Photos unavailable','50%'),button('Retry photos',send('reloadPhotos'),c.gold,{width:190,height:44})],{width:'100%',height:'100%',alignItems:'center',justifyContent:'center'});
  const toggle={type:'SetValue',componentId:'photoControls',property:'display',
    value:apl("showControls ? 'none' : 'normal'")};
  const last=sources.length-1;
  const next=demo||!state.photoSources?.length
    ? setPage(apl('photoIndex == '+last+' ? 0 : photoIndex + 1'),'studioPhotos')
    : {type:'Sequential',commands:[
      {...setPage(1,'studioPhotos','relative'),when:apl('photoIndex < '+last)},
      {...send('nextPhotoBatch'),when:apl('photoIndex == '+last)}
    ]};
  return container([
    {type:'Pager',id:'studioPhotos',width:'100%',height:'100%',navigation:'none',
      onPageChanged:[setValue('photosSurface','photoIndex',apl('event.source.value'))],
      initialPage:Math.min(state.photo,sources.length-1),items:sources.map((url,index)=>({
        type:'TouchWrapper',width:'100%',height:'100%',accessibilityLabel:'Show or hide slideshow controls',
        onPress:[toggle,setValue('photosSurface','showControls',apl('!showControls'))],item:picture(url,{id:'studioPhoto-'+index})
      }))},
    row([button('Previous',setPage(-1,'studioPhotos','relative'),c.card,{width:130,height:42}),
      button(state.paused?'Play':'Pause',{type:'SendEvent',arguments:['slides'],components:['studioPhotos']},c.gold,{width:115,height:42,spacing:8}),
      button('Next',next,c.card,{width:130,height:42,spacing:8})],
    {id:'photoControls',display:state.photoControls?'normal':'none',position:'absolute',bottom:12,left:0,justifyContent:'center',width:'100%'})
  ],{id:'photosSurface',bind:[{name:'showControls',type:'boolean',value:Boolean(state.photoControls)},
    {name:'photoIndex',type:'number',value:Math.min(state.photo,last)}],width:'100%',height:'100%'});
}

const showSpotify = () => [{...send('openSpotify'),sequencer:'spotifyOpenRequest'}];
const closeSpotify = () => [setValue('spotifyOverlay','display','none')];
function spotify(state) {
  const submit={type:'SendEvent',arguments:['search'],components:['studioSearch']};
  const search={type:'EditText',id:'studioSearch',width:'100%',height:38,text:safe(state.query),
    hint:'Search playlists, albums or songs',fontSize:15,color:c.white,hintColor:c.soft,maxLength:80,
    paddingLeft:11,paddingRight:8,submitKeyType:'go',onSubmit:[submit]};
  const groups=state.query?[['Search results',state.results||[]]]:
    [['Recently played playlists',state.recent||[]],['Your playlists',state.library||[]]];
  const grid=groups.flatMap(([label,items],group)=>[
    t(label,17,{fontWeight:'bold',height:29,color:c.gold,textAlignVertical:'center'}),
    ...(items.length?Array.from({length:Math.ceil(items.length/2)},(_,line)=>row(
      items.slice(line*2,line*2+2).map((item,column)=>({
        type:'LabPlaylistTile',itemData:{name:safe(item.name),image:item.image,uri:item.uri},
        tileId:'playlist-'+group+'-'+(line*2+column),spacing:column?6:0
      })),{width:'100%',height:106}
    )):[t(state.query?'No matching tracks, albums or playlists':group===0?'No recent playlists returned':'No saved playlists returned',14,{color:c.soft,height:29})])
  ]);
  const header=row([
    container([t('Spotify',29,{fontWeight:'bold',height:33}),t('configured speaker',12,{color:c.soft,height:15})],{grow:1}),
    button('Back to Room',closeSpotify(),c.purple,{id:'spotifyBack',width:112,height:34,labelSize:15})
  ],{width:'100%',height:49});
  const form=row([
    frame(search,'#242427',{grow:1,height:38,borderWidth:1,borderColor:'#3a3a40',borderRadius:19}),
    button('Search',[setValue('spotifyFeedback','text','Searching…'),setValue('spotifyFeedback','display','normal'),submit],c.gold,
      {id:'spotifySearch',width:78,height:37,spacing:7})
  ],{width:'100%',height:40,spacing:4});
  return frame(container([
    header,form,t(safe(state.spotifyFeedback||''),13,{id:'spotifyFeedback',display:state.spotifyFeedback?'normal':'none',height:19,color:c.gold}),
    {type:'Sequence',grow:1,width:'100%',spacing:5,items:grid}
  ],{id:'spotifyPanel',bind:[{name:'spotifyBusy',type:'boolean',value:false}],width:'100%',height:'100%',
    paddingLeft:13,paddingRight:13,paddingTop:9,paddingBottom:9}),
  '#242427F0',{width:'52%',minWidth:'52%',height:'96%',borderWidth:1,borderColor:'#3a3a40',borderRadius:17});
}
function camera(demo, state) {
  const video = demo ? '' : web(state.cameraUrl || (!state.layout ? config.camera : ''));
  const play = state.cameraPlay;
  const title = 'Camera';
  const poster = demo ? '' : web(state.cameraPoster || (!state.layout ? config.cameraStill : ''));
  if(video && play) {
    return container([
      {type:'Video',id:'studioCamera',source:[{url:video}],width:'100%',height:'100%',autoplay:true,audioTrack:camMuted(state)?'none':'foreground',scale:'best-fit',
        transform:[{scale:Math.max(100,Math.min(200,Number(state.layout?.camera_zoom)||100))/100}],
        onPlay:[setValue('cameraStatus','text',title+' · Live')],
        onTrackFail:[setValue('cameraStatus','text','Reconnecting…'),{...send('cameraFallback',apl('event.errorCode')),delay:2000,sequencer:'cameraFallback'}]},
      row([t(title+' · Connecting…',16,{id:'cameraStatus',grow:1}),
        button(camMuted(state)?'Unmute':'Mute',send('cameraAudio'),c.purple,{id:'cameraAudio',width:115,height:38,spacing:8}),
        button('Close',send('cameraClose'),c.purple,{width:115,height:38,spacing:8})],{position:'absolute',left:12,right:12,bottom:10,alignItems:'center'})
    ],{width:'100%',height:'100%'});
  }
  return container([
    poster ? picture(poster,{height:'75%'}) : center(title+(demo?' · No stream connected':' · Live stream unavailable'),'66%'),
    ...(state.cameraError?[t(safe(state.cameraError),14,{width:'100%',height:24,textAlign:'center',color:c.soft})]:[]),
    row([button('Back to dashboard',state.layout?send('cameraClose'):setPage(0),c.purple,{width:145,height:40}),
      ...((video||(!demo&&config.bridge))?[button('Retry live view',send('cameraPlay'),c.gold,{width:155,height:40,spacing:8})]:[]),
      ...((!demo&&state.nativeVideo)?[button('Open in Alexa player',send('cameraNative'),c.purple,{width:200,height:40,spacing:8})]:[])],{width:'100%',justifyContent:'center',spacing:5})
  ],{width:'100%',height:'100%',alignItems:'center',justifyContent:'center'});
}
const hueAnchors=[[255,0,0],[255,210,0],[0,230,0],[0,225,255],[0,0,255],[235,0,245]];
const saturationRows=[1,.72,.46,.22];
function paletteRGB(index){
  const hue=index%24/4;
  const first=hueAnchors[Math.floor(hue)];
  const second=hueAnchors[(Math.floor(hue)+1)%hueAnchors.length];
  const saturation=saturationRows[Math.floor(index/24)];
  const white=index<24?0:index<48?0:255;
  return first.map((channel,component)=>Math.round(white+(channel+(second[component]-channel)*(hue%1)-white)*saturation));
}
function palette(state,index) {
  const slot=roomSlots(state)[index];
  const singlePage=pageOrder(state).length===1;
  // Pop-over shell: dimmed backdrop with a centred card, so the page stays visible behind it.
  const shell = items => container([
    frame(container([
      row([t('',12,{grow:1}),button('Close',closePalette(index),c.purple,{id:'paletteClose-'+index,width:88,height:32,labelSize:14})],{width:'100%',height:34}),
      ...items
    ],{width:'100%',height:'100%',paddingLeft:14,paddingRight:14,paddingTop:4,paddingBottom:8}),
    c.card,{width:'74%',height:'94%',borderRadius:18,borderWidth:1,borderColor:'#3a3a40'})
  ],{id:'palette-'+index,display:'none',position:'absolute',top:0,left:0,width:'100%',height:'100%',
     justifyContent:'center',alignItems:'center',backgroundColor:'#99000000'});
  if(slot.entity_id?.startsWith('climate.')){
    const info=(state.climate||[])[index]||{};
    const modes=(info.modes||[]).slice(0,4).map(mode=>
      button(mode.charAt(0).toUpperCase()+mode.slice(1),send('climateMode',index,mode),c.purple,
        {grow:1,height:'100%',labelSize:14}));
    return shell([
      t(safe(slot.label),24),
      t('Now '+fmtTemp(info.current),18,{color:c.soft}),
      row([button('−',send('climateStep',index,-1),c.purple,{width:78,height:64}),
        t(fmtTemp(info.target),30,{id:'climateTarget-'+index,grow:1,textAlign:'center'}),
        button('+',send('climateStep',index,1),c.purple,{width:78,height:64})],{width:'100%',height:66,spacing:10}),
      ...(modes.length?[row(modes,{width:'100%',height:52,spacing:8})]:[]),
      button('Back to controls',closePalette(index),c.purple,{id:'paletteBack-'+index,width:190,height:42})
    ]);
  }
  if(slot.entity_id?.startsWith('cover.')){
    const features=state.coverCapabilities?.[index]||{};
    const buttons=[['Open','open_cover','open'],['Stop','stop_cover','stop'],['Close','close_cover','close']]
      .filter(([, ,feature])=>features[feature]).map(([label,action])=>
        button(label,send('coverAction',index,action),c.gold,{width:155,height:64,spacing:8}));
    return shell([
      t(safe(slot.label),28),
      ...(features.position?[t('Position',18,{spacing:12}),
        container([brightnessTrack(index,state.levels[index],7,'coverDetail',slot.label,singlePage)],
          {width:'100%',height:108,spacing:8})]:[]),
      row(buttons,{width:'100%',height:76,spacing:12}),
      button('Back',closePalette(index),c.purple,{width:170,height:42,spacing:10})
    ]);
  }
  const light=state.colourSettings?.[index]||{};
  const brightness=state.levels[index]||state.lastBrightness?.[index]||0;
  const temperature=Boolean(light.white||light.rgb);
  const labels=(left,right)=>row([t(left,16,{grow:1}),t(right,16)],{width:'100%',height:24,spacing:8});
  const colours=light.rgb?saturationRows.map((_,rowIndex)=>({
    type:'Container',direction:'row',width:'100%',height:32,spacing:rowIndex?4:8,
    data:Array.from({length:24},(_,column)=>{
      const swatch=rowIndex*24+column;
      return '#'+paletteRGB(swatch).map(channel=>channel.toString(16).padStart(2,'0')).join('');
    }),
    items:[{type:'LabSwatch',lightIndex:index,swatchIndex:apl(rowIndex+' * 24 + index'),fill:apl('data')}]
  })):[];
  return shell([
    t(safe(slot.label),24),...colours,labels('Brightness',''),
    container([brightnessTrack(index,brightness,5,'paletteBrightness',slot.label,singlePage,state.lightHex?.[index])],{width:'100%',height:light.rgb?54:82}),
    ...(temperature?[labels('Cool white','Warm white'),
      container([brightnessTrack(index,light.level??50,5,'temperature',slot.label,singlePage)],{width:'100%',height:light.rgb?54:82})]:[]),
    button('Back to lights',closePalette(index),c.purple,{id:'paletteBack-'+index,width:170,height:42,spacing:10})
  ]);
}
function view(state,demo,viewport) {
  const height=(viewport?.currentPixelHeight||600)*160/(viewport?.dpi||160);
  const gap=Math.max(4,Math.min(9,(height-82)*0.012));
  const start=state.page;
  // Wallpaper + clock only make sense against a live bridge (and not over fullscreen camera).
  const wallpaper=(!demo&&config.bridge)?web(wallpaperSource.startsWith('/')?(config.base.replace(/\/+$/,'')+wallpaperSource):wallpaperSource):'';
  const art=wallpaper&&!(state.layout&&start===4)?wallpaper:'';
  const showClock=!demo&&config.bridge&&!(state.layout&&start===4);
  const photoAuto={type:'AutoPage',componentId:'studioPhotos',duration:state.photoDelay||10000,sequencer:'photoCycle'};
  const order=pageOrder(state);
  const pageIndex=slot=>order.indexOf(slot);
  const pageMatch=slot=>apl('event.source.value == '+pageIndex(slot));
  const pager={type:'Pager',id:'studioPages',initialPage:Math.max(0,pageIndex(start===3||(state.layout&&start===4)?0:start)),width:'100%',grow:1,pageDirection:'horizontal',navigation:order.length===1?'none':'normal',
    onPageChanged:[
      ...(!state.paused&&order.includes(2)?[{...photoAuto,when:pageMatch(2)}]:[]),
      ...(order.includes(3)?[{type:'Sequential',sequencer:'spotifyOpen',when:pageMatch(3),commands:showSpotify()}]:[]),
      ...(!demo&&state.cameraUrl&&order.includes(0)&&!(state.layout&&start===4)?[
        {type:'Sequential',sequencer:'cameraPreviewReturn',when:pageMatch(0),commands:[
          setValue('x16PreviewPoster','display','normal'),send('cameraPreviewReturn')]},
        {type:'ControlMedia',componentId:'x16Preview',command:'pause',sequencer:'cameraPreviewPause',when:apl('event.source.value != '+pageIndex(0))}
      ]:[])
    ],items:order.map(slot=>[
      ()=>room(state,demo,gap),()=>mac(state),()=>slideshow(state,demo),
      ()=>container([],{width:'100%',height:'100%'}),()=>camera(demo,state)
    ][slot]())};
  const overlay=container([
    {type:'TouchWrapper',width:'100%',height:'100%',position:'absolute',left:0,top:0,accessibilityLabel:'Close Spotify',
      onPress:closeSpotify(),item:frame({type:'Container'},'#00000040',{width:'100%',height:'100%',borderRadius:0})},
    spotify(state)
  ],{id:'spotifyOverlay',display:start===3?'normal':'none',position:'absolute',left:0,top:0,
    width:'100%',height:'100%',alignItems:'center',justifyContent:'center'});
  const cameraOverlay=state.layout&&start===4?[frame(camera(demo,state),'#000000',{
    id:'layoutCamera',position:'absolute',top:0,left:0,width:'100%',height:'100%',borderRadius:0
  })]:[];
  const content=container([pager,...roomSlots(state).map((_,index)=>palette(state,index)),...cameraOverlay,overlay],{width:'100%',grow:1});
  const doc={type:'APL',version:'1.8',theme:'dark',settings:{idleTimeout:3600000},
    layouts:{LabPlaylistTile:{
      parameters:[{name:'itemData',type:'any'},{name:'tileId',type:'string'}],
      item:{type:'TouchWrapper',width:'49%',height:'100%',disabled:apl('spotifyBusy'),
        ...pressMotion(apl('tileId')),
        accessibilityLabel:apl("'Play '+itemData.name"),
        onPress:[setValue('spotifyFeedback','text',apl("'Starting '+itemData.name+'…'")),
          setValue('spotifyFeedback','display','normal'),
          setValue('spotifyPanel','spotifyBusy',true),send('playItem',apl('itemData.uri'))],
        item:frame(row([
          {type:'Image',source:apl('itemData.image'),scale:'best-fit',width:88,height:88},
          container([
            t(apl('itemData.name'),19,{width:'100%',maxLines:3,fontWeight:'bold'})
          ],{grow:1,spacing:6,justifyContent:'center'})
        ],{width:'100%',height:'100%',paddingLeft:5,paddingRight:5}), '#42385f',
        {id:apl('tileId'),width:'100%',height:'100%',borderRadius:9})}
    },LabSwatch:{
      parameters:[{name:'lightIndex',type:'number'},{name:'swatchIndex',type:'number'},{name:'fill',type:'color'}],
      item:{type:'TouchWrapper',...pressMotion(apl("'swatch-'+lightIndex+'-'+swatchIndex")),
        grow:1,height:'100%',spacing:3,accessibilityLabel:apl("'Colour '+(swatchIndex+1)"),
        onPress:[send('colour',apl('lightIndex'),apl('swatchIndex'))],
        item:frame({type:'Container'},apl('fill'),{id:apl("'swatch-'+lightIndex+'-'+swatchIndex"),width:'100%',height:'100%',borderRadius:4})}
    }},
    graphics:Object.fromEntries([...macIcons.map((path,index)=>['macIcon'+index,path,'#101019']),
      ['trackPrevious','M5,5H8V19H5ZM19,5L9,12L19,19Z',c.purple],
      ['trackNext','M16,5H19V19H16ZM5,5L15,12L5,19Z',c.purple],
      ['iconLight','M12,2A7,7 0 0,0 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H15A1,1 0 0,0 16,17V14.74C17.81,13.47 19,11.38 19,9A7,7 0 0,0 12,2M9,21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9V21Z','#ffffff'],
      ['iconHeat','M15,13V5A3,3 0 0,0 12,2A3,3 0 0,0 9,5V13A5,5 0 1,0 15,13M12,4A1,1 0 0,1 13,5V8H11V5A1,1 0 0,1 12,4Z','#ffffff']].map(([name,pathData,fill])=>[name,{
      type:'AVG',version:'1.0',width:24,height:24,items:[{type:'path',pathData,fill}]
    }])),
    mainTemplate:{parameters:['data'],items:[frame(container([
      ...(art?[{type:'Image',source:art,scale:'best-fill',align:'top',width:'100vw',height:'100vh',position:'absolute',
        onLoad:[send('wallpaperLoad')],onFail:[send('wallpaperFail')]}]:[]),
      ...(showClock?[t(clockText(),30,{id:'lab-clock',position:'absolute',top:'0.2vh',left:0,width:'100%',paddingRight:'4vw',textAlign:'right',color:c.white,fontWeight:'bold'})]:[]),
      content,
      t('',13,{display:'none',position:'absolute',left:8,bottom:5,color:c.soft,id:'panel-status',maxLines:1,height:18,width:'98%'})
    ],{width:'100%',height:'100%',paddingLeft:8,paddingRight:8,paddingTop:art?logoBand:4,paddingBottom:4}),state.layout&&start===4?'#000000':c.ink,{width:'100vw',height:'100vh',borderRadius:0})]},
    onDisplayStateChange:!demo&&config.bridge?[{...send('panelPresence',apl('event.displayState')),sequencer:'panelPresence'}]:[],
    ...(!demo&&config.bridge?{handleTick:[{minimumDelay:3000,commands:[{...send('artworkTick',apl('displayState')),sequencer:'artworkRefresh'}]}]}:{}),
  };
  if(start===2&&!state.paused&&state.palette===null&&(demo||state.photoSources?.length||config.photos.length))doc.onMount=[photoAuto];
  return doc;
}
function pageFromEvent(request,state){
  // The fullscreen camera covers the pager; its hidden Room page is not the visible page.
  if(state.layout && state.page===4)return 4;
  const value=request.components?.studioPages?.value??request.components?.studioPages;
  return Number.isInteger(value)?pageOrder(state)[value]??state.page:state.page;
}
function setLayoutControlState(state,lights){
  state.colourSettings=lights.map(result=>{
    const attrs=result?.attributes||{};
    const modes=attrs.supported_color_modes||[];
    const min=attrs.min_color_temp_kelvin||2700,max=attrs.max_color_temp_kelvin||5500;
    return {rgb:modes.some(mode=>['hs','xy','rgb','rgbw','rgbww'].includes(mode)),white:modes.includes('color_temp'),
      min,max,level:max>min&&attrs.color_temp_kelvin?bounded((max-attrs.color_temp_kelvin)*100/(max-min)):50};
  });
  state.coverCapabilities=lights.map((result,index)=>{
    if(!roomSlots(state)[index]?.entity_id?.startsWith('cover.'))return {};
    const flags=result?.attributes?.supported_features||0;
    return {open:Boolean(flags&1),close:Boolean(flags&2),position:Boolean(flags&4),stop:Boolean(flags&8),pending:!result||result.state==='unavailable'||result.state==='unknown'};
  });
  state.lightHex=lights.map(result=>lightHex(result));
  state.climate=lights.map((result,index)=>roomSlots(state)[index]?.entity_id?.startsWith('climate.')?climateInfo(result):null);
  state.levels=lights.map((result,index)=>{
    const slot=roomSlots(state)[index];
    if(slot?.entity_id?.startsWith('climate.')){
      const info=climateInfo(result);
      const min=Number(info.min)||5,max=Number(info.max)||35,target=Number(info.target);
      return Number.isFinite(target)&&max>min?bounded((target-min)*100/(max-min)):0;
    }
    return slot?.entity_id?.startsWith('cover.')
      ? bounded(result?.attributes?.current_position??(result?.state==='open'?100:0))
      : result?.state==='on'?bounded((result.attributes?.brightness??255)*100/255):0;
  });
}
async function refreshLightMeters(state) {
  const slots = roomSlots(state);
  const updates = await Promise.all(slots.map(slot =>
    slotLookup(slot?.entity_id, state)));
  const previous = state.levels.slice();
  const commands = [];
  const levels = updates.map((result, index) => {
    if (slots[index]?.entity_id?.startsWith('climate.')) {
      const info=climateInfo(result);
      (state.climate??=[])[index]=info;
      const colour=climateColour(info), ink=inkFor(colour);
      const min=Number(info.min)||5,max=Number(info.max)||35,target=Number(info.target);
      const pct=Number.isFinite(target)&&max>min?bounded((target-min)*100/(max-min)):0;
      const pendingClimate=Date.now()-((state.localLevelAt||[])[index]||0)<45000;
      if(!pendingClimate||Math.abs(pct-previous[index])<=2){
        state.levels[index]=pct;
        commands.push(setValue('climateTarget-'+index,'brightness',pct));
      }
      const pillOn=!(info.state==='off'||info.action==='off');
      commands.push(
        setValue('lightPower-'+index+'-state','text',fmtTemp(info.current)+' \u2192 '+fmtTemp(info.target)),
        setValue('lightPower-'+index+'-surface','backgroundColor',colour),
        setValue('lightPower-'+index+'-label','color',ink),
        setValue('lightPower-'+index+'-state','color',ink),
        setValue('lightPower-'+index+'-pill','backgroundColor',pillOn?ink:'#00000055'),
        setValue('lightPower-'+index+'-knob','backgroundColor',pillOn?ink:'#6b6b73'),
        setValue('lightPower-'+index+'-knob','left',pillOn?'50%':2));
      return previous[index];
    }
    if (!result || !['on', 'off'].includes(result.state) ||
        !slots[index]?.entity_id?.startsWith('light.')) return previous[index];
    const level = result.state === 'on' ? bounded((result.attributes?.brightness ?? 255) * 100 / 255) : 0;
    // A group light reports its members' average, which lags well behind a change we just made.
    // Keep showing the value we set until Home Assistant confirms it (or the window expires).
    const hex = lightHex(result);
    if ((state.lightHex || [])[index] !== hex) {
      (state.lightHex ??= [])[index] = hex;
      commands.push(setValue('brightness-' + index, 'lightColour', hex),
        setValue('paletteBrightness-' + index, 'lightColour', hex));
    }
    const entity=slots[index]?.entity_id||'';
    const isSwitch=entity.startsWith('switch.'), isCover=entity.startsWith('cover.');
    const cardColour=level>0?(hex||c.gold):c.card, ink=inkFor(cardColour);
    const pillOn=level>0;
    commands.push(
      setValue('lightPower-'+index+'-state','text',
        isSwitch?(level>0?'On':'Off'):(isCover?(level>0?level+'%':'Closed'):(level>0?level+'%':'Off'))),
      setValue('lightPower-'+index+'-surface','backgroundColor',cardColour),
      setValue('lightPower-'+index+'-label','color',ink),
      setValue('lightPower-'+index+'-state','color',ink),
      setValue('lightPower-'+index+'-pill','backgroundColor',pillOn?ink:'#00000055'),
      setValue('lightPower-'+index+'-knob','backgroundColor',pillOn?ink:'#6b6b73'),
      setValue('lightPower-'+index+'-knob','left',pillOn?'50%':2));
    const pending = Date.now() - ((state.localLevelAt || [])[index] || 0) < 45000;
    if (pending && Math.abs(level - previous[index]) > 2) return previous[index];
    commands.push(setValue('brightness-' + index, 'brightness', level),
      setValue('paletteBrightness-' + index, 'brightness', level));
    return level;
  });
  state.levels = levels;
  return commands;
}
// Per-room stats strip: any sensor/number entity, shown as label + value + unit.
async function refreshStats(state){
  const slots=state.layout?.stats||[];
  if(!slots.length){state.stats=[];return [];}
  const results=await Promise.all(slots.map(slot=>slotLookup(slot.entity_id,state)));
  state.stats=results.map(result=>{
    const unit=String(result?.attributes?.unit_of_measurement||'').trim();
    const value=result&&!['unavailable','unknown'].includes(result.state)?String(result.state):null;
    return {text:value===null?'Offline':(value+(unit?' '+unit:''))};
  });
  return state.stats.map((info,index)=>setValue('statValue-'+index,'text',info.text));
}
function statsStrip(state,gap,height='9%'){
  const slots=state.layout?.stats||[];
  if(!slots.length)return null;
  return row(slots.map((slot,index)=>{
    const info=(state.stats||[])[index]||{};
    const series=(state.history||{})[slot.entity_id];
    const graph=index===0&&series?sparkline(series,c.gold,'statGraph-'+index):null;
    return container([
      ...(graph?[{...graph,position:'absolute',left:0,bottom:0,width:'100%',height:'62%',opacity:0.45}]:[]),
      container([
        t(safe(slot.label),11,{color:c.soft,width:'100%',maxLines:1}),
        t(info.text||'--',16,{id:'statValue-'+index,fontWeight:'bold',width:'100%',maxLines:1})
      ],{width:'100%',height:'100%',justifyContent:'center',spacing:1})
    ],{grow:index===0&&slots.length>1?4:1,height:'100%',justifyContent:'center',spacing:1});
  }),{width:'100%',height,spacing:gap});
}
async function refreshLayoutControls(state){
  const [states,cameraInfo]=await Promise.all([
    Promise.all(roomSlots(state).map(slot=>slotLookup(slot.entity_id,state))),
    getCamera(state).catch(()=>null),refreshQuick(state)
  ]);
  setLayoutControlState(state,states);
  await refreshStats(state);
  state.cameraUrl=cameraInfo?.video;
  state.cameraPoster=cameraInfo?.poster;
}
async function change(state,args,demo){
  const [type,index,value]=args;
  if(type==='quick'){
    const selected=quickSlots(state)[index];
    if(demo||!selected||!value||value!==quickAction(selected,state))return;
    state.quickStatus=await ha('/api/quick/'+selected.entity_id+'/'+value+(state.deviceQuery||''),{});
    return;
  }
  const slot=roomSlots(state)[index];
  const domain=slot?.entity_id?.split('.')[0];
  if(state.layout&&['room','mode','lock'].includes(type))return;
  if(domain==='cover'&&['power','coverPosition','coverAction'].includes(type)){
    const current=state.levels[index];
    let isOpen=current>0;
    if(type==='power'&&!demo){
      const actual=await slotLookup(slot.entity_id,state);
      if(!actual||['unknown','unavailable'].includes(actual.state))throw Error('Cover unavailable');
      isOpen=['open','opening'].includes(actual.state)||(actual.attributes?.current_position>0&&actual.state!=='closing');
    }
    const action=type==='coverPosition'?'set_cover_position'
      :type==='power'?(isOpen?'close_cover':'open_cover'):value;
    const feature={set_cover_position:'position',open_cover:'open',close_cover:'close',stop_cover:'stop'}[action];
    if(!feature||!state.coverCapabilities?.[index]?.[feature])throw Error('Cover action unavailable');
    const position=bounded(value);
    const payload={entity_id:slot.entity_id,...(action==='set_cover_position'?{position}:{})};
    if(!demo)await service('cover',action,payload,state.deviceQuery);
    state.levels[index]=action==='set_cover_position'?position:action==='open_cover'?100:action==='close_cover'?0:current;
    return;
  }
  if(domain==='switch'&&type==='power'){
    const current=await slotLookup(slot.entity_id,state);
    if(!current||!['on','off'].includes(current.state))throw Error('Switch unavailable');
    await service('switch',current.state==='on'?'turn_off':'turn_on',{entity_id:slot.entity_id},state.deviceQuery);
    return;
  }
  if(type==='pick'&&Number.isInteger(index)&&index>=0&&index<roomSlots(state).length){state.palette=index;return;}
  if(type==='navigate'&&Number.isInteger(index)&&pages[index]){state.palette=null;state.page=index;return;}
  if(type==='paletteClose'){state.palette=null;state.page=0;return;}
  if(type==='reloadPhotos'){state.page=2;await loadPhotos(state);return;}
  if(type==='cameraFallback'){
    const code=Number.isFinite(index)?index:'unreported';
    const status=config.bridge?await ha('/api/camera/status'+(state.deviceQuery||'')).catch(()=>null):null;
    state.cameraPlay=false;state.page=4;
    state.cameraError='Echo player '+code+' · '+(status?.phase||'bridge status unavailable');
    if(status)state.cameraError+=' ('+status.playlists+' playlists, '+status.segments+' segments)';
    console.info('HA Dashboard camera diagnostic',state.cameraError);
    if(Date.now()-(state.cameraAttemptAt||0)>20000)state.cameraRetries=0;
    if(demo||!config.bridge||(state.cameraRetries||0)>=3)return;
    state.cameraRetries=(state.cameraRetries||0)+1;
    const live=await getCamera(state).catch(()=>null);
    if(live?.video){
      state.cameraUrl=live.video;
      state.cameraPoster=live.poster||state.cameraPoster;
      state.cameraAttemptAt=Date.now();
      state.cameraPlay=true;
    }
    return;
  }
  if(type==='slides'){state.photoControls=true;state.paused=!state.paused;state.page=2;return;}
  if(type==='cameraClose'){
    state.cameraPlay=false;
    const back=state.layout?.doorbell_return_page ?? 0;
    state.page=pageOrder(state).includes(back)?back:pageOrder(state)[0];
    return;
  }
  if(type==='cameraPlay'){
    state.page=4;state.cameraPlay=false;state.cameraError='';state.cameraRetries=0;state.cameraAttemptAt=Date.now();
    if(!demo&&config.bridge){const result=await getCamera(state);state.cameraUrl=result.video;state.cameraPoster=result.poster;}
    state.cameraPlay=Boolean(state.cameraUrl||web(config.camera));
    if(!state.cameraPlay)state.cameraError='Home Assistant returned no camera stream URL';
    return;
  }
  if(type==='climateTarget'&&slot?.entity_id?.startsWith('climate.')){
    const info=(state.climate||[])[index]||{};
    const min=Number(info.min)||5,max=Number(info.max)||35;
    const temp=Math.round((min+(bounded(value)/100)*(max-min))*2)/2;
    if(!demo)await service('climate','set_temperature',{entity_id:slot.entity_id,temperature:temp},state.deviceQuery);
    info.target=temp;
    (state.climate??=[])[index]=info;
    (state.localLevelAt??=[])[index]=Date.now();
    state.levels[index]=bounded(value);
    return [setValue('lightPower-'+index+'-state','text',fmtTemp(info.current)+' \u2192 '+fmtTemp(info.target))];
  }
  if(type==='power'&&slot?.entity_id?.startsWith('climate.')){
    const info=(state.climate||[])[index]||{};
    const off=info.state==='off'||info.action==='off';
    if(!demo)await service('climate','set_hvac_mode',{entity_id:slot.entity_id,hvac_mode:off?'heat':'off'},state.deviceQuery);
    info.state=off?'heat':'off';
    info.action=off?'heating':'off';
    (state.climate??=[])[index]=info;
    const colour=climateColour(info), ink=inkFor(colour);
    return [setValue('lightPower-'+index+'-surface','backgroundColor',colour),
      setValue('lightPower-'+index+'-label','color',ink),setValue('lightPower-'+index+'-state','color',ink)];
  }
  if((type==='light'||type==='power'||type==='colour')&&Number.isInteger(index)&&index>=0&&index<roomSlots(state).length){
    const id=slot?.entity_id;
    if(state.layout&&domain!=='light')throw Error('Light action unavailable');
    if(type==='colour'){
      if(!Number.isInteger(value)||value<0||value>=96)return;
      if(!demo&&id)await service('light','turn_on',{entity_id:id,rgb_color:paletteRGB(value)},state.deviceQuery);
      return;
    }
    if(!demo&&!id)throw Error('Light entity unavailable');
    state.lastBrightness??=[];
    const current=type==='power'&&!demo?await slotLookup(id,state):null;
    const currentLevel=Number.isFinite(current?.attributes?.brightness)?bounded(current.attributes.brightness*100/255):state.levels[index];
    const on=current?.state==='on'||(current?.state!=='off'&&state.levels[index]>0);
    if(currentLevel>0)state.lastBrightness[index]=currentLevel;
    const target=type==='power'?(on?0:state.lastBrightness[index]):bounded(value);
    const turningOn=type==='power'?!on:target>0;
    if(!demo)await service('light',turningOn?'turn_on':'turn_off',{
      entity_id:id,...(turningOn&&target>0?{brightness_pct:target}:{})
    },state.deviceQuery);
    let level=target;
    if(turningOn&&!level){
      const refreshed=demo?null:await slotLookup(id,state);
      level=Number.isFinite(refreshed?.attributes?.brightness)?bounded(refreshed.attributes.brightness*100/255):0;
    }
    if(level>0)state.lastBrightness[index]=level;
    (state.localLevelAt??=[])[index]=Date.now();
    state.levels[index]=level||0;return;
  }
  if(type==='temperature'&&Number.isInteger(index)){
    const light=state.colourSettings?.[index];
    if(!light?.white&&!light?.rgb)return;
    const level=bounded(value);
    const kelvin=Math.round(light.max-(light.max-light.min)*level/100);
    const rgb=[255,Math.round(245-level*0.75),Math.round(255-level*1.38)];
    if(!demo)await service('light','turn_on',{entity_id:slot?.entity_id,...(light.white?{color_temp_kelvin:kelvin}:{rgb_color:rgb})},state.deviceQuery);
    light.level=level;return;
  }
  if(type==='volume'){
    const volume=bounded(index);
    if(!demo){
      const target=mediaTarget(state);
      if(!target)throw Error('Speaker unavailable');
      await service('media_player','volume_set',{entity_id:target,volume_level:volume/100},state.deviceQuery);
    }
    state.volume=volume;return;
  }
  if(type==='room'&&(demo||config.room)){
    if(!demo)await service('light',state.roomOn?'turn_off':'turn_on',{entity_id:config.room});
    state.roomOn=!state.roomOn;return;
  }
  if(type==='lock'){
    if(!demo){
      if(!config.lock)throw Error('Door unavailable');
      const current=await lookup(config.lock);
      if(!['locked','unlocked'].includes(current?.state))throw Error('Door state unavailable');
      state.locked=current.state==='locked';
      const permitted=index==='lock'||(index==='unlock'&&state.allowUnlock);
      if(!permitted){state.message=state.locked?'Door is locked':'Door is unlocked';return;}
      await service('lock',index,{entity_id:config.lock});
      const updated=await lookup(config.lock);
      state.locked=updated?.state==='locked'?true:updated?.state==='unlocked'?false:null;
      state.message=index==='unlock'?(state.locked===false?'Door is unlocked':'Unlock command sent'):
        (state.locked===true?'Door is locked':'Lock command sent');
      return;
    }
    state.locked=index!=='unlock';return;
  }
  if(type==='mode'){
    const scene=state.mode?config.chill:config.studio;
    if(!demo&&scene)await service('scene','turn_on',{entity_id:scene});
    state.mode=!state.mode;return;
  }
  if(type==='mac'&&Number.isInteger(index)){
    const shortcut=shortcutSlots(state)[index];
    if(!demo&&shortcut?.entity_id)await service('script','turn_on',{entity_id:shortcut.entity_id},state.deviceQuery);
    return;
  }
  if(type==='openSpotify'){state.page=3;state.query='';state.results=[];state.spotifyFeedback='';return;}
  if(type==='playItem'){
    const item=[...(state.library||[]),...(state.recent||[]),...(state.results||[])].find(entry=>entry.uri===index);
    if(!item)throw Error('Spotify item unavailable');state.page=3;state.spotifyFeedback='';
    if(!demo)await playUri(state,item.uri);
    if(item.uri.startsWith('spotify:playlist:'))state.recent=[item,...(state.recent||[]).filter(entry=>entry.uri!==item.uri)].slice(0,8);
    state.spotifyFeedback='Sent to configured speaker';
    if(demo){state.track=item.name;state.playing=true;return;}
    return;
  }
  if(type==='transport'&&['media_previous_track','media_play_pause','media_next_track'].includes(index)){
    if(demo){if(index==='media_play_pause')state.playing=!state.playing;return;}
    const media=mediaTarget(state);
    if (config.spotify) {
      const pause = typeof value === 'boolean' ? value : isTransportPlaying(state) === true;
      const action = {
        media_play_pause: pause ? 'player_media_pause' : 'player_transfer_playback',
        media_next_track: 'player_media_skip_next',
        media_previous_track: 'player_media_skip_previous',
      }[index];
      const destination = action === 'player_transfer_playback' ? spotifyTarget(state) : '';
      if (action === 'player_transfer_playback' && !destination) throw Error('Spotify speaker unavailable');
      await service('spotifyplus', action, {
        entity_id:config.spotify, ...(destination ? {device_id:destination,play:true} : {})
      }, state.deviceQuery);
      if (index === 'media_play_pause') state.spotifyPlaying = !pause;
      return;
    }
    if(media)await service('media_player',index,{entity_id:media},state.deviceQuery);
    return;
  }
  state.message='This control is unavailable';
}
const acknowledgementChime = { type: 'SSML', ssml: '<speak><audio src="soundbank://soundlibrary/ui/gameshow/amzn_ui_sfx_gameshow_tally_positive_01"/></speak>' };
function speech(message){return {version:'1.0',response:{outputSpeech:{type:'PlainText',text:message},shouldEndSession:true}};}
const timerPermission = 'alexa::alerts:timers:skill:readwrite';
const timerApiOrigins = new Set([
  'https://api.amazonalexa.com',
  'https://api.eu.amazonalexa.com',
  'https://api.fe.amazonalexa.com'
]);

async function panelTimer(request, system) {
  const duration = request.intent.slots?.Duration?.value;
  const parts = typeof duration === 'string' && /^PT(?:(\d{1,4})H)?(?:(\d{1,4})M)?(?:(\d{1,4})S)?$/.exec(duration);
  const amounts = ['hour', 'minute', 'second'].map((unit, index) => [Number(parts?.[index + 1] || 0), unit]);
  const length = amounts[0][0] * 3600 + amounts[1][0] * 60 + amounts[2][0];
  if (length < 1 || length > 7200) {
    return { message: 'Say set a timer for ten seconds, or give me another duration up to two hours.' };
  }
  if (!timerApiOrigins.has(system.apiEndpoint) || !system.apiAccessToken) {
    return { message: 'Alexa could not set a timer on this device.' };
  }
  const body = JSON.stringify({
    duration,
    creationBehavior: { displayExperience: { visibility: 'HIDDEN' } },
    triggeringBehavior: { operation: { type: 'NOTIFY_ONLY' }, notificationConfig: { playAudible: true } }
  });
  try {
    const { status, code } = await new Promise((resolve, reject) => {
      const call = https.request(system.apiEndpoint + '/v1/alerts/timers', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + system.apiAccessToken,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(body)
        }
      }, incoming => {
        let content = '';
        incoming.setEncoding('utf8');
        incoming.on('data', chunk => { if (content.length < 4096) content += chunk; });
        incoming.on('error', reject);
        incoming.on('end', () => {
          let code;
          try { code = JSON.parse(content).code; } catch {}
          resolve({ status: incoming.statusCode, code });
        });
      });
      call.setTimeout(2500, () => call.destroy(new Error('Timer API timed out')));
      call.on('error', reject);
      call.end(body);
    });
    if (status >= 200 && status < 300) {
      const spoken = amounts.filter(([value]) => value)
        .map(([value, unit]) => value + ' ' + unit + (value === 1 ? '' : 's')).join(' and ');
      return { message: 'Timer set for ' + spoken + '.' };
    }
    if (code === 'MAX_TIMERS_EXCEEDED') return { message: 'There are too many timers already running.' };
    if (status === 401 || status === 403) {
      return {
        message: 'Allow timers for HA Dashboard in the Alexa app, then ask me again.',
        card: { type: 'AskForPermissionsConsent', permissions: [timerPermission] }
      };
    }
    console.warn('HA Dashboard timer rejected:', status, code || '');
    return { message: 'Alexa could not set that timer.' };
  } catch (error) {
    console.warn('HA Dashboard timer request failed:', error.name);
    return { message: 'I could not confirm that Alexa set the timer.' };
  }
}

function openYouTube() {
  const status = 'youtubeLaunchStatus';
  const open = {
    type: 'OpenURL', source: 'https://www.youtube.com/',
    onFail: [setValue(status, 'text', 'Could not open YouTube.')]
  };
  return { version: '1.0', response: { directives: [{
    type: 'Alexa.Presentation.APL.RenderDocument', token: 'studio-panel-youtube',
    document: {
      type: 'APL', version: '1.8', theme: 'dark', onMount: [open],
      mainTemplate: { items: [container([
        t('Opening YouTube…', 28, { id: status }),
        button('Open YouTube', open, c.purple, { width: 180, height: 48 })
      ], { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' })] }
    },
    datasources: {}
  }] } };
}


const panelDeviceActions = new Map([
  ['TurnPanelDeviceOnIntent', 'turn_on'],
  ['TurnPanelDeviceOffIntent', 'turn_off'],
  ['SetPanelBrightnessIntent', 'brightness']
]);
const panelDeviceName = value => value.normalize('NFKC').toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^the /, '');

function panelBrightness(value) {
  if (/^\d{1,3}$/.test(value)) return Number(value);
  if (value === 'one hundred' || value === 'a hundred') return 100;
  const units = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
    'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
    'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  if (units.includes(value)) return units.indexOf(value);
  const [ten, unit, extra] = value.replace(/-/g, ' ').split(/\s+/);
  if (extra || !tens.includes(ten) || (unit && !units.slice(1, 10).includes(unit))) return NaN;
  return (tens.indexOf(ten) + 2) * 10 + (unit ? units.indexOf(unit) : 0);
}

const studioRoutineShortcuts = new Map(Object.entries({
  "ChillOutShortcutIntent": "chill out mode",
  "SickModeShortcutIntent": "sick mode",
  "StudioModeShortcutIntent": "studio mode",
  "RedAlertShortcutIntent": "red alert"
}));

const alexaSmartHomeActions = new Map([
  ['OpenPanelDeviceIntent', 'open'], ['ClosePanelDeviceIntent', 'close'],
  ['TurnPanelDeviceOnIntent', 'turn on'], ['TurnPanelDeviceOffIntent', 'turn off'],
  ['TurnPanelDeviceStateIntent', 'turn'], ['PowerPanelDeviceIntent', 'power'],
  ['SetPanelBrightnessIntent', 'set'], ['RunPanelRoutineIntent', 'run'],
  ['StartPanelDeviceIntent', 'start'], ['LockPanelDeviceIntent', 'lock'],
  ['RaisePanelDeviceIntent', 'raise'], ['LowerPanelDeviceIntent', 'lower'],
  ['IncreasePanelDeviceIntent', 'increase'], ['DecreasePanelDeviceIntent', 'decrease'],
  ['DimPanelDeviceIntent', 'dim'], ['BrightenPanelDeviceIntent', 'brighten'],
  ['StopPanelDeviceIntent', 'stop'], ['PausePanelDeviceIntent', 'pause'],
  ['ResumePanelDeviceIntent', 'resume'], ['ActivatePanelDeviceIntent', 'activate'],
  ['DeactivatePanelDeviceIntent', 'turn off']
]);

function alexaSmartHomeRequest(intent) {
  const raw = intent.slots?.DeviceQuery?.value;
  if (typeof raw !== 'string' || raw.length > 160) return null;
  let query = raw.trim().replace(/^(?:please\s+)+|(?:\s+please)+$/gi, '').trim()
    .replace(/°\s*([cf])\b/gi, (_,unit)=>' degrees '+(unit.toLowerCase()==='c'?'celsius':'fahrenheit'))
    .replace(/°/g,' degrees').replace(/(\d+(?:\.\d+)?)\s*%/g,'$1 percent').replace(/\s+/g,' ');
  if (!query) return null;
  let verb = alexaSmartHomeActions.get(intent.name);
  if (intent.name === 'WantPanelActionIntent') {
    query = query.replace(/^to\s+/i,'');
    const desired = /^(.+?)\s+(?:(?:to be|to)\s+)?(turned on|turned off|switched on|switched off|open|closed|close|on|off|turn on|turn off|start|stop|pause|resume|locked|lock)$/i.exec(query);
    const aliases = {'turned on':'turn on','switched on':'turn on',on:'turn on',
      'turned off':'turn off','switched off':'turn off',off:'turn off',closed:'close',locked:'lock'};
    if (desired) return {verb:aliases[desired[2].toLowerCase()] || desired[2].toLowerCase(),target:desired[1].trim()};
    const leading = /^(turn on|turn off|switch on|switch off|open|close|start|stop|pause|resume|lock|set|raise|lower|dim|brighten|increase|decrease|activate|run)\s+(.+)$/i.exec(query);
    if (!leading) return null;
    return {verb:leading[1].toLowerCase().replace(/^switch /,'turn '),target:leading[2].trim()};
  }
  if (!verb) return null;
  // Phrase slots keep device names open-ended; Alexa resolves its own device catalogue.
  if (verb === 'turn' || verb === 'set' || verb === 'power') {
    const suffix = /^(.+?)\s+(on|off|up|down)$/i.exec(query);
    const prefix = /^(on|off|up|down)\s+(.+)$/i.exec(query);
    const direction = (suffix?.[2] || prefix?.[1] || '').toLowerCase();
    if (direction) return {verb:(verb === 'power' ? {on:'turn on',off:'turn off',up:'turn on',down:'turn off'} : {on:'turn on',off:'turn off',up:'increase',down:'decrease'})[direction],target:(suffix?.[1] || prefix?.[2]).trim()};
    if (verb === 'power') return null;
    if (verb === 'turn') {
      const setting = /^(.+?)\s+to\s+(.+)$/i.exec(query);
      if (!setting) return null;
      verb = 'set';
    }
  }
  if (verb === 'set') {
    // “Make the lamp red” and “set the lamp to red” share the native set command.
    const value = /^(.+?)\s+(red|green|blue|white|warm white|cool white|yellow|orange|purple|pink|cyan|magenta|daylight|(?:[0-9]+(?:\.[0-9]+)?|(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|point|minus)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|hundred|point|zero))*) (?:percent|per cent|degrees|celsius|fahrenheit))$/i.exec(query);
    if (value && !/\s+to\s+/i.test(query)) query = value[1] + ' to ' + value[2];
  }
  return {verb,target:query};
}

async function controlPanelDevice(intent, deviceQuery) {
  const action = panelDeviceActions.get(intent.name);
  const query = intent.slots?.DeviceQuery?.value;
  if (typeof query !== 'string' || query.length > 160 || !query.trim()) {
    return 'Tell me the dashboard device you want to control.';
  }
  let name = query.trim();
  let brightness;
  if (action === 'brightness') {
    const match = /^(.+?)\s+to\s+([a-z0-9 -]+?)(?:\s*(?:percent|per cent|%))?$/i.exec(name);
    brightness = match ? panelBrightness(match[2].trim().toLowerCase()) : NaN;
    if (!Number.isInteger(brightness) || brightness < 0 || brightness > 100) {
      return 'Say the light name and a brightness from zero to one hundred percent.';
    }
    name = match[1].replace(/^(?:the )?brightness of /i, '').replace(/ brightness$/i, '');
  }
  const target = panelDeviceName(name);
  const display = await ha('/api/display/lab' + deviceQuery);
  const controls = Array.isArray(display?.layout?.controls) ? display.layout.controls : [];
  const matches = new Set(controls.filter(slot =>
    typeof slot?.entity_id === 'string' && /^(light|switch)\.[a-z0-9_]+$/.test(slot.entity_id) &&
    target && [slot.label, slot.entity_id.split('.')[1]].some(
      label => typeof label === 'string' && target === panelDeviceName(label)
    )
  ).map(slot => slot.entity_id));
  if (matches.size !== 1) {
    return matches.size ? 'More than one dashboard device has that name.' :
      'I could not find that device on this dashboard. Try saying its dashboard label.';
  }
  const [entityId] = matches;
  const domain = entityId.split('.')[0];
  if (action === 'brightness' && domain !== 'light') return 'That dashboard device does not support brightness.';
  const serviceName = action === 'brightness' ? (brightness === 0 ? 'turn_off' : 'turn_on') : action;
  const data = { entity_id: entityId };
  if (action === 'brightness' && brightness > 0) data.brightness_pct = brightness;
  await service(domain, serviceName, data, deviceQuery);
  return display.voice_device_chime === false ? null : '';
}

// Direct HA commands retain the visual skill session; Alexa relays must close it.
function directSmartHomeReply(envelope, state, result) {
  const response = {};
  if (state && envelope.context?.System?.device?.supportedInterfaces?.['Alexa.Presentation.APL']) {
    response.directives = [{type:'Alexa.Presentation.APL.RenderDocument', token:'studio-panel-lab',
      document:view(state, false, envelope.context.Viewport), datasources:{}}];
  }
  if (result.error) response.outputSpeech = {type:'PlainText', text:result.error};
  else if (result.chime !== false) response.outputSpeech = {
    type:'SSML', ssml:'<speak><audio src="soundbank://soundlibrary/ui/gameshow/amzn_ui_sfx_gameshow_tally_positive_01"/></speak>'
  };
  return {version:'1.0', sessionAttributes:{...(envelope.session?.attributes || {}), ...(state ? {panel:state} : {})}, response};
}

exports.handler=async envelope=>{
  const request=envelope.request||{};
  if(request.type==='SessionEndedRequest')return {version:'1.0',response:{}};
  let intentName = request.type === 'IntentRequest' ? request.intent?.name : undefined;
  if(['AMAZON.CancelIntent','AMAZON.StopIntent'].includes(intentName)&&envelope.session?.attributes?.panel?.cameraPlay){request.intent={...request.intent,name:'OpenPanelDashboardIntent'};intentName='OpenPanelDashboardIntent';}
  if (intentName === 'AMAZON.CancelIntent') {
    if (envelope.context?.['Alexa.Presentation.APL']?.token !== 'studio-panel-lab') {
      return {version:'1.0', response:{shouldEndSession:true}};
    }
    return {version:'1.0',sessionAttributes:envelope.session?.attributes||{},response:{directives:[{
      type:'Alexa.Presentation.APL.ExecuteCommands',token:'studio-panel-lab',
      commands:[setValue('panel-status','display','none')]
    }]}};
  }
  if(!envelope.context?.System?.device?.supportedInterfaces?.['Alexa.Presentation.APL'])return speech('Open HA Dashboard on an Echo Show.');
  if(!['LaunchRequest','IntentRequest','Alexa.Presentation.APL.UserEvent'].includes(request.type))return {version:'1.0',response:{}};
  if (intentName === 'OpenYouTubeIntent') return openYouTube();
  await loadConnection();
  const user=envelope.context.System.user?.userId;
  const deviceId=envelope.context.System.device?.deviceId;
  const displayEndpoint='/api/display/lab'+(typeof deviceId==='string'&&deviceId
    ? '?device='+createHash('sha256').update(deviceId).digest('hex') : '');

  const fingerprint=typeof user==='string'&&user ? createHash('sha256').update(user).digest('hex') : '';
  const matchesOwner=Boolean(fingerprint && config.ownerFingerprint===fingerprint || user && config.owner===user);
  const demo=!(matchesOwner&&web(config.base)&&config.token);
  if(request.type==='LaunchRequest'&&fingerprint&&!config.bridge)
    console.info('HA Dashboard enrolment fingerprint:',fingerprint);
  const prior=envelope.session?.attributes?.panel;
  const state=prior?{...prior,message:''}:{startedAt:Date.now(),page:0,palette:null,paused:false,photo:0,levels:[34,52,21,65,0,0],roomOn:true,mode:false,locked:true,library:demo?demoMedia:[],query:'',playing:false,track:''};
  const args=request.arguments||[];
  const interfaces=envelope.context.System.device.supportedInterfaces;
  state.deviceQuery=displayEndpoint.includes('?')?displayEndpoint.slice(displayEndpoint.indexOf('?')):'';
  state.nativeVideo=Object.prototype.hasOwnProperty.call(interfaces,'VideoApp');
  // Loaded here because the IntentRequest branch below only runs for direct intents - a normal
  // launch skipped it entirely, so the sparkline never had data.
  if(!demo&&config.bridge&&state.layout&&!state.history)await loadHistory(state).catch(()=>false);
  // A direct page/camera intent can start a new session without a LaunchRequest.
  // Hydrate its controls before rendering, especially cover position capabilities.
  if(request.type==='IntentRequest' && !state.layout && !demo && config.bridge){
    const display=await ha(displayEndpoint,undefined,1300).catch(()=>null);
    if(display?.layout&&!state.history)await loadHistory(state).catch(()=>false);
    if(!display?.layout)return speech('I could not load this Echo’s saved controls. Please reopen HA Dashboard.');
    state.layout=display.layout;
    state.playbackTargets=display.playback_targets||null;
    state.layoutTicket=display.apply_layout||null;
    state.page=pageOrder(state)[0];
    await refreshLayoutControls(state);
  }
  // The broader "run" intent can also capture the more specific routine phrase.
  const routineQuery = intentName === 'RunPanelRoutineIntent'
    ? /^routine\s+(.+)$/i.exec(request.intent.slots?.DeviceQuery?.value?.trim() || '')?.[1]
    : undefined;
  const shortcut = studioRoutineShortcuts.get(intentName);
  if (intentName === 'RunStudioRoutineIntent' || routineQuery || shortcut) {
    const phrase = shortcut || routineQuery || request.intent.slots?.RoutinePhrase?.value?.trim();
    if (!phrase) return speech('Say run routine followed by its name.');
    if (demo || !config.bridge || !state.deviceQuery) {
      return speech('Register this Echo in HA Dashboard first.');
    }
    try {
      const result = await ha('/api/voice/routine' + state.deviceQuery, { phrase });
      await refreshLightMeters(state);
      return {
        version: '1.0',
        sessionAttributes: { panel: state },
        response: {
          directives: [{
            type: 'Alexa.Presentation.APL.RenderDocument',
            token: 'studio-panel-lab',
            document: view(state, demo, envelope.context.Viewport),
            datasources: {}
          }],
          ...(result?.chime !== false ? { outputSpeech: acknowledgementChime } : {})
        }
      };
    } catch (error) {
      return speech(error.status === 404 ? 'I could not find that HA Dashboard routine.'
        : 'I could not complete that HA Dashboard routine.');
    }
  }
  if (intentName === 'PanelVolumeUpIntent' || intentName === 'PanelVolumeDownIntent') {
    const direction = intentName === 'PanelVolumeUpIntent' ? 'up' : 'down';
    const target = request.intent.slots?.DeviceQuery?.value?.trim();
    try {
      if (target) {
        if (demo || !config.bridge || !state.deviceQuery) return speech('Register this Echo in HA Dashboard first.');
        const queued = await ha('/api/voice/smart_home' + state.deviceQuery, {verb: 'volume ' + direction + ' on', target});
        if (['home_assistant','studio_panel_lab'].includes(queued?.provider)) return directSmartHomeReply(envelope, state, queued);
        if (queued?.error) return speech(queued.error);
        const response = {shouldEndSession:true};
        if (queued?.chime !== false) {
          response.outputSpeech = {
            type:'SSML',
            ssml:'<speak><audio src="soundbank://soundlibrary/alarms/beeps_and_bloops/bell_02"/></speak>'
          };
        }
        return {version:'1.0',response};
      }
      const speaker = mediaTarget(state);
      if (!demo && !speaker) return speech('No volume speaker is configured.');
      if (!demo) {
        const media = await slotLookup(speaker, state);
        const current = media?.attributes?.volume_level;
        if (!Number.isFinite(current)) return speech('I could not read that speaker’s volume.');
        await change(state, ['volume', current * 100 + (direction === 'up' ? 10 : -10)], false);
      }
      return {version:'1.0',sessionAttributes:{panel:state},response:{shouldEndSession:true}};
    } catch (error) {
      return speech('I could not adjust that speaker’s volume.');
    }
  }
  if (alexaSmartHomeActions.has(intentName) || intentName === 'WantPanelActionIntent') {
    const command = alexaSmartHomeRequest(request.intent);
    if (!command) return speech('Tell me the smart-home device and what you want it to do.');
    if (!demo && config.bridge && state.deviceQuery) {
      try {
        const queued = await ha('/api/voice/smart_home' + state.deviceQuery, command);
        if (['home_assistant','studio_panel_lab'].includes(queued?.provider)) return directSmartHomeReply(envelope, state, queued);
        if (queued?.error) return speech(queued.error);
        return {
          version: '1.0',
          response: {
            shouldEndSession: true,
            ...(queued?.chime !== false ? { outputSpeech: acknowledgementChime } : {})
          }
        };
      } catch (error) {
        if (error.status !== 403 && error.status !== 404) {
          console.warn('HA Dashboard Alexa smart-home relay failed:', error.status || error.name);
          return speech('I could not send that smart-home request to Alexa.');
        }
      }
    }
    if (!panelDeviceActions.has(intentName)) return speech('Alexa smart-home relay is not enabled for this Echo.');
  }
  if (panelDeviceActions.has(intentName)) {
    let message = 'Register this Echo and select its dashboard devices in Home Assistant.';
    if (!demo && config.bridge && state.deviceQuery) {
      try {
        message = await controlPanelDevice(request.intent, state.deviceQuery);
      } catch (error) {
        console.warn('HA Dashboard device voice control failed:', error.status || error.name);
        message = 'Unable to change that dashboard device.';
      }
    }
    return {
      version: '1.0',
      sessionAttributes: { panel: state },
      response: {
        directives: [{
          type: 'Alexa.Presentation.APL.RenderDocument', token: 'studio-panel-lab',
          document: view(state, demo, envelope.context.Viewport), datasources: {}
        }],
        ...(message === '' ? { outputSpeech: acknowledgementChime } :
          message ? { outputSpeech: { type: 'PlainText', text: message } } : {})
      }
    };
  }
  const musicTransportActions = {
    NextPanelTrackIntent: 'next', PreviousPanelTrackIntent: 'previous',
    PausePanelMusicIntent: 'pause', ResumePanelMusicIntent: 'resume',
    StopPanelMusicIntent: 'stop', 'AMAZON.StopIntent': 'stop'
  };
  const musicTransport = musicTransportActions[intentName];
  if (musicTransport || ['PlayPanelMusicIntent', 'ShufflePanelMusicIntent', 'SetPanelTimerIntent'].includes(intentName)) {
    const panel = feedback => ({
      version: '1.0',
      sessionAttributes: { panel: state },
      response: {
        directives: [{
          type: 'Alexa.Presentation.APL.RenderDocument', token: 'studio-panel-lab',
          document: view(state, demo, envelope.context.Viewport), datasources: {}
        }],
        ...(feedback?.message ? { outputSpeech: { type: 'PlainText', text: feedback.message } } : {}),
        ...(feedback?.card ? { card: feedback.card } : {}),
        ...(feedback?.acknowledge ? { outputSpeech: acknowledgementChime } : {})
      }
    });
    if (intentName === 'SetPanelTimerIntent') return panel(await panelTimer(request, envelope.context.System));
    const exiting = intentName === 'AMAZON.StopIntent';
    const exit = { version: '1.0', response: { shouldEndSession: true } };
    if (demo || !config.bridge || !state.deviceQuery) {
      return exiting ? exit : panel({ message: 'Register this Echo in HA Dashboard to use voice playback.' });
    }
    try {
      const shuffle = intentName === 'ShufflePanelMusicIntent';
      if (intentName === 'PlayPanelMusicIntent' || shuffle) {
        const query = request.intent.slots?.MusicQuery?.value?.trim();
        if (!query) return panel({ message: 'Tell me what to ' + (shuffle ? 'shuffle.' : 'play.') });
        const queued = await ha('/api/voice/music' + state.deviceQuery, shuffle ? { query, action: 'shuffle' } : { query });
        if (queued?.chime !== false) exit.response.outputSpeech = acknowledgementChime;
        return exit;
      }
      if (musicTransport === 'resume' && config.spotify) {
        const display = await ha('/api/display/lab' + state.deviceQuery, undefined, 1300);
        const destination = display?.playback_targets?.spotify;
        if (!destination) return panel({message:'No Spotify speaker is configured for this display.'});
        await service('spotifyplus', 'player_transfer_playback', {
          entity_id:config.spotify, device_id:destination, play:true
        }, state.deviceQuery);
        return panel({acknowledge:display.voice_music_chime !== false});
      }
      const transportResult = await ha('/api/voice/music' + state.deviceQuery, { action: musicTransport }, 4200);
      if (transportResult?.handled) {
        if (musicTransport === 'pause') state.spotifyPlaying = false;
        return panel({ acknowledge: transportResult.chime !== false });
      }
      if (transportResult?.chime !== false) exit.response.outputSpeech = acknowledgementChime;
      return exit;
    } catch (error) {
      if (exiting) return exit;
      if (error.status === 403) return panel({ message: 'Enable voice playback in Home Assistant and register this Echo.' });
      if (error.status === 400) return panel({ message: 'Try asking for a single song, artist or genre.' });
      console.warn('HA Dashboard voice playback failed:', error.status || error.name);
      return panel({ message: 'HA Dashboard could not change playback on this Echo.' });
    }
  }
  if(request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'&&args[0]==='coverFailed'){
    let host='none';
    try{host=new URL(state.artwork).hostname;}catch{}
    console.warn('HA Dashboard Echo cover load failed',host);
    return {version:'1.0',sessionAttributes:{panel:state},response:{}};
  }
  const cameraIntent=request.type==='IntentRequest'&&request.intent?.name==='OpenPageIntent'
    &&pick(request.intent.slots?.page?.value)===4&&state.nativeVideo;
  const nativeCameraTap=request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'&&args[0]==='cameraNative';
  if(cameraIntent||nativeCameraTap){
    state.cameraPlay=false;state.page=4;
    if(!demo&&state.nativeVideo){
      const live=await getCamera(state).catch(()=>null);
      if(live?.video){
        console.info('HA Dashboard opening Alexa VideoApp for the camera');
        return {version:'1.0',response:{directives:[{
          type:'VideoApp.Launch',videoItem:{source:live.video,metadata:{title:'Live camera'}}
        }]}};
      }
    }
    state.cameraError='Alexa video player or camera stream unavailable';
    return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
      type:'Alexa.Presentation.APL.RenderDocument',token:'studio-panel-lab',document:view(state,demo,envelope.context.Viewport),datasources:{}
    }]}};
  }
  if(args[0]==='openSpotify' && request.type==='Alexa.Presentation.APL.UserEvent'
    && request.token==='studio-panel-lab' && !state.query){
    state.page=pageFromEvent(request,state);
    return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
      type:'Alexa.Presentation.APL.ExecuteCommands',token:request.token,
      commands:[setValue('spotifyOverlay','display','normal')]
    }]}};
  }
  const lightIndex=args[1];
  if(args[0]!=='slides')state.photoControls=false;
  if(args[0]==='cameraPreviewReturn'&&request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'&&!demo){
    if(state.layout&&state.page===4)return {version:'1.0',sessionAttributes:{panel:state},response:{}};
    const live=await getCamera(state).catch(()=>null);
    if(live?.video)state.cameraUrl=live.video;
    const commands=state.cameraUrl?[{type:'PlayMedia',componentId:'x16Preview',audioTrack:camMuted(state)?'none':'foreground',source:[{url:state.cameraUrl}]}]:[];
    return {version:'1.0',sessionAttributes:{panel:state},response:{directives:commands.length?[
      {type:'Alexa.Presentation.APL.ExecuteCommands',token:request.token,commands}]:[]}};
  }
  if(args[0]==='panelPresence'&&request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'&&!demo&&config.bridge){
    if(['foreground','background','hidden'].includes(args[1])){
      await ha(displayEndpoint,{visibility:args[1],page:pageFromEvent(request,state)},900).catch(()=>null);
    }
    return {version:'1.0',sessionAttributes:{panel:state},response:{}};
  }
  if(args[0]==='nextPhotoBatch'&&request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'&&!demo&&config.bridge){
    const updated=await loadPhotos(state).then(()=>true).catch(()=>false);
    const commands=updated?state.photoSources.map((url,index)=>setValue('studioPhoto-'+index,'source',url)):[];
    commands.push(setPage(0,'studioPhotos'));
    return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{type:'Alexa.Presentation.APL.ExecuteCommands',token:request.token,commands}]}};
  }
  if(args[0]==='cameraSelect'&&request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'){
    const list=(state.layout?.cameras||[]).filter(item=>item?.entity_id);
    const index=args[1];
    if(Number.isInteger(index)&&index>=0&&index<list.length){
      state.cameraIndex=index;
      state.cameraUrl='';state.cameraPoster='';state.cameraError='';state.cameraPlay=false;
      if(!demo&&config.bridge){
        const live=await getCamera(state).catch(()=>null);
        if(live?.video){state.cameraUrl=live.video;state.cameraPoster=live.poster||'';}
      }
    }
    return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
      type:'Alexa.Presentation.APL.RenderDocument',token:request.token,
      document:view(state,false,envelope.context.Viewport),datasources:{}
    }]}};
  }
  if((args[0]==='climateStep'||args[0]==='climateMode')&&request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'){
    const index=args[1], slot=roomSlots(state)[index], info=(state.climate||[])[index]||{};
    if(slot?.entity_id?.startsWith('climate.')&&!demo&&config.bridge){
      try{
        if(args[0]==='climateStep'){
          const base=Number(info.target)||20;
          const next=Math.max(Number(info.min)||5,Math.min(Number(info.max)||35,base+(args[2]<0?-0.5:0.5)));
          await service('climate','set_temperature',{entity_id:slot.entity_id,temperature:next},state.deviceQuery);
          info.target=next;
        }else{
          await service('climate','set_hvac_mode',{entity_id:slot.entity_id,hvac_mode:args[2]},state.deviceQuery);
        }
      }catch(error){console.warn('HA Dashboard climate action failed',error.status||error.name);}
      (state.climate??=[])[index]=info;
    }
    return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{type:'Alexa.Presentation.APL.ExecuteCommands',token:request.token,commands:[
      setValue('climateTarget-'+index,'text',fmtTemp(info.target))]}]}};
  }
  if(args[0]==='cameraAudio'&&request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'){
    state.cameraAudioMuted=!camMuted(state);
    const track=state.cameraAudioMuted?'none':'foreground';
    return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{type:'Alexa.Presentation.APL.ExecuteCommands',token:request.token,commands:[
      setValue('studioCamera','audioTrack',track),
      setValue('x16Preview','audioTrack',track),
      setValue('cameraAudio-label','text',state.cameraAudioMuted?'Unmute':'Mute')]}]}};
  }
  if((args[0]==='wallpaperLoad'||args[0]==='wallpaperFail')&&request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'){
    console.info('wallpaper',args[0]);
    return {version:'1.0',sessionAttributes:{panel:state},response:{}};
  }
  if(args[0]==='artworkTick'&&request.type==='Alexa.Presentation.APL.UserEvent'&&request.token==='studio-panel-lab'){
    if(!demo&&config.bridge){
      // Before any early return below, otherwise a tick that applies a layout never reaches it.
      if(!state.history)await loadHistory(state).catch(()=>false);
      const visibility=['foreground','background','hidden'].includes(args[1])?args[1]:'foreground';
      const page=pageFromEvent(request,state);
      const hadPhotoSources=Boolean(state.photoSources?.length);
      const renewPhotos=page===2 && Date.now()-(state.photoLinksLoadedAt||0)>=720000
        && Date.now()-(state.photoRenewAttemptAt||0)>=30000;
      if(renewPhotos)state.photoRenewAttemptAt=Date.now();
      const [,lock,display,photoLinksRenewed]=await Promise.all([syncSpeaker(state,page===0&&visibility==='foreground'),lookup(config.lock),
        ha(displayEndpoint,{visibility,page,layout_ticket:state.layoutTicket},900).catch(()=>null),
        renewPhotos?loadPhotos(state).then(()=>true).catch(()=>false):false]);
      if(visibility==='foreground' && display?.apply_layout && display.apply_layout!==state.layoutTicket){
        const next=await ha(displayEndpoint,undefined,1300).catch(()=>null);
        if(next && next.apply_layout===display.apply_layout){
          state.layout=next.layout||null;
          state.playbackTargets=next.playback_targets||null;
          const requested=next.page;
          state.page=requested===4?4:pageOrder(state).includes(requested)?requested:pageOrder(state).includes(page)?page:pageOrder(state)[0];
          state.palette=null;
          state.cameraPlay=false;
          state.cameraError='';
          await refreshLayoutControls(state);
          state.cameraPlay=state.page===4&&Boolean(state.cameraUrl);
          const doc=view(state,false,envelope.context.Viewport);
          state.layoutTicket=next.apply_layout;
          return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
            type:'Alexa.Presentation.APL.RenderDocument',token:request.token,document:doc,datasources:{}
          }]}};
        }
      }
      if (visibility === 'foreground' && page === 0 && state.coverCapabilities?.some(cover => cover.pending)) {
        const slots = roomSlots(state);
        let restoredSlider = false;
        await Promise.all(state.coverCapabilities.map(async (cover, index) => {
          if (!cover.pending) return;
          const entity = await slotLookup(slots[index]?.entity_id, state);
          if (!entity || ['unavailable','unknown'].includes(entity.state)) return;
          const flags = entity.attributes?.supported_features || 0;
          state.coverCapabilities[index] = {open:Boolean(flags&1),close:Boolean(flags&2),position:Boolean(flags&4),stop:Boolean(flags&8)};
          state.levels[index] = bounded(entity.attributes?.current_position ?? (entity.state === 'open' ? 100 : 0));
          if (flags & 4) restoredSlider = true;
        }));
        if (restoredSlider) return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
          type:'Alexa.Presentation.APL.RenderDocument',token:request.token,
          document:view(state,false,envelope.context.Viewport),datasources:{}
        }]}};
      }
      if(visibility==='foreground'&&page===0)await refreshQuick(state);
      if (visibility === 'foreground' && page === 0 && !state.cameraUrl && state.layout?.camera) {
        const live = await getCamera(state).catch(() => null);
        if (live?.video) {
          state.cameraUrl = live.video;
          state.cameraPoster = live.poster;
          return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
            type:'Alexa.Presentation.APL.RenderDocument',token:request.token,
            document:view(state,false,envelope.context.Viewport),datasources:{}
          }]}};
        }
      }
      const commands=[setValue('lab-clock','text',clockText())];
      commands.push(...await refreshStats(state));
      if(pageOrder(state).includes(0))commands.push(...speakerCommands(state),...quickCommands(state));
      // A Show whose screen goes to ambient/off pauses its video player; after 35s with no
      // requests the encoder expires and stops. On waking, the player resumes polling the
      // playlist against a RESTARTED stream whose sequence has jumped - it then stalls, polling
      // the playlist forever without fetching a single segment (the frozen-camera symptom). So
      // when we come back to the foreground, force a fresh source rather than waiting for the
      // signed URL to near expiry, which can be ~13 minutes away.
      const wokeFromBackground=visibility==='foreground'&&state.cameraVisibility==='background';
      state.cameraVisibility=visibility;
      if(wokeFromBackground&&!demo&&state.cameraUrl){
        const woke=await getCamera(state).catch(()=>null);
        if(woke?.video){
          state.cameraUrl=woke.video;
          state.cameraPoster=woke.poster||state.cameraPoster;
          commands.push(setValue('x16PreviewPoster','display','none'),
            {type:'PlayMedia',componentId:'x16Preview',audioTrack:camMuted(state)?'none':'foreground',
             source:[{url:woke.video}]});
        }
      }
      // A wedged HLS player (polling the playlist, fetching no segments) never recovers on its
      // own and the panel cannot see the device's player state - but the integration serves both,
      // so it reports 'stalled' and we restart playback here. Checked on a timer to keep the tick
      // cheap.
      // There are two video elements: x16Preview on the Room page and studioCamera on the
      // fullscreen camera page (which the onTrackFail fallback switches to), so target whichever
      // is actually on screen.
      const previewTarget=state.page===4?'studioCamera':(page===0?'x16Preview':null);
      if(visibility==='foreground'&&previewTarget&&state.cameraUrl&&!demo
         && Date.now()-(state.cameraStallCheckAt||0)>=10000){
        state.cameraStallCheckAt=Date.now();
        // ha() rewrites a leading /api/ to /api/studio_panel_lab/, so pass the short path.
        // The integration decides - conservatively - whether the player has genuinely stopped.
        // Do NOT second-guess it here with short windows: an Echo player is intermittent, and
        // restarting a healthy stream resets it so the picture never advances.
        const health=await ha('/api/camera/status'+(state.deviceQuery||'')).catch(()=>null);
        const broken=Boolean(health?.needs_restart);
        if(!broken){
          state.cameraStallFixes=0;
        }else if(Date.now()-(state.cameraStallFixAt||0)>=60000){
          state.cameraStallFixAt=Date.now();
          const recovered=await getCamera(state).catch(()=>null);
          if(recovered?.video){
            state.cameraUrl=recovered.video;
            state.cameraPoster=recovered.poster||state.cameraPoster;
            state.cameraStallFixes=(state.cameraStallFixes||0)+1;
            // If restarting playback repeatedly doesn't clear it, the element itself is wedged -
            // rebuild the whole document so the player is recreated from scratch.
            if(state.cameraStallFixes>=3){
              state.cameraStallFixes=0;
              console.info('HA Dashboard camera stall persisted - rebuilding the document');
              return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
                type:'Alexa.Presentation.APL.RenderDocument',token:request.token,
                document:view(state,false,envelope.context.Viewport),datasources:{}
              }]}};
            }
            console.info('HA Dashboard restarting camera playback on '+previewTarget
              +' (player silent for a sustained period)');
            commands.push(setValue('x16PreviewPoster','display','none'),
              {type:'PlayMedia',componentId:previewTarget,audioTrack:camMuted(state)?'none':'foreground',
               source:[{url:recovered.video}]});
          }
        }
      }
      commands.push(...await renewCameraPreview(state,visibility,page));
      if (visibility === 'foreground' && page === 0 && Array.isArray(state.levels)) {
        commands.push(...await refreshLightMeters(state));
      }
      if(visibility==='foreground' && [0,1,2].includes(display?.requested_page) && pageOrder(state).includes(display.requested_page) && (display.requested_page!==page || state.page===4)){
        const leavingCameraOverlay=state.layout&&state.page===4;
        state.cameraPlay=false;
        state.page=display.requested_page;
        if(leavingCameraOverlay)return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
          type:'Alexa.Presentation.APL.RenderDocument',token:request.token,
          document:view(state,false,envelope.context.Viewport),datasources:{}
        }]}};
        commands.push(...closeSpotify(),setPage(pageOrder(state).indexOf(state.page),'studioPages','absolute'));
      }
      if(photoLinksRenewed && !hadPhotoSources && state.photoSources?.length){
        return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
          type:'Alexa.Presentation.APL.RenderDocument',token:request.token,
          document:view(state,false,envelope.context.Viewport),datasources:{}
        }]}};
      }
      if(photoLinksRenewed){
        state.photoSources.forEach((url,index)=>commands.push(setValue('studioPhoto-'+index,'source',url)));
      }
      if(!state.layout&&(lock?.state==='locked'||lock?.state==='unlocked')){
        state.locked=lock.state==='locked';
        commands.push(...lockCommands(state));
      }
      return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{type:'Alexa.Presentation.APL.ExecuteCommands',token:request.token,commands}]}};
    }
    return {version:'1.0',sessionAttributes:{panel:state},response:{}};
  }
  if(request.type==='Alexa.Presentation.APL.UserEvent' && request.token==='studio-panel-lab' &&
    (['volume','temperature','transport','lock','room','mode','mac','playItem','quick'].includes(args[0]) || (['light','power','colour','coverPosition','coverAction','climateTarget'].includes(args[0]) && Number.isInteger(lightIndex) && lightIndex>=0 && lightIndex<roomSlots(state).length))){
    const commands=[];
    try{
      const extraCommands=await change(state,args,demo);
      if(Array.isArray(extraCommands))commands.push(...extraCommands);
      if(['power','light'].includes(args[0])&&(!state.layout||roomSlots(state)[lightIndex]?.entity_id?.startsWith('light.')))commands.push(
        setValue('brightness-'+lightIndex,'brightness',state.levels[lightIndex]),
        setValue('paletteBrightness-'+lightIndex,'brightness',state.levels[lightIndex])
      );
      if(roomSlots(state)[lightIndex]?.entity_id?.startsWith('climate.')&&args[0]==='climateTarget')commands.push(
        setValue('climateTarget-'+lightIndex,'brightness',state.levels[lightIndex]));
      if(roomSlots(state)[lightIndex]?.entity_id?.startsWith('cover.')&&['power','coverPosition','coverAction'].includes(args[0])){
        for(const kind of ['coverPosition','coverDetail'])commands.push(setValue(kind+'-'+lightIndex,'brightness',state.levels[lightIndex]));
      }
      if(args[0]==='transport')commands.push(...speakerCommands(state));
      if(args[0]==='quick')commands.push(...quickCommands(state));
      if(args[0]==='room')commands.push(setValue('roomPower-label','text',state.roomOn?'Room off':'Room on'));
      if(args[0]==='mode')commands.push(setValue('roomMode-label','text',state.mode?'Chill out':'Studio'));
      if(args[0]==='lock')commands.push(...lockCommands(state));
      if(args[0]==='playItem')commands.push(...speakerCommands(state),setValue('spotifyFeedback','text',''),setValue('spotifyFeedback','display','none'));
      if(demo)state.message='Demo mode';
    }catch(error){
      console.warn('HA Dashboard control failed',args[0],error.status||error.name);
      const failure={volume:'Could not update speaker volume',transport:'Spotify playback request failed'+(error.status?' (HTTP '+error.status+')':''),lock:'Door lock unavailable',room:'Could not change room mode',mode:'Could not change studio mode',mac:'Mac action unavailable',playItem:'Spotify could not start playback'};
      state.message=failure[args[0]]||'Could not update '+lightNames[lightIndex];
      if(args[0]==='playItem')commands.push(setValue('spotifyFeedback','text',state.message),setValue('spotifyFeedback','display','normal'));
      if(args[0]==='light')commands.push(setValue('brightness-'+lightIndex,'brightness',state.levels[lightIndex]));
      if(args[0]==='coverPosition')for(const kind of ['coverPosition','coverDetail'])
        commands.push(setValue(kind+'-'+lightIndex,'brightness',state.levels[lightIndex]));
    }
    if(args[0]==='playItem')commands.push(setValue('spotifyPanel','spotifyBusy',false));
    if(state.message&&(!['mac','lock'].includes(args[0])||state.message.includes('unavailable'))){
      commands.push({type:'Sequential',sequencer:'panelToast',commands:[
        setValue('panel-status','text',safe(state.message)),
        setValue('panel-status','display','normal'),
        {...setValue('panel-status','display','none'),delay:3000}
      ]});
    }
    return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{
      type:'Alexa.Presentation.APL.ExecuteCommands',token:request.token,commands
    }]}};
  }
  try{
    if(request.type==='LaunchRequest'&&!demo){
      if(config.bridge){
        const display = await ha(displayEndpoint, undefined, 850).catch(() =>
          ha(displayEndpoint, undefined, 1400).catch(() => null));
        if (!display) return {version:'1.0', response:{shouldEndSession:true}};
        state.layout=display?.layout||null;
        state.playbackTargets=display?.playback_targets||null;
        if(display?.apply_layout)state.layoutTicket=display.apply_layout;
        if(display?.page===4||pageOrder(state).includes(display?.page))state.page=display.page;
        else if(state.layout)state.page=pageOrder(state)[0];
      }
      const [lights,lock,room,media,library,cameraInfo,,spotify,lockCapabilities,historyLoaded]=await Promise.all([
        Promise.all(roomSlots(state).map(slot=>slotLookup(slot.entity_id,state))),lookup(config.lock),lookup(config.room),slotLookup(mediaTarget(state),state),loadLibrary('').then(async saved=>{const upstream=await recentlyPlayed(saved).catch(()=>[]);const existing=state.recent||[];state.recent=[...existing,...upstream.filter(item=>!existing.some(entry=>entry.uri===item.uri))].slice(0,8);return saved;}).catch(()=>[]),config.bridge?getCamera(state).catch(()=>null):null,config.bridge?loadPhotos(state).catch(()=>null):null,config.bridge?lookup(config.spotify).then(async result=>{const found=setSpotifyState(state,result)||await refreshArtwork(state).catch(()=>false);if(found)await ensureTrackArtwork(state);return found;}):null,config.bridge?ha('/api/capabilities/lock').catch(()=>null):null,
        // The layout is only fetched just above, so loadHistory must run here rather than earlier in
        // the handler: on a cold launch state.layout does not exist yet, and without this the first
        // stat's sparkline has no data until the NEXT launch carries the layout in session state.
        config.bridge?loadHistory(state).catch(()=>false):false
      ]);
      state.connected=Boolean(room);
      console.info('HA Dashboard bridge check',JSON.stringify({
        room:state.connected,lights:lights.filter(Boolean).length,media:Boolean(media),camera:Boolean(cameraInfo?.video),playlists:library.length
      }));
      state.cameraUrl=cameraInfo?.video;state.cameraPoster=cameraInfo?.poster;
      if(state.page===4)state.cameraPlay=Boolean(state.cameraUrl);
      setLayoutControlState(state,lights);
      await refreshStats(state);
      await refreshQuick(state);
      state.locked=lock?.state==='locked'?true:lock?.state==='unlocked'?false:null;
      state.allowUnlock=lockCapabilities?.unlock===true;
      state.roomOn=room?.state==='on';state.track=state.track||media?.attributes?.media_title||'';
      if(!state.artist)state.artist=media?.attributes?.media_artist||'';
      if(!spotify)state.playing=media?['playing','buffering'].includes(media.state):null;
      if(Number.isFinite(media?.attributes?.volume_level))state.volume=bounded(media.attributes.volume_level*100);
      state.library=library;
    }
    if(request.type==='IntentRequest'){
      const intent=request.intent?.name;
      if(intent==='OpenPageIntent'||intent==='OpenPanelCameraIntent'){state.palette=null;const requested=intent==='OpenPanelCameraIntent'?4:pick(request.intent.slots?.page?.value);if(pageOrder(state).includes(requested)||requested===3||requested===4){state.page=requested;if(requested!==4&&state.cameraPlay)state.cameraPlay=false;}if(state.page===4)await change(state,['cameraPlay'],demo);}
      if(intent==='AMAZON.NavigateHomeIntent'||intent==='OpenPanelDashboardIntent'){state.palette=null;state.cameraPlay=false;state.page=0;}
      if(intent==='AMAZON.HelpIntent')state.message='Swipe left or right, or say show room, mac, photos, spotify or camera.';
    }
    if(request.type==='Alexa.Presentation.APL.UserEvent'){
      state.page=pageFromEvent(request,state);
      if(args[0]==='slides'){const index=request.components?.studioPhotos?.value??request.components?.studioPhotos;if(Number.isInteger(index))state.photo=index;}
      if(args[0]==='search'){
        const value=request.components?.studioSearch?.value??request.components?.studioSearch;
        state.query=String(value||'').trim().slice(0,80);
        state.results=state.query?(demo?demoMedia.filter(item=>item.name.toLowerCase().includes(state.query.toLowerCase())):await loadLibrary(state.query)):[];
        state.page=3;
      }else await change(state,args,demo);
    }
  }catch(error){
    const action=String(args[0]||request.type).replace(/[^A-Za-z]/g,'').slice(0,32);
    console.warn('HA Dashboard action failed',action,error.status||error.name);
    if(action==='cameraPlay')state.cameraError='Home Assistant request failed'+(error.status?' (HTTP '+error.status+')':' before a stream was returned');
    state.message={playItem:'Spotify could not start on the configured speaker',lock:'The door lock did not accept the command',cameraPlay:'The live camera is unavailable',reloadPhotos:'Could not load the NAS slideshow'}[action]||'This action could not be completed';
  }
  return {version:'1.0',sessionAttributes:{panel:state},response:{directives:[{type:'Alexa.Presentation.APL.RenderDocument',token:'studio-panel-lab',document:view(state,demo,envelope.context.Viewport),datasources:{}}]}};
};

// Swap the skill's acknowledgement clips without changing when it plays them.
const handleBeforeCustomAcknowledgements = exports.handler;
let acknowledgementStorage;
function acknowledgementFile(intent) {
  const name = intent?.name || '';
  if (/Music|Track|Volume|^AMAZON.StopIntent$/.test(name)) return 'padd_3.mp3';
  if (/Routine|Mode|RedAlert/.test(name)) return 'processing3.mp3';
  const query = intent?.slots?.DeviceQuery?.value || '';
  if (/\b(?:blind|blinds|curtain|curtains|shade|shades|cover|covers|shutter|shutters)\b/i.test(query)
      || /^(Open|Close)PanelDeviceIntent$/.test(name)) return 'input_ok_4.mp3';
  if (/Brightness|Colour|Color|TurnPanelDevice(On|Off)|Light/.test(name) || /\blights?\b/i.test(query)) return 'scrshow.mp3';
  return 'processing3.mp3';
}
exports.handler = async envelope => {
  const reply = await handleBeforeCustomAcknowledgements(envelope);
  const speech = reply?.response?.outputSpeech;
  const sound = /<audio\s+src="soundbank:\/\/[^"<>]+"\s*\/>/;
  if (!config.customAcknowledgements || speech?.type !== 'SSML' || !sound.test(speech.ssml || '') || (!process.env.S3_PERSISTENCE_BUCKET && !env.PANEL_MEDIA_BASE)) return reply;
  try {
    if (env.PANEL_MEDIA_BASE) {
      const url = web(env.PANEL_MEDIA_BASE + acknowledgementFile(envelope.request?.intent));
      if (!url) throw Error('Invalid local audio URL');
      reply.response.outputSpeech = {...speech,ssml:speech.ssml.replace(sound,'<audio src="'+url.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'"/>')};
      return reply;
    }
    if (!acknowledgementStorage) {
      const AWS = require('aws-sdk');
      acknowledgementStorage = new AWS.S3({signatureVersion:'v4', region:process.env.S3_PERSISTENCE_REGION});
    }
    const url = await acknowledgementStorage.getSignedUrlPromise('getObject', {
      Bucket:process.env.S3_PERSISTENCE_BUCKET,
      Key:'Media/' + acknowledgementFile(envelope.request?.intent),
      Expires:60,
    });
    const escaped = url.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    reply.response.outputSpeech = {...speech, ssml:speech.ssml.replace(sound, '<audio src="' + escaped + '"/>')};
  } catch (error) {
    console.warn('HA Dashboard could not sign acknowledgement audio', error.code || error.name);
  }
  return reply;
};

function youtubeRequest(intent) {
  const name=intent?.name;
  if(name==='OpenYouTubeIntent')return {query:''};
  if(name==='PlayYouTubeIntent'){
    const query=String(intent.slots?.VideoQuery?.value||'').trim().replace(/\s+on\s+youtube\s*$/i,'');
    return query && query.length<=100 ? {query}:null;
  }
  if(name==='PlayPanelMusicIntent' || name==='MusicRelayTestIntent'){
    const raw=String(intent.slots?.MusicQuery?.value||'').trim();
    const match=/^(.+?)\s+on\s+youtube\s*$/i.exec(raw);
    return match && match[1].length<=100 ? {query:match[1]}:null;
  }
  return null;
}
const handleBeforeExternalYouTube = exports.handler;
exports.handler = async envelope => {
  const request=envelope.request;
  if(request?.type==='LaunchRequest'){
    try{
      await loadConnection();
      const system=envelope.context?.System;
      const user=system?.user?.userId,device=system?.device?.deviceId;
      const owner=typeof user==='string' && user && (config.owner===user || config.ownerFingerprint===createHash('sha256').update(user).digest('hex'));
      if(owner && config.bridge && device){
        await ha('/api/voice/youtube?device='+createHash('sha256').update(device).digest('hex'),{action:'return'});
      }
    }catch(error){console.warn('YouTube explicit dashboard return could not be confirmed',error.status||error.name);}
    return handleBeforeExternalYouTube(envelope);
  }
  const youtube=request?.type==='IntentRequest' ? youtubeRequest(request.intent):null;
  if(!youtube)return handleBeforeExternalYouTube(envelope);
  if(!envelope.context?.System?.device?.supportedInterfaces?.['Alexa.Presentation.APL'])return speech('Open HA Dashboard on an Echo Show.');
  await loadConnection();
  const system=envelope.context?.System;
  const user=system?.user?.userId;
  const device=system?.device?.deviceId;
  const owner=typeof user==='string' && user && (config.owner===user || config.ownerFingerprint===createHash('sha256').update(user).digest('hex'));
  if(!owner || !config.bridge || !device){
    if(!youtube.query && !config.bridge)return openYouTube();
    return speech('Register this Echo in HA Dashboard first.');
  }
  try{
    const fingerprint=createHash('sha256').update(device).digest('hex');
    const launched=await ha('/api/voice/youtube?device='+fingerprint,{query:youtube.query},6500);
    const url=new URL(launched.url);
    if(url.protocol!=='https:' || url.hostname!=='www.youtube.com' || !['/','/watch'].includes(url.pathname))throw Error('Invalid YouTube destination');
    const open={type:'OpenURL',source:url.href,onFail:[setValue('youtubeLaunchStatus','text','Could not open YouTube. Tap Open YouTube to retry.')]};
    return {version:'1.0',response:{shouldEndSession:true,directives:[{
      type:'Alexa.Presentation.APL.RenderDocument',token:'studio-panel-youtube',
      document:{type:'APL',version:'1.8',theme:'dark',onMount:[open],mainTemplate:{items:[
        container([t('Opening YouTube…',28,{id:'youtubeLaunchStatus'}),button('Open YouTube',open,c.purple,{width:180,height:48})],{width:'100%',height:'100%',alignItems:'center',justifyContent:'center'})
      ]}},datasources:{}
    }]}};
  }catch(error){console.warn('External YouTube launch failed',error.status||error.name);return speech('I could not open YouTube. Please try again.');}
};

// External video launch must not replay when Alexa remounts its saved screen.
function oneShotYouTubeLaunch(reply){
 const directives=reply?.response?.directives;
 if(!Array.isArray(directives))return reply;
 for(let i=0;i<directives.length;i++){
  const render=directives[i];
  if(render.type!=='Alexa.Presentation.APL.RenderDocument'||render.token!=='studio-panel-youtube'||!Array.isArray(render.document?.onMount))continue;
  const commands=render.document.onMount.filter(command=>command.type==='OpenURL');
  if(!commands.length)continue;
  render.document.onMount=render.document.onMount.filter(command=>command.type!=='OpenURL');
  directives.splice(++i,0,{type:'Alexa.Presentation.APL.ExecuteCommands',token:render.token,commands});
 }
 return reply;
}
const handleBeforeOneShotYouTube=exports.handler;
exports.handler=async envelope=>oneShotYouTubeLaunch(await handleBeforeOneShotYouTube(envelope));
