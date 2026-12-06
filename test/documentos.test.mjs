import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {inspect,parseFicha,validateSchema,traverse,main,fingerprint} from '../scripts/documentos.mjs';

const repo=fileURLToPath(new URL('../',import.meta.url));
const meta={id:'REG-0001',titulo:'Prueba unitaria del validador',tipo:'REG',capa:'as-is',modulo:'prueba',version:'0.1.0',estado:'borrador',certeza:'no-verificada',visibilidad:'interna',relaciones:[]};
function fixture(t){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'spec-validator-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  fs.cpSync(path.join(repo,'esquemas'),path.join(root,'esquemas'),{recursive:true});
  return root;
}
function write(root,file,data){
  const p=path.join(root,file);fs.mkdirSync(path.dirname(p),{recursive:true});
  fs.writeFileSync(p,'---\n'+JSON.stringify(data)+'\n---\n# Prueba del validador\n');
}
test('frontmatter válido y rechazo de archivo sin cuerpo',()=>{
  assert.equal(parseFicha('---\n'+JSON.stringify(meta)+'\n---\n# Título\n').meta.id,meta.id);
  assert.throws(()=>parseFicha('# Sin metadatos'));
});
test('esquema falla ante campos ausentes o desconocidos',()=>{
  const schema={type:'object',required:['id'],properties:{id:{type:'string'}},additionalProperties:false};
  assert.equal(validateSchema({id:'a'},schema).length,0);
  assert.equal(validateSchema({otra:1},schema).length,2);
  assert.ok(validateSchema({}, {unsupported:true}).length);
});
test('sin línea base no se inventa cobertura',t=>{
  const r=inspect(fixture(t));assert.deepEqual(r.errors,[]);assert.equal(r.coverage.total,null);
});
test('ficha válida y generación de índice',t=>{
  const root=fixture(t);write(root,'as-is/fichas/a.md',meta);
  assert.deepEqual(inspect(root).errors,[]);assert.equal(main(['generar'],root),0);
  assert.ok(fs.existsSync(path.join(root,'generado/indice.json')));
});
test('rechaza IDs duplicados, relaciones rotas y prefijos erróneos',t=>{
  const root=fixture(t);write(root,'as-is/fichas/a.md',{...meta,relaciones:[{tipo:'usa',id:'CAL-0001'}]});
  write(root,'as-is/fichas/b.md',meta);write(root,'as-is/fichas/c.md',{...meta,id:'PAG-0002'});
  const errors=inspect(root).errors.join(' ');
  for(const msg of ['duplicado','relación inválida','prefijo'])assert.match(errors,new RegExp(msg));
});
test('observación y aprobación requieren trazabilidad',t=>{
  const root=fixture(t);write(root,'as-is/fichas/a.md',{...meta,certeza:'observada'});
  write(root,'to-be/fichas/b.md',{...meta,id:'REG-0002',capa:'to-be',certeza:'propuesta',estado:'aprobado'});
  const errors=inspect(root).errors.join(' ');assert.match(errors,/sin evidencia/);assert.match(errors,/falta aprobación/);
});
test('recorrido transitivo y reverso tolera ciclos',()=>{
  const edges=[{origen:'a',destino:'b'},{origen:'b',destino:'c'},{origen:'c',destino:'b'}];
  assert.deepEqual(traverse(['a'],edges),['a','b','c']);assert.deepEqual(traverse(['c'],edges,true),['a','b','c']);
});
test('inventario cuenta elementos pendientes y requiere motivo de exclusión',t=>{
  const root=fixture(t);write(root,'as-is/fichas/a.md',meta);
  const dir=path.join(root,'as-is/inventario');fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'linea-base.json'),JSON.stringify({commit:'a'.repeat(40),repositorio:'prueba/repositorio',estado:'en-construccion',alcance:'prueba unitaria',elementos:[
    {id:'REG-0001',tipo:'REG',modulo:'prueba',localizacion:'test',estado:'incluido'},
    {id:'PAG-0002',tipo:'PAG',modulo:'prueba',localizacion:'test',estado:'incluido'},
    {id:'PAG-0003',tipo:'PAG',modulo:'prueba',localizacion:'test',estado:'excluido'}
  ]}));
  const r=inspect(root);assert.equal(r.coverage.total,2);assert.equal(r.coverage.documentados,1);assert.equal(r.coverage.verificados,0);assert.match(r.errors.join(' '),/exclusión sin motivo/);
});

test('evidencia estructurada obligatoria y revisión independiente declarada',t=>{
  const root=fixture(t);
  write(root,'as-is/fichas/e.md',{...meta,id:'EVI-0001',tipo:'EVI',certeza:'observada'});
  write(root,'as-is/fichas/r.md',{...meta,certeza:'observada',estado:'verificado',evidencias:['EVI-0001']});
  assert.match(inspect(root).errors.join(' '),/sin fuente estructurada/);
  assert.match(inspect(root).errors.join(' '),/evidencias aún no verificadas/);
});
test('aprobación ligada a huella exacta y decisión aprobatoria',t=>{
  const root=fixture(t), body='# Prueba del validador\n';
  const req={...meta,id:'REQ-0001',tipo:'REQ',capa:'to-be',certeza:'propuesta',estado:'en-revision',relaciones:[]};
  const huella=fingerprint(req,body);
  const d={objetivo:req.id,version:req.version,huella,resultado:'aprobar',actor:'responsable-prueba',fecha:'2026-01-01',referencia:'acta-prueba',publicacion:'b'.repeat(40)};
  const approval={decision:'DEC-0001',version:req.version,huella,actor:d.actor,fecha:d.fecha};
  write(root,'validacion/registros/d.md',{...meta,id:'DEC-0001',tipo:'DEC',capa:'validacion',relaciones:[{tipo:'aprueba',id:req.id}],decision:d});
  const approved={...req,estado:'aprobado',aprobacion:approval};
  write(root,'to-be/fichas/r.md',approved);
  assert.deepEqual(inspect(root).errors,[]);
  write(root,'to-be/fichas/r.md',{...approved,titulo:'Cambio no aprobado'});
  assert.match(inspect(root).errors.join(' '),/huella/);
  write(root,'to-be/fichas/r.md',approved);
  fs.appendFileSync(path.join(root,'to-be/fichas/r.md'),'\nCambio del cuerpo');
  assert.match(inspect(root).errors.join(' '),/huella/);
});
test('inventario cerrado no oculta fichas ni acepta línea base vacía',t=>{
  const root=fixture(t);write(root,'as-is/fichas/a.md',meta);
  const dir=path.join(root,'as-is/inventario');fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'linea-base.json'),JSON.stringify({commit:'a'.repeat(40),repositorio:'prueba/repositorio',estado:'cerrado',alcance:'prueba unitaria',elementos:[]}));
  assert.match(inspect(root).errors.join(' '),/sin elementos incluidos/);
  assert.match(inspect(root).errors.join(' '),/sin inventariar/);
});
test('inventario rechaza verificación de otra línea base',t=>{
  const root=fixture(t);
  write(root,'as-is/fichas/e.md',{...meta,id:'EVI-0001',tipo:'EVI',certeza:'observada',estado:'verificado',fuente:{repositorio:'prueba/repositorio',commit:'b'.repeat(40),ruta:'prueba',localizador:'prueba',metodo:'codigo'}});
  write(root,'as-is/fichas/r.md',{...meta,estado:'verificado',certeza:'observada',evidencias:['EVI-0001']});
  const dir=path.join(root,'as-is/inventario');fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'linea-base.json'),JSON.stringify({commit:'a'.repeat(40),repositorio:'prueba/repositorio',estado:'en-construccion',alcance:'prueba unitaria',elementos:[{id:meta.id,tipo:meta.tipo,modulo:meta.modulo,localizacion:'test',estado:'incluido'}]}));
  assert.equal(inspect(root).coverage.verificados,0);
  assert.match(inspect(root).errors.join(' '),/sin evidencia de línea base/);
});

test('verificación independiente exige autores distintos y huella vigente',t=>{
  const root=fixture(t),body='# Prueba del validador\n';
  const evidence={...meta,id:'EVI-0001',tipo:'EVI',certeza:'observada',estado:'verificado',fuente:{repositorio:'prueba/repositorio',commit:'a'.repeat(40),ruta:'prueba',localizador:'prueba',metodo:'codigo'}};
  const rule={...meta,certeza:'observada',estado:'verificado',evidencias:['EVI-0001']};
  const reviewed=m=>({...m,revision:{autor:'autor-prueba',revisor:'revisor-prueba',fecha:'2026-01-01',huella:fingerprint(m,body),referencia:'revision-prueba',evidencias:(m.evidencias??[]).map(id=>({id,huella:fingerprint(evidence,body)}))}});
  write(root,'as-is/fichas/e.md',reviewed(evidence));
  write(root,'as-is/fichas/r.md',reviewed(rule));
  assert.deepEqual(inspect(root).errors,[]);
  const invalid=reviewed(rule);
  invalid.revision.revisor=' AUTOR-PRUEBA ';
  write(root,'as-is/fichas/r.md',invalid);
  assert.match(inspect(root).errors.join(' '),/falta revisión independiente/);
  write(root,'as-is/fichas/r.md',reviewed(rule));
  fs.appendFileSync(path.join(root,'as-is/fichas/r.md'),'\nCambio sin revisión');
  assert.match(inspect(root).errors.join(' '),/falta revisión independiente/);
});
test('revisión independiente no sustituye aprobación del cliente',t=>{
  const root=fixture(t);
  const req={...meta,id:'REQ-0001',tipo:'REQ',capa:'to-be',certeza:'propuesta',estado:'aprobado'};
  write(root,'to-be/fichas/r.md',{...req,revision:{autor:'autor',revisor:'revisor',fecha:'2026-01-01',huella:fingerprint(req,'# Prueba del validador\n'),referencia:'revision'}});
  assert.match(inspect(root).errors.join(' '),/falta aprobación/);
});

test('una evidencia modificada invalida la revisión dependiente aunque vuelva a verificarse',t=>{
  const root=fixture(t),body='# Prueba del validador\n';
  const e={...meta,id:'EVI-0001',tipo:'EVI',certeza:'observada',estado:'verificado',fuente:{repositorio:'prueba/repositorio',commit:'a'.repeat(40),ruta:'prueba',localizador:'prueba',metodo:'codigo'}};
  const r={...meta,certeza:'observada',estado:'verificado',evidencias:[e.id]};
  const review=(m,evidencias=[])=>({...m,revision:{autor:'autor',revisor:'revisor',fecha:'2026-01-01',huella:fingerprint(m,body),referencia:'revision',evidencias}});
  write(root,'as-is/fichas/e.md',review(e));
  write(root,'as-is/fichas/r.md',review(r,[{id:e.id,huella:fingerprint(e,body)}]));
  assert.deepEqual(inspect(root).errors,[]);
  write(root,'as-is/fichas/e.md',review({...e,titulo:'Evidencia corregida'}));
  assert.match(inspect(root).errors.join(' '),/huella de evidencia no vigente/);
});
test('inventario no contabiliza fichas retiradas ni admite fichas activas excluidas',t=>{
  const root=fixture(t),dir=path.join(root,'as-is/inventario');
  fs.mkdirSync(dir,{recursive:true});
  write(root,'as-is/fichas/r.md',{...meta,estado:'retirado'});
  const inv={commit:'a'.repeat(40),repositorio:'prueba/repositorio',estado:'en-construccion',alcance:'prueba unitaria',elementos:[{id:meta.id,tipo:meta.tipo,modulo:meta.modulo,localizacion:'prueba',estado:'incluido'}]};
  fs.writeFileSync(path.join(dir,'linea-base.json'),JSON.stringify(inv));
  assert.equal(inspect(root).coverage.documentados,0);
  write(root,'as-is/fichas/r.md',meta);
  inv.elementos[0].estado='excluido';inv.elementos[0].motivo='prueba de exclusión';
  fs.writeFileSync(path.join(dir,'linea-base.json'),JSON.stringify(inv));
  assert.match(inspect(root).errors.join(' '),/ficha activa para elemento excluido/);
});

test('las decisiones no aprobatorias son trazables y una relación aprueba no puede atribuir otra decisión', t => {
  const root = fixture(t);
  const body = '# Prueba del validador\n';
  const req = {...meta, id:'REQ-0001', tipo:'REQ', capa:'to-be', certeza:'propuesta', estado:'en-revision'};
  const otro = {...req, id:'REQ-0002'};
  const decision = {
    objetivo:req.id, version:req.version, huella:fingerprint(req,body),
    resultado:'solicitar-cambios', actor:'actor-prueba', fecha:'2026-01-01',
    referencia:'acta-prueba', publicacion:'b'.repeat(40)
  };
  const registro = {...meta, id:'DEC-0001', tipo:'DEC', capa:'validacion', decision};
  write(root,'to-be/fichas/r.md',req);
  write(root,'to-be/fichas/otro.md',otro);
  write(root,'validacion/registros/d.md',registro);

  assert.deepEqual(inspect(root).errors,[]);
  const salida = t.mock.method(console,'log',() => {});
  const ruta = path.join(root,'to-be/fichas/r.md');
  const contenido = fs.readFileSync(ruta,'utf8');
  assert.equal(main(['contexto',registro.id],root),0);
  assert.deepEqual(JSON.parse(salida.mock.calls[0].arguments[0]).fichas.map(f => f.id),[registro.id, req.id]);
  assert.equal(main(['impacto',req.id],root),0);
  assert.deepEqual(JSON.parse(salida.mock.calls[1].arguments[0]).fichas.map(f => f.id),[registro.id, req.id]);
  assert.equal(fs.readFileSync(ruta,'utf8'),contenido);

  write(root,'validacion/registros/d.md',{...registro,relaciones:[{tipo:'aprueba',id:req.id}]});
  const aprobacion = {decision:registro.id, version:req.version, huella:decision.huella, actor:decision.actor, fecha:decision.fecha};
  write(root,'to-be/fichas/r.md',{...req,estado:'aprobado',aprobacion});
  const rechazo = inspect(root).errors.join('\n');
  assert.match(rechazo,/relación aprueba fuera/);
  assert.match(rechazo,/falta aprobación/);

  const aprobatoria = {...registro,decision:{...decision,resultado:'aprobar'},relaciones:[{tipo:'aprueba',id:req.id}]};
  write(root,'validacion/registros/d.md',{...aprobatoria,relaciones:[...aprobatoria.relaciones,{tipo:'aprueba',id:otro.id}]});
  assert.match(inspect(root).errors.join('\n'),/relación aprueba fuera/);
  write(root,'validacion/registros/d.md',{...aprobatoria,estado:'retirado'});
  assert.match(inspect(root).errors.join('\n'),/falta aprobación/);
  write(root,'validacion/registros/d.md',aprobatoria);
  write(root,'to-be/fichas/otro.md',{...otro,relaciones:[{tipo:'aprueba',id:req.id}]});
  assert.match(inspect(root).errors.join('\n'),/relación aprueba fuera/);
});

test('una evidencia registra su propia fuente y vincula otras mediante relaciones', t => {
  const root = fixture(t);
  const fuente = {repositorio:'prueba/repositorio',commit:'a'.repeat(40),ruta:'prueba',localizador:'prueba',metodo:'codigo'};
  const evidencia = {...meta,id:'EVI-0001',tipo:'EVI',fuente};
  const segunda = {...evidencia,id:'EVI-0002'};
  write(root,'as-is/fichas/e.md',evidencia);
  write(root,'as-is/fichas/otra.md',{...segunda,evidencias:[evidencia.id]});
  assert.match(inspect(root).errors.join('\n'),/fuente directa/);
  write(root,'as-is/fichas/otra.md',{...segunda,relaciones:[{tipo:'depende-de',id:evidencia.id}]});
  assert.deepEqual(inspect(root).errors,[]);
});

test('cobertura exige evidencia del commit vigente y distingue fichas pendientes por estado', t => {
  const root = fixture(t);
  const dir = path.join(root,'as-is/inventario');
  fs.mkdirSync(dir,{recursive:true});
  const commit = 'a'.repeat(40);
  const repo = 'prueba/repositorio';
  const elemento = {id:meta.id,tipo:meta.tipo,modulo:meta.modulo,localizacion:'prueba',estado:'incluido'};
  const pendiente = {...elemento,id:'REG-0002'};
  const inventario = {commit,repositorio:repo,estado:'cerrado',alcance:'prueba',elementos:[elemento,pendiente]};
  const guardar = () => fs.writeFileSync(path.join(dir,'linea-base.json'),JSON.stringify(inventario));
  guardar();

  const body = '# Prueba del validador\n';
  const revisar = (ficha,evidencias=[]) => ({
    ...ficha,revision:{autor:'autor',revisor:'revisor',fecha:'2026-01-01',
      huella:fingerprint(ficha,body),referencia:'revision',evidencias}
  });
  const observada = {...meta,estado:'verificado',certeza:'observada'};
  const vigente = {...observada,id:'EVI-0001',tipo:'EVI',fuente:{repositorio:repo,commit,ruta:'prueba',localizador:'prueba',metodo:'codigo'}};
  const anterior = {...vigente,id:'EVI-0002',fuente:{...vigente.fuente,repositorio:'PRUEBA/Repositorio',commit:'b'.repeat(40)}};
  const escribirRegla = evidencias => write(root,'as-is/fichas/r.md',revisar(
    {...observada,evidencias:evidencias.map(e => e.id)},
    evidencias.map(e => ({id:e.id,huella:fingerprint(e,body)}))
  ));
  write(root,'as-is/fichas/e.md',revisar(vigente));
  write(root,'as-is/fichas/otra.md',revisar(anterior));
  escribirRegla([vigente,anterior]);
  assert.deepEqual(inspect(root).errors,['Inventario: verificación sin evidencia de línea base REG-0001']);

  escribirRegla([vigente]);
  const resultado = inspect(root);
  assert.deepEqual(resultado.errors,[]);
  assert.deepEqual(resultado.coverage.porEstado.verificado,{total:1,documentados:1,verificados:1});
  assert.deepEqual(resultado.coverage.porEstado['sin-ficha'],{total:1,documentados:0,verificados:0});

  write(root,'to-be/fichas/r.md',{...meta,id:pendiente.id,capa:'to-be',certeza:'propuesta'});
  assert.match(inspect(root).errors.join('\n'),/ficha no coincide REG-0002/);
  inventario.elementos.push({...elemento,id:vigente.id,tipo:'EVI'});
  guardar();
  assert.match(inspect(root).errors.join('\n'),/inventario\.elementos\[2\]/);
});
