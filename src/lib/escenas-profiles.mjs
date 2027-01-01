// Only serve the two public profiles used by the diorama. No tokens, cookies or private API.
const endpoints = {
  steam:'https://steamcommunity.com/id/leocba/?l=english',
  github:'https://github.com/users/LeoCba07/contributions'
}
const cache = new Map()
const inFlight = new Map()
const ttl = 60_000
export function calendar(html) {
  const tooltips=new Map([...html.matchAll(/<tool-tip\b[^>]*\bfor="(contribution-day-component-[^"]+)"[^>]*>\s*(No|[\d,]+)\s+contributions?\b/gi)]
    .map(([,id,n])=>[id,n.toLowerCase()==='no'?0:Number(n.replaceAll(',',''))]))
  const cells=[...html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d\d-\d\d)"[^>]*\bid="(contribution-day-component-[^"]+)"[^>]*\bdata-level="([0-4])"[^>]*>/g)]
    .map(([,date,id,level])=>[date,Number(level),tooltips.get(id)])
    .sort(([a],[b])=>a.localeCompare(b))
  if(cells.length<90) throw Error('No calendar')
  // Roll back three calendar months, clamping to the end of the target month.
  const end = new Date(cells.at(-1)[0]+'T00:00Z')
  const start = new Date(Date.UTC(end.getUTCFullYear(),end.getUTCMonth()-3,1))
  const lastDay = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth()+1, 0)).getUTCDate()
  start.setUTCDate(Math.min(end.getUTCDate(),lastDay))
  const days=cells.filter(([date])=>date>start.toISOString().slice(0,10))
  if(days.length!==(end-start)/86400000 || !days.every(([date,,count],i)=>
    Date.parse(date+'T00:00Z')===+start+(i+1)*86400000 && Number.isInteger(count)
  ))throw Error('Missing contribution counts')
  return {days,contributions:days.reduce((count,day)=>count+day[2],0)}
}
// Anonymous access means that only information public to a visitor is available.
let commitCache
async function publicCommit(){
  // Avoid stamping an almost-expired commit as fresh for another full cache cycle.
  if(commitCache?.until>Date.now()+ttl)return commitCache.data
  const signal=AbortSignal.timeout(6500)
  const json=async path=>{
    const response=await fetch('https://api.github.com/'+path,{signal,headers:{'User-Agent':'LeandroTrabuccoPortfolio/1.0','Accept':'application/vnd.github+json'}})
    if(!response.ok)throw Error('No public commit')
    return response.json()
  }
  const result=await json('search/commits?q=author:LeoCba07+is:public&sort=committer-date&order=desc&per_page=1')
  const latest=result.items?.[0],repo=latest?.repository?.full_name
  if(result.incomplete_results || !Array.isArray(result.items))throw Error('Incomplete search')
  if(!latest)return
  if(!repo || latest.repository.private!==false || !/^[\w.-]+\/[\w.-]+$/.test(repo)|| !/^[a-f0-9]{40}$/.test(latest.sha))throw Error('Unverified commit')
  if(commitCache?.sha===latest.sha && commitCache.data.repo===repo){
    commitCache.until=Date.now()+150000
    return commitCache.data
  }
  const entry=await json('repos/'+repo+'/commits/'+latest.sha)
  if(entry.author?.login?.toLowerCase()!=='leocba07'||entry.sha!==latest.sha||
     !Number.isInteger(entry.stats?.additions)||!Number.isInteger(entry.stats?.deletions))throw Error('Incomplete commit')
  const data={title:entry.commit.message.split(/\r?\n/,1)[0].slice(0,200),url:'https://github.com/'+repo+'/commit/'+entry.sha,repo,additions:entry.stats.additions,deletions:entry.stats.deletions}
  commitCache={data,sha:latest.sha,until:Date.now()+150000}
  return data
}
const clean = s => s?.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').trim().slice(0,100)
export function steamShowcase(html) {
  const show = html.match(/favoritegame_showcase_game[\s\S]{0,4000}/)?.[0] || ''
  const name = clean(show.match(/showcase_item_detail_title[^>]*>[\s\S]*?<a[^>]*>([^<]*)<\/a>/)?.[1])
  const stats = [...show.matchAll(/class="value">\s*([\d.,]+)\s*<\/div>\s*<div class="label">([^<]+)</g)]
  const number = label => stats.find(([, , name]) => name.trim() === label)?.[1]
  const recent = [...html.matchAll(/class="game_info_details">\s*([\d.,]+)\s*hrs? on record[\s\S]{0,600}?class="game_name">\s*<a[^>]*>([^<]*)<\/a>/g)]
    .map(([,hours,game])=>({name:clean(game),hours})).slice(0,3)
  if(!name && !recent.length) throw Error('No public game activity')
  const avatar=html.match(/https:\/\/avatars\.[a-z.]*steamstatic\.com\/[0-9a-f]+_full\.jpg/)?.[0]
  const logo=html.match(/https:\/\/community\.[a-z.]*steamstatic\.com\/public\/shared\/images\/header\/logo_steam\.svg(?:\?t=\d+)?/)?.[0]
  const covers=new Map([...html.matchAll(/https:\/\/shared\.[a-z.]*steamstatic\.com\/store_item_assets\/steam\/apps\/(\d+)\/(?:[a-f0-9]+\/)?capsule_184x69\.jpg(?:\?t=\d+)?/g)].map(([src,id])=>[id,src]))
  const ids=[...html.matchAll(/class="game_name">\s*<a[^>]*href="https:\/\/steamcommunity\.com\/app\/(\d+)">([^<]*)<\/a>/g)]
  for (const g of recent)g.image=covers.get(ids.find(m=>clean(m[2])===g.name)?.[1])
  const image=covers.get(show.match(/steamcommunity\.com\/app\/(\d+)/)?.[1])
  return {name,hours:number('Hours played'),achievements:number('Achievements'),recent,avatar,logo,image}
}
export async function getProfile(kind) {
  if(!Object.hasOwn(endpoints,kind)) throw Error('Unknown profile')
  const cached=cache.get(kind)
  if(cached?.until>Date.now()) return cached.value
  if(inFlight.has(kind))return inFlight.get(kind)
  const readPage = async()=>{
    const response=await fetch(endpoints[kind],{
      signal:AbortSignal.timeout(9000),
      headers:{'Accept':'text/html','Accept-Language':'en','User-Agent':'LeandroTrabuccoPortfolio/1.0'}
    })
    if(!response.ok)throw Error('Profile upstream returned '+response.status)
    const html=await response.text()
    return kind==='steam'?steamShowcase(html):calendar(html)
  }
  const run = async()=>{
    let data
    if(kind==='steam')data=await readPage()
    else {
      // The public calendar and commit search may fail independently.
      const [chart,latest]=await Promise.allSettled([readPage(),publicCommit()])
      if(chart.status==='rejected' && !latest.value)throw chart.reason
      data=chart.status==='fulfilled'?chart.value:{unavailable:'calendar'}
      if(latest.status==='rejected')data.unavailable='commit'
      else if(latest.value)data.commit=latest.value
    }
    const value={...data,checkedAt:new Date().toISOString()}
    cache.set(kind,{value,until:Date.now()+(data.unavailable?30000:ttl)})
    return value
  }
  const pending=run().finally(()=>inFlight.delete(kind))
  inFlight.set(kind,pending)
  return pending
}
