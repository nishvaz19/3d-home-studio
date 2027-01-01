import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('../src/components/2d/Drafter.jsx',import.meta.url),'utf8')
const readme=await readFile(new URL('../README.md',import.meta.url),'utf8')

test('Mini-Drafter exposes coordinated plan, elevation and section drawing modes',()=>{
  for(const value of ['value="plan"','value="elevation"','value="section"','orthographicSvg']) assert.ok(source.includes(value),`missing ${value}`)
})
test('Elevation and section projections use shared wall and opening geometry',()=>{
  for(const value of ['h.walls','h.openings.filter(o=>o.wall===w.id)','o.sill+o.height','sectionPosition']) assert.ok(source.includes(value),`missing geometry projection ${value}`)
})
test('Floor plan carries the editable A-A section marker and exports a title block',()=>{
  assert.match(source,/Section cut marker/)
  assert.match(source,/ARCHITECTURAL SET/)
  assert.match(source,/SCALE 1:/)
})
test('README explains coordinated elevations, sections and print workflow',()=>{
  assert.match(readme,/north\/south\/east\/west exterior elevations/)
  assert.match(readme,/building cross-sections/)
  assert.match(readme,/per-view vector SVG export/)
})

test('Mini-Drafter adds independent notes, editable sheet setup, schedules and coordinated print set',()=>{
 for(const value of ['home.drafter?.annotations','updateAnnotation','onBlur={()=>edit','orientation','exportSchedule','exportMepSchedule','home-redesign-rfq-by-trade.csv','printDrawingSet','home-door-window-wall-schedule.csv','routePoints']) assert.ok(source.includes(value),`missing ${value}`)
})
test('model-integrity checks are visible in the drafting workspace',()=>{
 assert.match(source,/Model coordination checks/)
 assert.match(source,/auditHome\(home\)/)
})

test('named project revisions and estimate comparison are exposed in the workspace',()=>{
 for(const value of ['saveRevision','restoreSelectedRevision','compareRevision','Named revisions & alternatives']) assert.ok(source.includes(value),`missing ${value}`)
})

test('annotations can be repositioned by dragging in the plan and utility route schedules expose measured basis',()=>{
 for(const value of ['data-annotation-id','beginAnnotationDrag','finishAnnotationDrag','exportRouteSchedule','home-site-utility-route-schedule.csv','parseRoute','routeLength','addMepConnection','removeMepConnection','home-mep-point-and-connection-schedule.csv','mepConnections','exportHandover','home-project-handover.html','buildHandoverHtml']) assert.ok(source.includes(value),`missing ${value}`)
})
