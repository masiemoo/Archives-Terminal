// Parse only completed blocks in the message being displayed.
function clean(s=''){
 const v=s.trim().replace(/^\*+|\*+$/g,'').trim();
 return /^(?:n\/a|none|unknown|—|-)$/i.test(v)?'':v;
}
function phaseOf(s){
 const token=s.match(/\b(Midnight|Morning|Afternoon|Dawn|Dusk|Night|Day|Sunset|Sunrise)\b/i)?.[0]?.toLowerCase();
 if(token)return ({day:'Afternoon',sunset:'Dusk',sunrise:'Dawn'})[token]||token[0].toUpperCase()+token.slice(1);
 const m=s.match(/\b(\d{1,2}):[0-5]\d\s*(am|pm)?/i);
 if(!m||+m[1]>23)return '';
 const h=m[2]?+m[1]%12+(/^pm$/i.test(m[2])?12:0):+m[1];
 return h===0?'Midnight':h<5?'Night':h<7?'Dawn':h<12?'Morning':h<18?'Afternoon':h<20?'Dusk':'Night';
}
export function readCards(raw,kind){
 const result=[];
 if(kind==='scene'){
  for(const match of raw.matchAll(/<scene_header\b([^<>]{1,2500})>/gi)){
   const attrs=Object.create(null);
   for(const a of match[1].matchAll(/([\w-]+)\s*=\s*(["'])(.*?)\2/g))attrs[a[1].toLowerCase()]=clean(a[3]);
   if(!attrs.location||!attrs.time)continue;
   result.push({location:attrs.location,atmosphere:attrs.atmosphere||'',
    phase:phaseOf(attrs.sky||'')||phaseOf(attrs.time),
    road:/\b(car|road|highway|motorway|drive|lake(?:shore)?|freeway|route|taxi|avenue|boulevard)\b/i.test(attrs.location),
    rain:attrs.sky==='noir'||/\b(rain\w*|storm\w*|drizzle|downpour)\b/i.test(attrs.atmosphere||'')});
  }
 }else if(kind==='clock'){
  for(const m of raw.matchAll(/<date\b[^<>]{0,200}>([^<>]{1,20000})<\/date>/gi)){
   const data=Object.create(null);
   for(const line of m[1].split(/\r?\n/)){
    const field=line.match(/^\s*(Day|Weekday|Calendar|Time|Clock|Elapsed|Moon(?: Phase)?|Since|Time Since|Upcoming|Mind Note|Sola)\s*:\s*(.*)$/i);
    if(!field)continue;
    const key=field[1].toLowerCase();
    data[({'moon phase':'moon','time since':'since','mind note':'note',sola:'note'})[key]||key]=clean(field[2]);
   }
   if(!data.time&&!data.day)continue;
   data.phase=phaseOf(data.time||'')||phaseOf(data.clock||'');
   data.note=clean((data.note||'').replace(/^(?:ADAM|Vinnie|Bubby)\s*[—:–-]\s*/i,''));
   result.push(data);
  }
 }
 return result;
}
