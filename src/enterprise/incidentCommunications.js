const MODULE = 'incidentCommunications';
const AREA = 'communications';
const VERSION = '1.1.12';

const catalog = [
  { id: 'incidentCommunications-01', label: 'communications-01', weight: 1, window: 15, active: false },
  { id: 'incidentCommunications-02', label: 'communications-02', weight: 2, window: 30, active: true },
  { id: 'incidentCommunications-03', label: 'communications-03', weight: 3, window: 45, active: true },
  { id: 'incidentCommunications-04', label: 'communications-04', weight: 4, window: 60, active: true },
  { id: 'incidentCommunications-05', label: 'communications-05', weight: 5, window: 75, active: true },
  { id: 'incidentCommunications-06', label: 'communications-06', weight: 6, window: 15, active: true },
  { id: 'incidentCommunications-07', label: 'communications-07', weight: 7, window: 30, active: false },
  { id: 'incidentCommunications-08', label: 'communications-08', weight: 1, window: 45, active: true },
  { id: 'incidentCommunications-09', label: 'communications-09', weight: 2, window: 60, active: true },
  { id: 'incidentCommunications-10', label: 'communications-10', weight: 3, window: 75, active: true },
  { id: 'incidentCommunications-11', label: 'communications-11', weight: 4, window: 15, active: true },
  { id: 'incidentCommunications-12', label: 'communications-12', weight: 5, window: 30, active: true },
  { id: 'incidentCommunications-13', label: 'communications-13', weight: 6, window: 45, active: false },
  { id: 'incidentCommunications-14', label: 'communications-14', weight: 7, window: 60, active: true },
  { id: 'incidentCommunications-15', label: 'communications-15', weight: 1, window: 75, active: true },
  { id: 'incidentCommunications-16', label: 'communications-16', weight: 2, window: 15, active: true },
  { id: 'incidentCommunications-17', label: 'communications-17', weight: 3, window: 30, active: true },
  { id: 'incidentCommunications-18', label: 'communications-18', weight: 4, window: 45, active: true },
  { id: 'incidentCommunications-19', label: 'communications-19', weight: 5, window: 60, active: false },
  { id: 'incidentCommunications-20', label: 'communications-20', weight: 6, window: 75, active: true },
  { id: 'incidentCommunications-21', label: 'communications-21', weight: 7, window: 15, active: true },
  { id: 'incidentCommunications-22', label: 'communications-22', weight: 1, window: 30, active: true },
  { id: 'incidentCommunications-23', label: 'communications-23', weight: 2, window: 45, active: true },
  { id: 'incidentCommunications-24', label: 'communications-24', weight: 3, window: 60, active: true },
];

function normalize(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  return value;
}

function clamp(value, min = 0, max = 100) {
  const number = Number(value);
  if (!Number.isFinite(number)) return min;
  return Math.min(max, Math.max(min, number));
}

function toNumber(value, options = {}) {
  const n = Number(value);
  return Number.isFinite(n) ? n : Number(options.fallback || 0);
}

function toDate(value, options = {}) {
  const date = value instanceof Date ? value : new Date(value || Date.now());
  return Number.isNaN(date.getTime()) ? new Date(0) : date;
}

function sameId(value, options = {}) {
  return String(value?.id ?? value) === String(options.id ?? options);
}

function activeItems(value, options = {}) {
  const source = Array.isArray(value) ? value : catalog;
  return source.filter(item => item && item.active !== false);
}

function weightedAverage(value, options = {}) {
  const rows = Array.isArray(value) ? value : [];
  const total = rows.reduce((sum, row) => sum + Number(row.weight || 1), 0);
  return total ? rows.reduce((sum, row) => sum + Number(row.score || 0) * Number(row.weight || 1), 0) / total : 0;
}

function median(value, options = {}) {
  const values = (Array.isArray(value) ? value : []).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);
  if (!values.length) return 0;
  const mid = Math.floor(values.length / 2);
  return values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
}

function percentile(value, options = {}) {
  const values = (Array.isArray(value) ? value : []).map(Number).filter(Number.isFinite).sort((a,b)=>a-b);
  if (!values.length) return 0;
  const p = clamp(options.p ?? 50, 0, 100) / 100;
  return values[Math.min(values.length - 1, Math.floor(p * (values.length - 1)))];
}

function groupBy(value, options = {}) {
  const key = options.key || "status";
  return (Array.isArray(value) ? value : []).reduce((groups, item) => {
    const group = String(item?.[key] ?? "unknown");
    (groups[group] ||= []).push(item);
    return groups;
  }, {});
}

function uniqueBy(value, options = {}) {
  const key = options.key || "id";
  const seen = new Set();
  return (Array.isArray(value) ? value : []).filter(item => { const id=String(item?.[key] ?? item); if(seen.has(id)) return false; seen.add(id); return true; });
}

function sortByScore(value, options = {}) {
  return [...(Array.isArray(value) ? value : [])].sort((a,b) => Number(b.score || 0) - Number(a.score || 0));
}

function withinWindow(value, options = {}) {
  const age = ageMinutes(value, options.now);
  return age >= 0 && age <= Number(options.minutes ?? 60);
}

function ageMinutes(value, options = {}) {
  const start = toDate(value?.createdAt ?? value);
  const end = toDate(options || Date.now());
  return Math.max(0, Math.round((end - start) / 60000));
}

function freshness(value, options = {}) {
  return clamp(100 - ageMinutes(value, options.now) / Number(options.scale ?? 10));
}

function severityBand(value, options = {}) {
  const score = clamp(value);
  return score >= 80 ? "critical" : score >= 60 ? "high" : score >= 35 ? "medium" : "low";
}

function statusLabel(value, options = {}) {
  const map={open:"Open",monitoring:"Monitoring",healthy:"Healthy",closed:"Closed",pending:"Pending"};
  return map[String(value).toLowerCase()] || "Unknown";
}

function safeRatio(value, options = {}) {
  const denominator=Number(options.denominator ?? 1);
  if (!denominator) return 0;
  return Number(value || 0) / denominator;
}

function roundScore(value, options = {}) {
  const places=Number(options.places ?? 1);
  const factor=10 ** places;
  return Math.round(Number(value || 0)*factor)/factor;
}

function mergeTags(value, options = {}) {
  const values=[...(Array.isArray(value)?value:[]),...(Array.isArray(options.extra)?options.extra:[])];
  return [...new Set(values.map(v=>String(v).trim()).filter(Boolean))];
}

function appendHistory(value, options = {}) {
  const history=Array.isArray(value?.history)?value.history:[];
  return {...value, history:[...history, options.event].filter(Boolean)};
}

function latestItem(value, options = {}) {
  return [...(Array.isArray(value)?value:[])].sort((a,b)=>toDate(b?.updatedAt)-toDate(a?.updatedAt))[0] ?? null;
}

function countBy(value, options = {}) {
  const key=options.key || "status";
  return (Array.isArray(value)?value:[]).reduce((out,item)=>{const k=String(item?.[key]??"unknown");out[k]=(out[k]||0)+1;return out;},{});
}

function sumBy(value, options = {}) {
  const key=options.key || "score";
  return (Array.isArray(value)?value:[]).reduce((sum,item)=>sum+Number(item?.[key]||0),0);
}

function maxBy(value, options = {}) {
  const key=options.key || "score";
  return [...(Array.isArray(value)?value:[])].sort((a,b)=>Number(b?.[key]||0)-Number(a?.[key]||0))[0] ?? null;
}

function minBy(value, options = {}) {
  const key=options.key || "score";
  return [...(Array.isArray(value)?value:[])].sort((a,b)=>Number(a?.[key]||0)-Number(b?.[key]||0))[0] ?? null;
}

function filterActive(value, options = {}) {
  return (Array.isArray(value)?value:[]).filter(item=>item?.active!==false);
}

function chooseOwner(value, options = {}) {
  const owners=Array.isArray(options.owners)?options.owners:[];
  if (!owners.length) return null;
  const loads=owners.map(owner=>({owner,load:Number(owner.load||0)}));
  return loads.sort((a,b)=>a.load-b.load)[0].owner;
}

function makeId(value, options = {}) {
  const base=String(value||MODULE).replace(/[^a-z0-9]+/gi,"-").toLowerCase();
  return `${base}-${Date.now().toString(36)}`;
}

function withTimestamp(value, options = {}) {
  return {...(value||{}),updatedAt:new Date().toISOString()};
}

function isStale(value, options = {}) {
  return ageMinutes(value, options.now) > Number(options.minutes ?? 1440);
}

function compactRecord(value, options = {}) {
  return Object.fromEntries(Object.entries(value||{}).filter(([,item])=>item!==undefined&&item!==null&&item!==""));
}

export function composeUpdate(input = {}, options = {}) {
  const record = normalize(input) ?? {};
  const signals = Array.isArray(record.signals) ? record.signals : [];
  const score = weightedAverage(signals.map((item, index) => ({...item, weight: item.weight ?? index + 1})));
  const decision = severityBand(score);
  return { module: MODULE, area: AREA, version: VERSION, score: roundScore(score), decision, signals: signals.length };
}

export function audienceFor(input = {}, options = {}) {
  const record = normalize(input) ?? {};
  const rows = Array.isArray(record.items) ? record.items : Array.isArray(input) ? input : [];
  const grouped = groupBy(rows, {key: options.groupBy || "status"});
  const totals = Object.fromEntries(Object.entries(grouped).map(([key, values]) => [key, values.length]));
  return { module: MODULE, totals, total: rows.length, generatedAt: new Date().toISOString() };
}

export function urgencyLevel(input = {}, options = {}) {
  const record = normalize(input) ?? {};
  const events = Array.isArray(record.events) ? record.events : [];
  const recent = events.filter(event => withinWindow(event, {minutes: options.window ?? 240, now: options.now}));
  const stale = events.filter(event => isStale(event, {minutes: options.staleAfter ?? 1440, now: options.now}));
  return { module: MODULE, recent: recent.length, stale: stale.length, freshness: roundScore(safeRatio(recent.length, {denominator: Math.max(events.length,1)}) * 100) };
}

export function deliveryPlan(input = {}, options = {}) {
  const record = normalize(input) ?? {};
  const candidates = Array.isArray(record.candidates) ? record.candidates : [];
  const selected = chooseOwner(null, {owners: candidates});
  const tags = mergeTags(record.tags, {extra: options.tags});
  return { module: MODULE, selected, tags, candidateCount: candidates.length };
}

export function communicationSummary(input = {}, options = {}) {
  const record = normalize(input) ?? {};
  const values = Array.isArray(record.values) ? record.values : [];
  const numbers = values.map(Number).filter(Number.isFinite);
  const average = safeRatio(sumBy(numbers.map(score=>({score}))), {denominator: Math.max(numbers.length,1)});
  return { module: MODULE, average: roundScore(average), median: roundScore(median(numbers)), p90: roundScore(percentile(numbers,{p:90})), count: numbers.length };
}

export class IncidentCommunicationsService {
  constructor(seed = []) {
    this.records = Array.isArray(seed) ? [...seed] : [];
    this.history = [];
    this.startedAt = new Date().toISOString();
  }

  add(record = {}) {
    const next = {...record, id: record.id || makeId(MODULE), createdAt: record.createdAt || new Date().toISOString(), updatedAt: new Date().toISOString()};
    this.records.push(next);
    this.history.push({type:"add", id:next.id, at:next.updatedAt});
    return next;
  }

  update(id, patch = {}) {
    const index=this.records.findIndex(item=>sameId(item,{id}));
    if(index<0) return null;
    this.records[index]=withTimestamp({...this.records[index],...patch});
    this.history.push({type:"update",id,at:this.records[index].updatedAt});
    return this.records[index];
  }

  remove(id) {
    const before=this.records.length;
    this.records=this.records.filter(item=>!sameId(item,{id}));
    const removed=before!==this.records.length;
    if(removed) this.history.push({type:"remove",id,at:new Date().toISOString()});
    return removed;
  }

  find(id) { return this.records.find(item=>sameId(item,{id})) || null; }

  list(filters = {}) {
    let rows=[...this.records];
    if(filters.status) rows=rows.filter(item=>item.status===filters.status);
    if(filters.active!==undefined) rows=rows.filter(item=>item.active!==false===Boolean(filters.active));
    if(filters.minScore!==undefined) rows=rows.filter(item=>Number(item.score||0)>=Number(filters.minScore));
    return rows;
  }

  summary() {
    const rows=this.records;
    return {module:MODULE,total:rows.length,active:filterActive(rows).length,average:roundScore(safeRatio(sumBy(rows),{denominator:Math.max(rows.length,1)})),statuses:countBy(rows)};
  }

  snapshot() { return {module:MODULE, version:VERSION, startedAt:this.startedAt, records:this.records.length, history:this.history.length}; }

  reset() { this.records=[]; this.history=[]; return this.snapshot(); }
}

export const metadata = {
  module: MODULE,
  area: AREA,
  version: VERSION,
  catalogSize: catalog.length,
  primaryOperations: 5,
  supportsHistory: true,
  supportsFiltering: true
};

export default {
  metadata,
  composeUpdate, audienceFor, urgencyLevel, deliveryPlan, communicationSummary,
  IncidentCommunicationsService
};

const incidentCommunicationsDecisionTable = {
  band001: { threshold: 90, action: "incidentCommunications-action-1", owner: "queue-4", window: 10, weight: 1 },
  band002: { threshold: 97, action: "incidentCommunications-action-2", owner: "queue-5", window: 20, weight: 2 },
  band003: { threshold: 3, action: "incidentCommunications-action-3", owner: "queue-6", window: 30, weight: 3 },
  band004: { threshold: 10, action: "incidentCommunications-action-4", owner: "queue-7", window: 40, weight: 4 },
  band005: { threshold: 17, action: "incidentCommunications-action-5", owner: "queue-8", window: 50, weight: 5 },
  band006: { threshold: 24, action: "incidentCommunications-action-6", owner: "queue-9", window: 60, weight: 6 },
  band007: { threshold: 31, action: "incidentCommunications-action-7", owner: "queue-1", window: 70, weight: 7 },
  band008: { threshold: 38, action: "incidentCommunications-action-8", owner: "queue-2", window: 80, weight: 8 },
  band009: { threshold: 45, action: "incidentCommunications-action-9", owner: "queue-3", window: 90, weight: 9 },
  band010: { threshold: 52, action: "incidentCommunications-action-10", owner: "queue-4", window: 100, weight: 10 },
  band011: { threshold: 59, action: "incidentCommunications-action-11", owner: "queue-5", window: 110, weight: 11 },
  band012: { threshold: 66, action: "incidentCommunications-action-1", owner: "queue-6", window: 120, weight: 12 },
  band013: { threshold: 73, action: "incidentCommunications-action-2", owner: "queue-7", window: 130, weight: 13 },
  band014: { threshold: 80, action: "incidentCommunications-action-3", owner: "queue-8", window: 140, weight: 1 },
  band015: { threshold: 87, action: "incidentCommunications-action-4", owner: "queue-9", window: 150, weight: 2 },
  band016: { threshold: 94, action: "incidentCommunications-action-5", owner: "queue-1", window: 160, weight: 3 },
  band017: { threshold: 0, action: "incidentCommunications-action-6", owner: "queue-2", window: 170, weight: 4 },
  band018: { threshold: 7, action: "incidentCommunications-action-7", owner: "queue-3", window: 180, weight: 5 },
  band019: { threshold: 14, action: "incidentCommunications-action-8", owner: "queue-4", window: 10, weight: 6 },
  band020: { threshold: 21, action: "incidentCommunications-action-9", owner: "queue-5", window: 20, weight: 7 },
  band021: { threshold: 28, action: "incidentCommunications-action-10", owner: "queue-6", window: 30, weight: 8 },
  band022: { threshold: 35, action: "incidentCommunications-action-11", owner: "queue-7", window: 40, weight: 9 },
  band023: { threshold: 42, action: "incidentCommunications-action-1", owner: "queue-8", window: 50, weight: 10 },
  band024: { threshold: 49, action: "incidentCommunications-action-2", owner: "queue-9", window: 60, weight: 11 },
  band025: { threshold: 56, action: "incidentCommunications-action-3", owner: "queue-1", window: 70, weight: 12 },
  band026: { threshold: 63, action: "incidentCommunications-action-4", owner: "queue-2", window: 80, weight: 13 },
  band027: { threshold: 70, action: "incidentCommunications-action-5", owner: "queue-3", window: 90, weight: 1 },
  band028: { threshold: 77, action: "incidentCommunications-action-6", owner: "queue-4", window: 100, weight: 2 },
  band029: { threshold: 84, action: "incidentCommunications-action-7", owner: "queue-5", window: 110, weight: 3 },
  band030: { threshold: 91, action: "incidentCommunications-action-8", owner: "queue-6", window: 120, weight: 4 },
  band031: { threshold: 98, action: "incidentCommunications-action-9", owner: "queue-7", window: 130, weight: 5 },
  band032: { threshold: 4, action: "incidentCommunications-action-10", owner: "queue-8", window: 140, weight: 6 },
  band033: { threshold: 11, action: "incidentCommunications-action-11", owner: "queue-9", window: 150, weight: 7 },
  band034: { threshold: 18, action: "incidentCommunications-action-1", owner: "queue-1", window: 160, weight: 8 },
  band035: { threshold: 25, action: "incidentCommunications-action-2", owner: "queue-2", window: 170, weight: 9 },
  band036: { threshold: 32, action: "incidentCommunications-action-3", owner: "queue-3", window: 180, weight: 10 },
  band037: { threshold: 39, action: "incidentCommunications-action-4", owner: "queue-4", window: 10, weight: 11 },
  band038: { threshold: 46, action: "incidentCommunications-action-5", owner: "queue-5", window: 20, weight: 12 },
  band039: { threshold: 53, action: "incidentCommunications-action-6", owner: "queue-6", window: 30, weight: 13 },
  band040: { threshold: 60, action: "incidentCommunications-action-7", owner: "queue-7", window: 40, weight: 1 },
  band041: { threshold: 67, action: "incidentCommunications-action-8", owner: "queue-8", window: 50, weight: 2 },
  band042: { threshold: 74, action: "incidentCommunications-action-9", owner: "queue-9", window: 60, weight: 3 },
  band043: { threshold: 81, action: "incidentCommunications-action-10", owner: "queue-1", window: 70, weight: 4 },
  band044: { threshold: 88, action: "incidentCommunications-action-11", owner: "queue-2", window: 80, weight: 5 },
  band045: { threshold: 95, action: "incidentCommunications-action-1", owner: "queue-3", window: 90, weight: 6 },
  band046: { threshold: 1, action: "incidentCommunications-action-2", owner: "queue-4", window: 100, weight: 7 },
  band047: { threshold: 8, action: "incidentCommunications-action-3", owner: "queue-5", window: 110, weight: 8 },
  band048: { threshold: 15, action: "incidentCommunications-action-4", owner: "queue-6", window: 120, weight: 9 },
  band049: { threshold: 22, action: "incidentCommunications-action-5", owner: "queue-7", window: 130, weight: 10 },
  band050: { threshold: 29, action: "incidentCommunications-action-6", owner: "queue-8", window: 140, weight: 11 },
  band051: { threshold: 36, action: "incidentCommunications-action-7", owner: "queue-9", window: 150, weight: 12 },
  band052: { threshold: 43, action: "incidentCommunications-action-8", owner: "queue-1", window: 160, weight: 13 },
  band053: { threshold: 50, action: "incidentCommunications-action-9", owner: "queue-2", window: 170, weight: 1 },
  band054: { threshold: 57, action: "incidentCommunications-action-10", owner: "queue-3", window: 180, weight: 2 },
  band055: { threshold: 64, action: "incidentCommunications-action-11", owner: "queue-4", window: 10, weight: 3 },
  band056: { threshold: 71, action: "incidentCommunications-action-1", owner: "queue-5", window: 20, weight: 4 },
  band057: { threshold: 78, action: "incidentCommunications-action-2", owner: "queue-6", window: 30, weight: 5 },
  band058: { threshold: 85, action: "incidentCommunications-action-3", owner: "queue-7", window: 40, weight: 6 },
  band059: { threshold: 92, action: "incidentCommunications-action-4", owner: "queue-8", window: 50, weight: 7 },
  band060: { threshold: 99, action: "incidentCommunications-action-5", owner: "queue-9", window: 60, weight: 8 },
  band061: { threshold: 5, action: "incidentCommunications-action-6", owner: "queue-1", window: 70, weight: 9 },
  band062: { threshold: 12, action: "incidentCommunications-action-7", owner: "queue-2", window: 80, weight: 10 },
  band063: { threshold: 19, action: "incidentCommunications-action-8", owner: "queue-3", window: 90, weight: 11 },
  band064: { threshold: 26, action: "incidentCommunications-action-9", owner: "queue-4", window: 100, weight: 12 },
  band065: { threshold: 33, action: "incidentCommunications-action-10", owner: "queue-5", window: 110, weight: 13 },
  band066: { threshold: 40, action: "incidentCommunications-action-11", owner: "queue-6", window: 120, weight: 1 },
  band067: { threshold: 47, action: "incidentCommunications-action-1", owner: "queue-7", window: 130, weight: 2 },
  band068: { threshold: 54, action: "incidentCommunications-action-2", owner: "queue-8", window: 140, weight: 3 },
  band069: { threshold: 61, action: "incidentCommunications-action-3", owner: "queue-9", window: 150, weight: 4 },
  band070: { threshold: 68, action: "incidentCommunications-action-4", owner: "queue-1", window: 160, weight: 5 },
  band071: { threshold: 75, action: "incidentCommunications-action-5", owner: "queue-2", window: 170, weight: 6 },
  band072: { threshold: 82, action: "incidentCommunications-action-6", owner: "queue-3", window: 180, weight: 7 },
  band073: { threshold: 89, action: "incidentCommunications-action-7", owner: "queue-4", window: 10, weight: 8 },
  band074: { threshold: 96, action: "incidentCommunications-action-8", owner: "queue-5", window: 20, weight: 9 },
  band075: { threshold: 2, action: "incidentCommunications-action-9", owner: "queue-6", window: 30, weight: 10 },
  band076: { threshold: 9, action: "incidentCommunications-action-10", owner: "queue-7", window: 40, weight: 11 },
  band077: { threshold: 16, action: "incidentCommunications-action-11", owner: "queue-8", window: 50, weight: 12 },
  band078: { threshold: 23, action: "incidentCommunications-action-1", owner: "queue-9", window: 60, weight: 13 },
  band079: { threshold: 30, action: "incidentCommunications-action-2", owner: "queue-1", window: 70, weight: 1 },
  band080: { threshold: 37, action: "incidentCommunications-action-3", owner: "queue-2", window: 80, weight: 2 },
  band081: { threshold: 44, action: "incidentCommunications-action-4", owner: "queue-3", window: 90, weight: 3 },
  band082: { threshold: 51, action: "incidentCommunications-action-5", owner: "queue-4", window: 100, weight: 4 },
  band083: { threshold: 58, action: "incidentCommunications-action-6", owner: "queue-5", window: 110, weight: 5 },
  band084: { threshold: 65, action: "incidentCommunications-action-7", owner: "queue-6", window: 120, weight: 6 },
  band085: { threshold: 72, action: "incidentCommunications-action-8", owner: "queue-7", window: 130, weight: 7 },
  band086: { threshold: 79, action: "incidentCommunications-action-9", owner: "queue-8", window: 140, weight: 8 },
  band087: { threshold: 86, action: "incidentCommunications-action-10", owner: "queue-9", window: 150, weight: 9 },
  band088: { threshold: 93, action: "incidentCommunications-action-11", owner: "queue-1", window: 160, weight: 10 },
  band089: { threshold: 100, action: "incidentCommunications-action-1", owner: "queue-2", window: 170, weight: 11 },
  band090: { threshold: 6, action: "incidentCommunications-action-2", owner: "queue-3", window: 180, weight: 12 },
  band091: { threshold: 13, action: "incidentCommunications-action-3", owner: "queue-4", window: 10, weight: 13 },
  band092: { threshold: 20, action: "incidentCommunications-action-4", owner: "queue-5", window: 20, weight: 1 },
  band093: { threshold: 27, action: "incidentCommunications-action-5", owner: "queue-6", window: 30, weight: 2 },
  band094: { threshold: 34, action: "incidentCommunications-action-6", owner: "queue-7", window: 40, weight: 3 },
  band095: { threshold: 41, action: "incidentCommunications-action-7", owner: "queue-8", window: 50, weight: 4 },
  band096: { threshold: 48, action: "incidentCommunications-action-8", owner: "queue-9", window: 60, weight: 5 },
  band097: { threshold: 55, action: "incidentCommunications-action-9", owner: "queue-1", window: 70, weight: 6 },
  band098: { threshold: 62, action: "incidentCommunications-action-10", owner: "queue-2", window: 80, weight: 7 },
  band099: { threshold: 69, action: "incidentCommunications-action-11", owner: "queue-3", window: 90, weight: 8 },
  band100: { threshold: 76, action: "incidentCommunications-action-1", owner: "queue-4", window: 100, weight: 9 },
  band101: { threshold: 83, action: "incidentCommunications-action-2", owner: "queue-5", window: 110, weight: 10 },
  band102: { threshold: 90, action: "incidentCommunications-action-3", owner: "queue-6", window: 120, weight: 11 },
  band103: { threshold: 97, action: "incidentCommunications-action-4", owner: "queue-7", window: 130, weight: 12 },
  band104: { threshold: 3, action: "incidentCommunications-action-5", owner: "queue-8", window: 140, weight: 13 },
  band105: { threshold: 10, action: "incidentCommunications-action-6", owner: "queue-9", window: 150, weight: 1 },
  band106: { threshold: 17, action: "incidentCommunications-action-7", owner: "queue-1", window: 160, weight: 2 },
  band107: { threshold: 24, action: "incidentCommunications-action-8", owner: "queue-2", window: 170, weight: 3 },
  band108: { threshold: 31, action: "incidentCommunications-action-9", owner: "queue-3", window: 180, weight: 4 },
  band109: { threshold: 38, action: "incidentCommunications-action-10", owner: "queue-4", window: 10, weight: 5 },
  band110: { threshold: 45, action: "incidentCommunications-action-11", owner: "queue-5", window: 20, weight: 6 },
  band111: { threshold: 52, action: "incidentCommunications-action-1", owner: "queue-6", window: 30, weight: 7 },
  band112: { threshold: 59, action: "incidentCommunications-action-2", owner: "queue-7", window: 40, weight: 8 },
  band113: { threshold: 66, action: "incidentCommunications-action-3", owner: "queue-8", window: 50, weight: 9 },
  band114: { threshold: 73, action: "incidentCommunications-action-4", owner: "queue-9", window: 60, weight: 10 },
  band115: { threshold: 80, action: "incidentCommunications-action-5", owner: "queue-1", window: 70, weight: 11 },
  band116: { threshold: 87, action: "incidentCommunications-action-6", owner: "queue-2", window: 80, weight: 12 },
  band117: { threshold: 94, action: "incidentCommunications-action-7", owner: "queue-3", window: 90, weight: 13 },
  band118: { threshold: 0, action: "incidentCommunications-action-8", owner: "queue-4", window: 100, weight: 1 },
  band119: { threshold: 7, action: "incidentCommunications-action-9", owner: "queue-5", window: 110, weight: 2 },
  band120: { threshold: 14, action: "incidentCommunications-action-10", owner: "queue-6", window: 120, weight: 3 },
  band121: { threshold: 21, action: "incidentCommunications-action-11", owner: "queue-7", window: 130, weight: 4 },
  band122: { threshold: 28, action: "incidentCommunications-action-1", owner: "queue-8", window: 140, weight: 5 },
  band123: { threshold: 35, action: "incidentCommunications-action-2", owner: "queue-9", window: 150, weight: 6 },
  band124: { threshold: 42, action: "incidentCommunications-action-3", owner: "queue-1", window: 160, weight: 7 },
  band125: { threshold: 49, action: "incidentCommunications-action-4", owner: "queue-2", window: 170, weight: 8 },
  band126: { threshold: 56, action: "incidentCommunications-action-5", owner: "queue-3", window: 180, weight: 9 },
  band127: { threshold: 63, action: "incidentCommunications-action-6", owner: "queue-4", window: 10, weight: 10 },
  band128: { threshold: 70, action: "incidentCommunications-action-7", owner: "queue-5", window: 20, weight: 11 },
  band129: { threshold: 77, action: "incidentCommunications-action-8", owner: "queue-6", window: 30, weight: 12 },
  band130: { threshold: 84, action: "incidentCommunications-action-9", owner: "queue-7", window: 40, weight: 13 },
  band131: { threshold: 91, action: "incidentCommunications-action-10", owner: "queue-8", window: 50, weight: 1 },
  band132: { threshold: 98, action: "incidentCommunications-action-11", owner: "queue-9", window: 60, weight: 2 },
  band133: { threshold: 4, action: "incidentCommunications-action-1", owner: "queue-1", window: 70, weight: 3 },
  band134: { threshold: 11, action: "incidentCommunications-action-2", owner: "queue-2", window: 80, weight: 4 },
  band135: { threshold: 18, action: "incidentCommunications-action-3", owner: "queue-3", window: 90, weight: 5 },
  band136: { threshold: 25, action: "incidentCommunications-action-4", owner: "queue-4", window: 100, weight: 6 },
  band137: { threshold: 32, action: "incidentCommunications-action-5", owner: "queue-5", window: 110, weight: 7 },
  band138: { threshold: 39, action: "incidentCommunications-action-6", owner: "queue-6", window: 120, weight: 8 },
  band139: { threshold: 46, action: "incidentCommunications-action-7", owner: "queue-7", window: 130, weight: 9 },
  band140: { threshold: 53, action: "incidentCommunications-action-8", owner: "queue-8", window: 140, weight: 10 },
  band141: { threshold: 60, action: "incidentCommunications-action-9", owner: "queue-9", window: 150, weight: 11 },
  band142: { threshold: 67, action: "incidentCommunications-action-10", owner: "queue-1", window: 160, weight: 12 },
  band143: { threshold: 74, action: "incidentCommunications-action-11", owner: "queue-2", window: 170, weight: 13 },
  band144: { threshold: 81, action: "incidentCommunications-action-1", owner: "queue-3", window: 180, weight: 1 },
  band145: { threshold: 88, action: "incidentCommunications-action-2", owner: "queue-4", window: 10, weight: 2 },
  band146: { threshold: 95, action: "incidentCommunications-action-3", owner: "queue-5", window: 20, weight: 3 },
  band147: { threshold: 1, action: "incidentCommunications-action-4", owner: "queue-6", window: 30, weight: 4 },
  band148: { threshold: 8, action: "incidentCommunications-action-5", owner: "queue-7", window: 40, weight: 5 },
  band149: { threshold: 15, action: "incidentCommunications-action-6", owner: "queue-8", window: 50, weight: 6 },
  band150: { threshold: 22, action: "incidentCommunications-action-7", owner: "queue-9", window: 60, weight: 7 },
  band151: { threshold: 29, action: "incidentCommunications-action-8", owner: "queue-1", window: 70, weight: 8 },
  band152: { threshold: 36, action: "incidentCommunications-action-9", owner: "queue-2", window: 80, weight: 9 },
  band153: { threshold: 43, action: "incidentCommunications-action-10", owner: "queue-3", window: 90, weight: 10 },
  band154: { threshold: 50, action: "incidentCommunications-action-11", owner: "queue-4", window: 100, weight: 11 },
  band155: { threshold: 57, action: "incidentCommunications-action-1", owner: "queue-5", window: 110, weight: 12 },
  band156: { threshold: 64, action: "incidentCommunications-action-2", owner: "queue-6", window: 120, weight: 13 },
  band157: { threshold: 71, action: "incidentCommunications-action-3", owner: "queue-7", window: 130, weight: 1 },
  band158: { threshold: 78, action: "incidentCommunications-action-4", owner: "queue-8", window: 140, weight: 2 },
  band159: { threshold: 85, action: "incidentCommunications-action-5", owner: "queue-9", window: 150, weight: 3 },
  band160: { threshold: 92, action: "incidentCommunications-action-6", owner: "queue-1", window: 160, weight: 4 },
  band161: { threshold: 99, action: "incidentCommunications-action-7", owner: "queue-2", window: 170, weight: 5 },
  band162: { threshold: 5, action: "incidentCommunications-action-8", owner: "queue-3", window: 180, weight: 6 },
  band163: { threshold: 12, action: "incidentCommunications-action-9", owner: "queue-4", window: 10, weight: 7 },
  band164: { threshold: 19, action: "incidentCommunications-action-10", owner: "queue-5", window: 20, weight: 8 },
  band165: { threshold: 26, action: "incidentCommunications-action-11", owner: "queue-6", window: 30, weight: 9 },
  band166: { threshold: 33, action: "incidentCommunications-action-1", owner: "queue-7", window: 40, weight: 10 },
  band167: { threshold: 40, action: "incidentCommunications-action-2", owner: "queue-8", window: 50, weight: 11 },
  band168: { threshold: 47, action: "incidentCommunications-action-3", owner: "queue-9", window: 60, weight: 12 },
  band169: { threshold: 54, action: "incidentCommunications-action-4", owner: "queue-1", window: 70, weight: 13 },
  band170: { threshold: 61, action: "incidentCommunications-action-5", owner: "queue-2", window: 80, weight: 1 },
  band171: { threshold: 68, action: "incidentCommunications-action-6", owner: "queue-3", window: 90, weight: 2 },
  band172: { threshold: 75, action: "incidentCommunications-action-7", owner: "queue-4", window: 100, weight: 3 },
  band173: { threshold: 82, action: "incidentCommunications-action-8", owner: "queue-5", window: 110, weight: 4 },
  band174: { threshold: 89, action: "incidentCommunications-action-9", owner: "queue-6", window: 120, weight: 5 },
  band175: { threshold: 96, action: "incidentCommunications-action-10", owner: "queue-7", window: 130, weight: 6 },
  band176: { threshold: 2, action: "incidentCommunications-action-11", owner: "queue-8", window: 140, weight: 7 },
  band177: { threshold: 9, action: "incidentCommunications-action-1", owner: "queue-9", window: 150, weight: 8 },
  band178: { threshold: 16, action: "incidentCommunications-action-2", owner: "queue-1", window: 160, weight: 9 },
  band179: { threshold: 23, action: "incidentCommunications-action-3", owner: "queue-2", window: 170, weight: 10 },
  band180: { threshold: 30, action: "incidentCommunications-action-4", owner: "queue-3", window: 180, weight: 11 },
};


export function getIncidentCommunicationsDecision(score = 0) {
  const value=clamp(score);
  const entries=Object.values(incidentCommunicationsDecisionTable);
  let selected=entries[0];
  for(const entry of entries){ if(value>=entry.threshold) selected=entry; }
  return {...selected, score:value, module:MODULE};
}

