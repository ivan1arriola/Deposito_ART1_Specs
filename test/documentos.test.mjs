import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {inspect,parseFicha,validateSchema,traverse,main} from '../scripts/documentos.mjs';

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
  fs.writeFileSync(path.join(dir,'linea-base.json'),JSON.stringify({commit:'a'.repeat(40),alcance:'prueba unitaria',elementos:[
    {id:'REG-0001',tipo:'REG',modulo:'prueba',localizacion:'test',estado:'incluido'},
    {id:'PAG-0002',tipo:'PAG',modulo:'prueba',localizacion:'test',estado:'incluido'},
    {id:'PAG-0003',tipo:'PAG',modulo:'prueba',localizacion:'test',estado:'excluido'}
  ]}));
  const r=inspect(root);assert.equal(r.coverage.total,2);assert.equal(r.coverage.documentados,1);assert.equal(r.coverage.verificados,0);assert.match(r.errors.join(' '),/exclusión sin motivo/);
});
