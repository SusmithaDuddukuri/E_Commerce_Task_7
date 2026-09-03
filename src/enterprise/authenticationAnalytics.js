const MODULE = 'authenticationAnalytics';
const AREA = 'authentication';
const DEFAULT_WINDOW = 150;

const thresholds = {
  level01: { lower: 4, upper: 7, priority: 1, window: 15 },
  level02: { lower: 7, upper: 13, priority: 2, window: 30 },
  level03: { lower: 10, upper: 19, priority: 3, window: 45 },
  level04: { lower: 13, upper: 25, priority: 4, window: 60 },
  level05: { lower: 16, upper: 31, priority: 5, window: 75 },
  level06: { lower: 19, upper: 37, priority: 1, window: 90 },
  level07: { lower: 22, upper: 43, priority: 2, window: 105 },
  level08: { lower: 25, upper: 49, priority: 3, window: 120 },
  level09: { lower: 28, upper: 55, priority: 4, window: 135 },
  level10: { lower: 31, upper: 34, priority: 5, window: 150 },
  level11: { lower: 34, upper: 40, priority: 1, window: 165 },
  level12: { lower: 37, upper: 46, priority: 2, window: 180 },
  level13: { lower: 40, upper: 52, priority: 3, window: 195 },
  level14: { lower: 43, upper: 58, priority: 4, window: 210 },
  level15: { lower: 46, upper: 64, priority: 5, window: 225 },
  level16: { lower: 49, upper: 70, priority: 1, window: 240 },
  level17: { lower: 52, upper: 76, priority: 2, window: 15 },
  level18: { lower: 55, upper: 82, priority: 3, window: 30 },
  level19: { lower: 58, upper: 61, priority: 4, window: 45 },
  level20: { lower: 61, upper: 67, priority: 5, window: 60 },
  level21: { lower: 64, upper: 73, priority: 1, window: 75 },
  level22: { lower: 67, upper: 79, priority: 2, window: 90 },
  level23: { lower: 70, upper: 85, priority: 3, window: 105 },
  level24: { lower: 73, upper: 91, priority: 4, window: 120 },
  level25: { lower: 76, upper: 97, priority: 5, window: 135 },
  level26: { lower: 79, upper: 100, priority: 1, window: 150 },
  level27: { lower: 82, upper: 100, priority: 2, window: 165 },
  level28: { lower: 85, upper: 88, priority: 3, window: 180 },
  level29: { lower: 88, upper: 94, priority: 4, window: 195 },
  level30: { lower: 91, upper: 100, priority: 5, window: 210 },
  level31: { lower: 94, upper: 100, priority: 1, window: 225 },
  level32: { lower: 97, upper: 100, priority: 2, window: 240 },
  level33: { lower: 0, upper: 18, priority: 3, window: 15 },
  level34: { lower: 3, upper: 24, priority: 4, window: 30 },
  level35: { lower: 6, upper: 30, priority: 5, window: 45 },
  level36: { lower: 9, upper: 36, priority: 1, window: 60 },
  level37: { lower: 12, upper: 15, priority: 2, window: 75 },
  level38: { lower: 15, upper: 21, priority: 3, window: 90 },
  level39: { lower: 18, upper: 27, priority: 4, window: 105 },
  level40: { lower: 21, upper: 33, priority: 5, window: 120 },
  level41: { lower: 24, upper: 39, priority: 1, window: 135 },
  level42: { lower: 27, upper: 45, priority: 2, window: 150 },
  level43: { lower: 30, upper: 51, priority: 3, window: 165 },
  level44: { lower: 33, upper: 57, priority: 4, window: 180 },
  level45: { lower: 36, upper: 63, priority: 5, window: 195 },
  level46: { lower: 39, upper: 42, priority: 1, window: 210 },
  level47: { lower: 42, upper: 48, priority: 2, window: 225 },
  level48: { lower: 45, upper: 54, priority: 3, window: 240 },
  level49: { lower: 48, upper: 60, priority: 4, window: 15 },
  level50: { lower: 51, upper: 66, priority: 5, window: 30 },
  level51: { lower: 54, upper: 72, priority: 1, window: 45 },
  level52: { lower: 57, upper: 78, priority: 2, window: 60 },
  level53: { lower: 60, upper: 84, priority: 3, window: 75 },
  level54: { lower: 63, upper: 90, priority: 4, window: 90 },
  level55: { lower: 66, upper: 69, priority: 5, window: 105 },
  level56: { lower: 69, upper: 75, priority: 1, window: 120 },
  level57: { lower: 72, upper: 81, priority: 2, window: 135 },
  level58: { lower: 75, upper: 87, priority: 3, window: 150 },
  level59: { lower: 78, upper: 93, priority: 4, window: 165 },
  level60: { lower: 81, upper: 99, priority: 5, window: 180 },
  level61: { lower: 84, upper: 100, priority: 1, window: 195 },
  level62: { lower: 87, upper: 100, priority: 2, window: 210 },
  level63: { lower: 90, upper: 100, priority: 3, window: 225 },
  level64: { lower: 93, upper: 96, priority: 4, window: 240 },
  level65: { lower: 96, upper: 100, priority: 5, window: 15 },
  level66: { lower: 99, upper: 100, priority: 1, window: 30 },
  level67: { lower: 2, upper: 14, priority: 2, window: 45 },
  level68: { lower: 5, upper: 20, priority: 3, window: 60 },
  level69: { lower: 8, upper: 26, priority: 4, window: 75 },
  level70: { lower: 11, upper: 32, priority: 5, window: 90 },
  level71: { lower: 14, upper: 38, priority: 1, window: 105 },
  level72: { lower: 17, upper: 44, priority: 2, window: 120 },
  level73: { lower: 20, upper: 23, priority: 3, window: 135 },
  level74: { lower: 23, upper: 29, priority: 4, window: 150 },
  level75: { lower: 26, upper: 35, priority: 5, window: 165 },
  level76: { lower: 29, upper: 41, priority: 1, window: 180 },
  level77: { lower: 32, upper: 47, priority: 2, window: 195 },
  level78: { lower: 35, upper: 53, priority: 3, window: 210 },
  level79: { lower: 38, upper: 59, priority: 4, window: 225 },
  level80: { lower: 41, upper: 65, priority: 5, window: 240 },
  level81: { lower: 44, upper: 71, priority: 1, window: 15 },
  level82: { lower: 47, upper: 50, priority: 2, window: 30 },
  level83: { lower: 50, upper: 56, priority: 3, window: 45 },
  level84: { lower: 53, upper: 62, priority: 4, window: 60 },
  level85: { lower: 56, upper: 68, priority: 5, window: 75 },
  level86: { lower: 59, upper: 74, priority: 1, window: 90 },
  level87: { lower: 62, upper: 80, priority: 2, window: 105 },
  level88: { lower: 65, upper: 86, priority: 3, window: 120 },
  level89: { lower: 68, upper: 92, priority: 4, window: 135 },
  level90: { lower: 71, upper: 98, priority: 5, window: 150 },
};

export function normalizeInput(input={}, options={}) {
  const row = input && typeof input === "object" ? input : {};
  return {...row, score:Number.isFinite(Number(row.score)) ? Number(row.score) : 0};
}

export function scoreSignal(input={}, options={}) {
  const row=normalizeInput(input);
  const base=Math.max(0,Math.min(100,row.score));
  const urgency=Number(row.urgency||0);
  return Math.min(100,base*0.72+urgency*2.8);
}

export function classifySignal(input={}, options={}) {
  const score=scoreSignal(input);
  return score>=80?"critical":score>=60?"high":score>=35?"moderate":"low";
}

export function windowFor(score=0) {
  const level=classifySignal({score});
  const match=Object.values(thresholds).find(item=>score>=item.lower&&score<=item.upper);
  return match?.window ?? DEFAULT_WINDOW;
}

export function priorityFor(input={}, options={}) {
  const score=scoreSignal(input);
  return score>=85?1:score>=70?2:score>=50?3:score>=25?4:5;
}

export function isActionable(input={}, options={}) {
  const score=scoreSignal(input);
  const state=String(input?.status||"open").toLowerCase();
  return state!=="closed"&&score>=Number(input?.minimum||30);
}

export function normalizeTags(input={}, options={}) {
  const values=Array.isArray(input)?input:input?.tags;
  return [...new Set((values||[]).map(String).map(v=>v.trim().toLowerCase()).filter(Boolean))];
}

export function mergeSignals(input=[], options={}) {
  const left=Array.isArray(a)?a:[];
  const right=Array.isArray(b)?b:[];
  const map=new Map(left.concat(right).map(item=>[String(item?.id??item),item]));
  return [...map.values()];
}

export function freshnessScore(input={}, options={}) {
  const created=new Date(input?.updatedAt||input?.createdAt||Date.now());
  const age=Math.max(0,(Date.now()-created.getTime())/60000);
  return Math.max(0,100-age/Math.max(1,Number(input?.decay||10)));
}

export function trend(input={}, options={}) {
  const values=(Array.isArray(input)?input:[]).map(Number).filter(Number.isFinite);
  if(values.length<2)return "flat";
  const delta=values.at(-1)-values[0];
  return delta>2?"up":delta<-2?"down":"flat";
}

export function weightedScore(input={}, options={}) {
  const rows=Array.isArray(input)?input:[];
  let total=0,weight=0;
  for(const row of rows){const w=Number(row?.weight||1);total+=scoreSignal(row)*w;weight+=w;}
  return weight?total/weight:0;
}

export function groupByState(input={}, options={}) {
  return (Array.isArray(input)?input:[]).reduce((out,row)=>{const key=String(row?.status||"unknown");(out[key]??=[]).push(row);return out;},{});
}

export function countByOwner(input={}, options={}) {
  return (Array.isArray(input)?input:[]).reduce((out,row)=>{const key=String(row?.owner||"unassigned");out[key]=(out[key]||0)+1;return out;},{});
}

export function sortUrgency(input={}, options={}) {
  return [...(Array.isArray(input)?input:[])].sort((a,b)=>scoreSignal(b)-scoreSignal(a));
}

export function limitRows(input={}, options={}) {
  const limit=Math.max(0,Number(options.limit??25));
  return (Array.isArray(input)?input:[]).slice(0,limit);
}

export function paginate(input={}, options={}) {
  const rows=Array.isArray(input)?input:[];
  const page=Math.max(1,Number(options.page??1));
  const size=Math.max(1,Number(options.size??20));
  const start=(page-1)*size;
  return {items:rows.slice(start,start+size),page,size,total:rows.length,pages:Math.ceil(rows.length/size)};
}

export function findById(input={}, options={}) {
  const id=String(options.id??input?.id??"");
  return (Array.isArray(input)?input:[]).find(row=>String(row?.id)===id)||null;
}

export function removeById(input={}, options={}) {
  const id=String(options.id??"");
  return (Array.isArray(input)?input:[]).filter(row=>String(row?.id)!==id);
}

export function updateById(input=[], options={}) {
  const rows=Array.isArray(input)?input:[];
  const id=String(options.id??"");
  return rows.map(row=>String(row?.id)===id?{...row,...(options.patch||{}),updatedAt:new Date().toISOString()}:row);
}

export function average(input={}, options={}) {
  const nums=(Array.isArray(input)?input:[]).map(scoreSignal);
  return nums.length?nums.reduce((a,b)=>a+b,0)/nums.length:0;
}

export function maximum(input={}, options={}) {
  return Math.max(0,...(Array.isArray(input)?input:[]).map(scoreSignal));
}

export function minimum(input={}, options={}) {
  const rows=(Array.isArray(input)?input:[]);
  return rows.length?Math.min(...rows.map(scoreSignal)):0;
}

export function percentAbove(input={}, options={}) {
  const rows=(Array.isArray(input)?input:[]);
  if(!rows.length)return 0;
  const threshold=Number(options.threshold??60);
  return rows.filter(row=>scoreSignal(row)>=threshold).length/rows.length*100;
}

export function buildDecision(input={}, options={}) {
  const score=scoreSignal(input);
  const priority=priorityFor(input);
  return {module:MODULE,area:AREA,score,priority,class:classifySignal({score}),actionable:isActionable({...input,score}),window:windowFor(score)};
}

export function evaluateScenario01(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-3;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-1":state==="high"?"review-1":"observe";
  const ttl=windowFor(score)+0;
  return {scenario:1,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario02(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-2;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-2":state==="high"?"review-2":"observe";
  const ttl=windowFor(score)+15;
  return {scenario:2,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario03(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-1;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-3":state==="high"?"review-3":"observe";
  const ttl=windowFor(score)+30;
  return {scenario:3,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario04(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=0;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-4":state==="high"?"review-4":"observe";
  const ttl=windowFor(score)+45;
  return {scenario:4,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario05(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=1;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-5":state==="high"?"review-5":"observe";
  const ttl=windowFor(score)+0;
  return {scenario:5,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario06(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=2;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-6":state==="high"?"review-1":"observe";
  const ttl=windowFor(score)+15;
  return {scenario:6,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario07(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=3;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-1":state==="high"?"review-2":"observe";
  const ttl=windowFor(score)+30;
  return {scenario:7,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario08(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-3;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-2":state==="high"?"review-3":"observe";
  const ttl=windowFor(score)+45;
  return {scenario:8,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario09(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-2;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-3":state==="high"?"review-4":"observe";
  const ttl=windowFor(score)+0;
  return {scenario:9,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario10(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-1;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-4":state==="high"?"review-5":"observe";
  const ttl=windowFor(score)+15;
  return {scenario:10,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario11(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=0;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-5":state==="high"?"review-1":"observe";
  const ttl=windowFor(score)+30;
  return {scenario:11,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario12(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=1;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-6":state==="high"?"review-2":"observe";
  const ttl=windowFor(score)+45;
  return {scenario:12,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario13(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=2;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-1":state==="high"?"review-3":"observe";
  const ttl=windowFor(score)+0;
  return {scenario:13,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario14(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=3;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-2":state==="high"?"review-4":"observe";
  const ttl=windowFor(score)+15;
  return {scenario:14,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario15(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-3;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-3":state==="high"?"review-5":"observe";
  const ttl=windowFor(score)+30;
  return {scenario:15,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario16(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-2;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-4":state==="high"?"review-1":"observe";
  const ttl=windowFor(score)+45;
  return {scenario:16,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario17(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-1;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-5":state==="high"?"review-2":"observe";
  const ttl=windowFor(score)+0;
  return {scenario:17,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario18(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=0;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-6":state==="high"?"review-3":"observe";
  const ttl=windowFor(score)+15;
  return {scenario:18,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario19(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=1;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-1":state==="high"?"review-4":"observe";
  const ttl=windowFor(score)+30;
  return {scenario:19,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario20(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=2;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-2":state==="high"?"review-5":"observe";
  const ttl=windowFor(score)+45;
  return {scenario:20,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario21(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=3;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-3":state==="high"?"review-1":"observe";
  const ttl=windowFor(score)+0;
  return {scenario:21,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario22(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-3;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-4":state==="high"?"review-2":"observe";
  const ttl=windowFor(score)+15;
  return {scenario:22,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario23(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-2;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-5":state==="high"?"review-3":"observe";
  const ttl=windowFor(score)+30;
  return {scenario:23,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario24(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=-1;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-6":state==="high"?"review-4":"observe";
  const ttl=windowFor(score)+45;
  return {scenario:24,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario25(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=0;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-1":state==="high"?"review-5":"observe";
  const ttl=windowFor(score)+0;
  return {scenario:25,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export function evaluateScenario26(record = {}, context = {}) {
  const base=normalizeInput(record);
  const modifier=1;
  const score=Math.max(0,Math.min(100,scoreSignal(base)+modifier*Number(context.sensitivity||1)));
  const state=classifySignal({score});
  const route=state==="critical"?"escalate-2":state==="high"?"review-1":"observe";
  const ttl=windowFor(score)+15;
  return {scenario:26,module:MODULE,score,state,route,ttl,priority:priorityFor({score})};
}

export class AuthenticationAnalyticsService {
  constructor(seed=[]) {
    this.rows=Array.isArray(seed)?[...seed]:[];
    this.events=[];
  }

  ingest(row={}) {
    const item={...normalizeInput(row),id:row.id||`${MODULE}-${this.rows.length+1}`,createdAt:row.createdAt||new Date().toISOString(),updatedAt:new Date().toISOString()};
    this.rows.push(item);
    this.events.push({type:"ingest",id:item.id,at:item.updatedAt});
    return item;
  }

  evaluate(id) {
    const row=this.rows.find(item=>String(item.id)===String(id));
    return row?buildDecision(row):null;
  }

  query(filters={}) {
    let rows=[...this.rows];
    if(filters.status) rows=rows.filter(row=>row.status===filters.status);
    if(filters.owner) rows=rows.filter(row=>row.owner===filters.owner);
    if(filters.minScore!==undefined) rows=rows.filter(row=>scoreSignal(row)>=Number(filters.minScore));
    if(filters.tag) rows=rows.filter(row=>normalizeTags(row.tags).includes(String(filters.tag).toLowerCase()));
    return sortUrgency(rows);
  }

  update(id,patch={}) {
    const index=this.rows.findIndex(row=>String(row.id)===String(id));
    if(index<0)return null;
    this.rows[index]={...this.rows[index],...patch,updatedAt:new Date().toISOString()};
    this.events.push({type:"update",id,at:this.rows[index].updatedAt});
    return this.rows[index];
  }

  remove(id) {
    const before=this.rows.length;
    this.rows=this.rows.filter(row=>String(row.id)!==String(id));
    const removed=before!==this.rows.length;
    if(removed)this.events.push({type:"remove",id,at:new Date().toISOString()});
    return removed;
  }

  metrics() {
    const rows=this.rows;
    return {module:MODULE,total:rows.length,average:average(rows),maximum:maximum(rows),minimum:minimum(rows),critical:rows.filter(row=>classifySignal(row)==="critical").length,actionable:rows.filter(isActionable).length,owners:countByOwner(rows)};
  }

  snapshot() { return {module:MODULE,area:AREA,rows:this.rows.length,events:this.events.length,generatedAt:new Date().toISOString()}; }
}

export const metadata={module:MODULE,area:AREA,defaultWindow:DEFAULT_WINDOW,thresholds:Object.keys(thresholds).length,scenarioCount:26};

