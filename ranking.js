// Transparent local ranking; no sensitive attributes or external AI service.
const tokens = value => new Set((value || '').toLowerCase().split(/[,;\s]+/u).filter(Boolean));
export function rankProfiles(profiles, interests) {
 const mine=tokens(interests);
 return profiles.map(p=>({p,score:[...tokens(p.interests)].filter(t=>mine.has(t)).length})).sort((a,b)=>b.score-a.score).map(x=>x.p);
}
