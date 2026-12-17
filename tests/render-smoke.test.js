'use strict';
// Smoke test: build a document for a FULL layout (lights + climate + stats + camera switcher) and
// drive every interactive event through the handler. This exists because a temporal-dead-zone
// ReferenceError in lightRow's climate branch (singlePage used before its declaration) crashed the
// whole skill response - "There was a problem with the requested skill's response" - and none of the
// other suites render a layout with climate, stats and cameras in it.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
class FixtureDate extends Date { constructor(...a){super(...(a.length?a:[1700000000000]));} static now(){return 1700000000000;} }

function load(source){
 const ctx={require,process:{env:{}},exports:{},console,URL,Buffer,setTimeout,clearTimeout,Date:FixtureDate};
 vm.createContext(ctx);vm.runInContext(source+'\nexports.testing={loadConnection,config};',ctx);return ctx;
}

const LAYOUT={
 pages:[1],
 controls:[{entity_id:'light.office',label:'Office'},
           {entity_id:'light.desk',label:'Desk'},
           {entity_id:'climate.heater',label:'Heater'}],
 scripts:[],quick_actions:[],camera:'camera.one',camera_rotation:'auto',camera_dewarp:false,
 camera_fill_preview:false,camera_muted:true,
 cameras:[{entity_id:'camera.one',label:'Charlie'},{entity_id:'camera.two',label:'Driveway'}],
 stats:[{entity_id:'sensor.cpu',label:'CPU'},{entity_id:'sensor.ram',label:'RAM'}],
 spotify_player:null,spotify_connect_name:'',volume_player:null,
};

function wire(ctx){
 vm.runInContext(`
  Object.assign(config,{owner:'test-user',base:'https://example.org',token:'test-key',bridge:true});
  callLog=[];
  ha=async(path,data)=>{
    callLog.push({path,data});
    if(path.startsWith('/api/display/lab'))return {page:0,layout:${JSON.stringify(LAYOUT)},playback_targets:{media:'media_player.test'}};
    if(path.startsWith('/api/states/sensor.'))return {state:'42',attributes:{unit_of_measurement:'%'}};
    if(path.startsWith('/api/states/climate.'))return {state:'heat',attributes:{current_temperature:19,temperature:25,hvac_modes:['heat','off'],min_temp:5,max_temp:35}};
    if(path.startsWith('/api/states/light.'))return {state:'on',attributes:{brightness:128,rgb_color:[255,120,0],supported_color_modes:['rgb','color_temp'],color_temp_kelvin:3000}};
    if(path.startsWith('/api/camera/'))return {path:'/api/studio_panel_lab/media/cam-one~auto~x16-live.m3u8',poster:'/api/studio_panel_lab/media/cam-one~auto~x16'};
    return {state:'on',attributes:{}};
  };
 `,ctx);
}

const source=fs.readFileSync(path.join(root,'lambda/index.js'),'utf8');
const ctx=load(source); wire(ctx);

function envelope(request,panel){
 return {request,context:{System:{user:{userId:'test-user'},device:{deviceId:'dev',supportedInterfaces:{'Alexa.Presentation.APL':{}}}},Viewport:{currentPixelWidth:960,currentPixelHeight:480,dpi:160}},
  session:{attributes:panel?{panel}:{}}};
}

(async()=>{
 // 1. a full launch must render without throwing
 const launch=await ctx.exports.handler(envelope({type:'LaunchRequest'}));
 const doc=launch.response.directives[0].document;
 const s=JSON.stringify(doc);
 assert.equal(doc.type,'APL');
 for(const id of ['lightPower-0','lightPower-1','lightPower-2','climateTarget-2','statValue-0','camSel-0','camSel-1'])
   assert.ok(s.includes(id),'document should contain '+id);
 console.log('  launch renders full layout (lights + heater + stats + camera switcher)');

 // 2. every interactive event must produce a response rather than throwing
 const panel=JSON.parse(JSON.stringify(launch.sessionAttributes.panel));
 const events=[
  ['power',0],['light',0,50],['colour',0,12],['climateTarget',2,60],['climateStep',2,1],
  ['climateMode',2,'heat'],['cameraSelect',1],['cameraAudio'],['cameraPlay'],['cameraClose'],
  ['quick',0,'turn_on'],['navigate',1],['volume',40],['artworkTick','foreground'],
 ];
 for(const args of events){
  const reply=await ctx.exports.handler(envelope({type:'Alexa.Presentation.APL.UserEvent',token:'studio-panel-lab',arguments:args},
    JSON.parse(JSON.stringify(panel))));
  assert.ok(reply&&reply.response,'event '+args[0]+' should return a response');
 }
 console.log('  all',events.length,'user events answered without error');

 // 3. switching camera must re-point the stream at the other camera
 ctx.callLog=[];
 await ctx.exports.handler(envelope({type:'Alexa.Presentation.APL.UserEvent',token:'studio-panel-lab',arguments:['cameraSelect',1]},
   JSON.parse(JSON.stringify(panel))));
 const camCall=ctx.callLog.find(c=>String(c.path).startsWith('/api/camera/'));
 assert.ok(camCall,'cameraSelect should request a camera');
 assert.ok(String(camCall.path).includes('cam=1'),'camera request should carry the selected index, got '+camCall.path);
 console.log('  camera switch requests the selected index:', camCall.path);

 console.log('Passed full-layout render and interaction smoke checks.');
})().catch(e=>{console.error(e);process.exitCode=1;});
