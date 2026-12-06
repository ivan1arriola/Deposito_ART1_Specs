import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const defaultRoot = fileURLToPath(new URL('../', import.meta.url));
const roots = { conocimiento: 'conocimiento/fichas', 'as-is': 'as-is/fichas', 'to-be': 'to-be/fichas', validacion: 'validacion/registros' };
const readJson = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const stable = value => Array.isArray(value) ? value.map(stable) :
  value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(k => [k, stable(value[k])])) : value;
const json = value => JSON.stringify(stable(value), null, 2) + '\n';

// Deliberately restricted JSON Schema subset; unknown keywords fail closed.
export function validateSchema(value, schema, at = '$') {
  const errors = [];
  const allowed = new Set(['$schema','title','type','enum','pattern','minLength','properties','required','additionalProperties','items','uniqueItems']);
  for (const key of Object.keys(schema)) if (!allowed.has(key)) errors.push(at + ': palabra de esquema no soportada: ' + key);
  if (schema.type) {
    const actual = Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value;
    if (actual !== schema.type) return [...errors, at + ': tipo esperado ' + schema.type];
  }
  if (schema.enum && !schema.enum.some(v => JSON.stringify(v) === JSON.stringify(value))) errors.push(at + ': valor fuera del catálogo');
  if (typeof value === 'string') {
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) errors.push(at + ': patrón inválido');
    if (schema.minLength && value.trim().length < schema.minLength) errors.push(at + ': texto vacío');
  }
  if (Array.isArray(value)) {
    if (schema.uniqueItems && new Set(value.map(v => JSON.stringify(stable(v)))).size !== value.length) errors.push(at + ': elementos duplicados');
    if (schema.items) value.forEach((v,i) => errors.push(...validateSchema(v, schema.items, at + '[' + i + ']')));
  } else if (value && typeof value === 'object') {
    for (const key of schema.required ?? []) if (!Object.hasOwn(value,key)) errors.push(at + ': falta ' + key);
    for (const [key,v] of Object.entries(value)) {
      if (Object.hasOwn(schema.properties ?? {},key)) errors.push(...validateSchema(v,schema.properties[key],at+'.'+key));
      else if (schema.additionalProperties === false) errors.push(at + ': propiedad desconocida ' + key);
    }
  }
  return errors;
}
export function parseFicha(source) {
  const normalized = source.replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]+)$/.exec(normalized);
  if (!match) throw Error('Frontmatter JSON delimitado o cuerpo ausente');
  const meta = JSON.parse(match[1]);
  if (!/^#\s+\S/m.test(match[2])) throw Error('Falta título Markdown');
  return { meta, body: match[2] };
}
function walk(root) {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root,{withFileTypes:true}).sort((a,b)=>a.name.localeCompare(b.name)).flatMap(e => {
    const p = path.join(root,e.name);
    if (e.isSymbolicLink()) throw Error('Enlace simbólico no permitido: ' + p);
    return e.isDirectory() ? walk(p) : e.isFile() && e.name.endsWith('.md') ? [p] : [];
  });
}
export function inspect(root = defaultRoot) {
  const errors = [], fichas = new Map();
  const schema = readJson(path.join(root,'esquemas/ficha.schema.json'));
  for (const [capa,dir] of Object.entries(roots)) for (const file of walk(path.join(root,dir))) {
    const rel = path.relative(root,file).split(path.sep).join('/');
    try {
      const {meta} = parseFicha(fs.readFileSync(file,'utf8'));
      const invalid = validateSchema(meta,schema,rel);
      if (invalid.length) { errors.push(...invalid); continue; }
      if (meta.capa !== capa) errors.push(rel + ': capa no coincide con directorio');
      if (!meta.id.startsWith(meta.tipo + '-')) errors.push(rel + ': prefijo no coincide con tipo');
      if (fichas.has(meta.id)) { errors.push(rel + ': ID duplicado ' + meta.id); continue; }
      fichas.set(meta.id,{...meta,ruta:rel});
    } catch(e) { errors.push(rel + ': ' + e.message); }
  }
  const edges = [];
  for (const f of fichas.values()) {
    const prefix = f.id + ': ';
    for (const r of f.relaciones) {
      if (r.id === f.id || !fichas.has(r.id)) errors.push(prefix + 'relación inválida ' + r.id);
      edges.push({origen:f.id,destino:r.id,tipo:r.tipo});
    }
    for (const id of f.evidencias ?? []) {
      if (fichas.get(id)?.tipo !== 'EVI' || id === f.id) errors.push(prefix + 'evidencia inválida ' + id);
      edges.push({origen:f.id,destino:id,tipo:'evidencia'});
    }
    if (f.tipo === 'EVI' && (f.capa !== 'as-is' || f.visibilidad === 'cliente')) errors.push(prefix + 'evidencia debe ser AS-IS e interna o restringida');
    if (f.capa === 'as-is' && f.certeza === 'observada' && f.tipo !== 'EVI' && !f.evidencias?.length) errors.push(prefix + 'observación sin evidencia');
    if (f.capa === 'as-is' && f.estado === 'verificado' && f.certeza !== 'observada') errors.push(prefix + 'verificación sin observación');
    if (f.capa === 'to-be' && f.certeza !== 'propuesta') errors.push(prefix + 'TO-BE debe distinguirse de la observación');
    if (['aprobado','implementado','validado'].includes(f.estado)) {
      const a = f.aprobacion;
      if (!a || a.version !== f.version || fichas.get(a.decision)?.tipo !== 'DEC' ||
          !f.relaciones.some(r=>r.id===a.decision) || !fichas.get(a.decision)?.relaciones.some(r=>r.id===f.id && r.tipo==='aprueba')) {
        errors.push(prefix + 'falta aprobación vinculada a esta versión');
      }
      if (f.capa !== 'to-be') errors.push(prefix + 'aprobación funcional sólo en TO-BE');
    }
  }
  const invPath = path.join(root,'as-is/inventario/linea-base.json');
  let coverage = {estado:'sin-linea-base',total:null,documentados:null,verificados:null,porTipo:{},porModulo:{}};
  if (fs.existsSync(invPath)) {
    try {
      const inv = readJson(invPath);
      const problems = validateSchema(inv,readJson(path.join(root,'esquemas/inventario.schema.json')),'inventario');
      errors.push(...problems);
      if (!problems.length) {
        coverage = {estado:'linea-base',commit:inv.commit,total:0,documentados:0,verificados:0,excluidos:0,porTipo:{},porModulo:{}};
        const seen = new Set();
        for (const e of inv.elementos) {
          if (seen.has(e.id)) errors.push('Inventario: ID duplicado ' + e.id);
          seen.add(e.id);
          if (!e.id.startsWith(e.tipo+'-')) errors.push('Inventario: prefijo inválido '+e.id);
          if (e.estado === 'excluido') {
            coverage.excluidos++;
            if (!e.motivo?.trim()) errors.push('Inventario: exclusión sin motivo ' + e.id);
            continue;
          }
          const f=fichas.get(e.id);
          if (f && (f.tipo!==e.tipo || f.modulo!==e.modulo)) errors.push('Inventario: ficha no coincide ' + e.id);
          const documented=Boolean(f && f.capa==='as-is');
          const verified=documented && f.estado==='verificado' && f.certeza==='observada';
          for (const counter of [coverage,coverage.porTipo[e.tipo] ??= {total:0,documentados:0,verificados:0},coverage.porModulo[e.modulo] ??= {total:0,documentados:0,verificados:0}]) {
            counter.total++; counter.documentados+=Number(documented); counter.verificados+=Number(verified);
          }
        }
      }
    } catch(e) { errors.push('Inventario: '+e.message); }
  }
  return {errors,fichas,edges,coverage};
}
export function traverse(ids, edges, reverse=false) {
  const found=new Set(ids), queue=[...ids];
  while(queue.length) {
    const current=queue.shift();
    for(const e of edges) {
      const from=reverse?e.destino:e.origen,to=reverse?e.origen:e.destino;
      if(from===current&&!found.has(to)){found.add(to);queue.push(to);}
    }
  }
  return [...found].sort();
}
export function main(args,root=defaultRoot) {
  const [command,query]=args;
  const {errors,fichas,edges,coverage}=inspect(root);
  if(errors.length){console.error(errors.join('\n'));return 1;}
  const index=[...fichas.values()].sort((a,b)=>a.id.localeCompare(b.id));
  if(command==='validar'){console.log('Fichas válidas: '+index.length+'; cobertura: '+coverage.estado);return 0;}
  if(command==='generar'){
    const dir=path.join(root,'generado');fs.mkdirSync(dir,{recursive:true});
    for(const [name,value] of [['indice',index],['relaciones',edges],['cobertura',coverage]]) fs.writeFileSync(path.join(dir,name+'.json'),json(value));
    console.log('Índices generados');return 0;
  }
  if(command==='cobertura'){console.log(json(coverage));return 0;}
  if(command==='contexto'||command==='impacto'){
    if(!query){console.error('Indicar ID o módulo exacto');return 1;}
    const ids=index.filter(f=>f.id===query||f.modulo===query).map(f=>f.id);
    if(!ids.length){console.error('No se encontró '+query);return 1;}
    const found=traverse(ids,edges,command==='impacto');
    // Return paths and metadata, not raw restricted evidence or records.
    console.log(json({semillas:ids,fichas:found.map(id=>fichas.get(id)),relaciones:edges.filter(e=>found.includes(e.origen)&&found.includes(e.destino))}));return 0;
  }
  console.error('Comando desconocido');return 1;
}
if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{process.exitCode=main(process.argv.slice(2));}catch(e){console.error(e.message);process.exitCode=1;}
}
