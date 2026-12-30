import json,urllib.request
from playwright.sync_api import sync_playwright
U='http://127.0.0.1:5173'
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=br.new_page(viewport={'width':1300,'height':900},accept_downloads=True); errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)[:150])); g.on('dialog',lambda d:d.accept())
    g.goto(U); g.wait_for_function('window.__s&&window.__t',timeout=30000); g.wait_for_timeout(2000)
    ev=g.evaluate
    ev('window.__init=window.__s.getState().home')
    H=lambda:ev('window.__s.getState().home')
    def reset():
        ev('window.__s.setState({home:window.__init,past:[],future:[],selected:null,level:0,hidden:{},baseline:null})'); ev('scrollTo(0,0)'); g.wait_for_timeout(300)
    btn=lambda n:g.get_by_role('button',name=n,exact=True).first.click(timeout=4000)
    lab=lambda n:g.get_by_label(n,exact=False).first
    pt=lambda x,z:ev('([x,z])=>{const s=document.querySelector("main svg"),q=new DOMPoint(x,z).matrixTransform(s.getScreenCTM());return [q.x,q.y]}',[x,z])
    click=lambda x,z:g.mouse.click(*pt(x,z))
    def drag(a,b):
        g.mouse.move(*a); g.mouse.down(); g.wait_for_timeout(200); g.mouse.move(*b,steps=8); g.wait_for_timeout(200); g.mouse.up(); g.wait_for_timeout(300)
    p3=lambda x,y,z:ev('([x,y,z])=>{const t=window.__t,v=t.camera.position.clone().set(x,y,z).project(t.camera),r=t.gl.domElement.getBoundingClientRect();return [r.x+(v.x+1)/2*r.width,r.y+(1-v.y)/2*r.height]}',[x,y,z])
    item=lambda i:next(a for a in H()['items'] if a['id']==i)
    geo=lambda js:ev('async()=>{const G=await import("/src/utils/geometry.js");'+js+'}')
    shot=lambda:g.locator('.view canvas').screenshot()
    def changes(fn):
        a=shot(); fn(); g.wait_for_timeout(900); return a!=shot()
    def dl(n):
        with g.expect_download(timeout=8000) as d: btn(n)
        return open(d.value.path(),'rb').read()
    W='walls:[{id:"n",x1:0,z1:0,x2:6,z2:0}]'
    lv=lambda items,op='',ch='false':geo('return G.assess({%s,items:%s,openings:[%s]},%s).map(r=>r.level+" "+r.text).join("|")'%(W,items,op,ch))
    C={}
    def c(n): return lambda f:C.__setitem__(n,f)
    def wall(): btn('Wall'); click(1,7); click(4,7.3); click(4,8); btn('Select'); return H()['walls'][-2:]
    c(1)(lambda:(n:=len(H()['walls']), wall(), len(H()['walls'])==n+2)[-1])
    c(2)(lambda:(w:=wall(), all(a['x1']==a['x2'] or a['z1']==a['z2'] for a in w))[-1])
    c(3)(lambda:'12.00 m' in g.locator('main svg').text_content())
    def opening(tool,kind):
        n=len(H()['openings']); btn(tool); click(8,0); btn('Select'); return len(H()['openings'])==n+1 and H()['openings'][-1]['kind']==kind
    c(4)(lambda:opening('Door','door')); c(5)(lambda:opening('Window','window'))
    c(6)(lambda:ev('(()=>{let n=0;window.__t.scene.traverse(o=>{if(o.isMesh&&o.geometry.type==="BufferGeometry"&&o.geometry.attributes.position.count>36)n++});return n})()')>0)
    sel=lambda:ev('window.__s.setState({selected:"i3"})')
    c(7)(lambda:(sel(),btn('Delete'),not any(a['id']=='i3' for a in H()['items']))[-1])
    c(8)(lambda:(sel(),btn('Rotate'),item('i3')['rot']==90)[-1])
    c(9)(lambda:(sel(),btn('Delete'),btn('Undo'),len(H()['items'])==3)[-1])
    c(10)(lambda:(sel(),btn('Delete'),btn('Undo'),btn('Redo'),len(H()['items'])==2)[-1])
    def drop(target):
        g.get_by_role('button',name='Study Desk').drag_to(g.locator(target),target_position={'x':320,'y':330}); g.wait_for_timeout(500)
        return any(a['type']=='desk' for a in H()['items'])
    c(11)(lambda:drop('main svg')); c(12)(lambda:drop('.view'))
    c(13)(lambda:(drag(pt(8.5,5),pt(10,7)), abs(item('i3')['x']-10)<.3)[-1])
    c(14)(lambda:(drag(p3(8.5,.73,5),p3(9.5,0,7)), item('i3')['x']!=8.5 or item('i3')['z']!=5)[-1])
    c(15)(lambda:geo('return G.snapToWall({type:"sofa",x:2,z:.7,rot:90},[{x1:0,z1:0,x2:4,z2:0}]).z')==.55)
    pick=lambda k,v:g.locator('nav label').filter(has_text=k).locator('select').select_option(v)
    c(16)(lambda:changes(lambda:pick('finish','laterite'))); c(17)(lambda:changes(lambda:pick('floor','wood')))
    c(18)(lambda:changes(lambda:g.locator('input[type=range]').fill('17')))
    c(19)(lambda:ev('(()=>{let n=0;window.__t.scene.traverse(o=>{if(o.isDirectionalLight&&o.castShadow)n++});return n>0&&window.__t.gl.shadowMap.enabled})()'))
    c(20)(lambda:changes(lambda:lab('Cutaway').click())); 
    S='{id:1,type:"sofa",x:3,z:2,rot:0}'
    c(21)(lambda:'overlaps' in lv('[%s,{id:2,type:"sofa",x:3,z:2,rot:0}]'%S))
    c(22)(lambda:'into a wall' in lv('[{id:1,type:"sofa",x:3,z:0,rot:0}]'))
    c(23)(lambda:'clear in front' in lv('[%s,{id:2,type:"table",x:3,z:3.1,rot:0}]'%S))
    door='{id:"d",wall:"n",t:.5,kind:"door",width:%s,height:2.1}'
    c(24)(lambda:'wide' in lv('[]',door%.7)); c(25)(lambda:'doorway' in lv('[{id:1,type:"sofa",x:3,z:.5,rot:0}]',door%1))
    c(26)(lambda:'wide' not in lv('[]',door%.8) and 'wide' in lv('[]',door%.8,'true'))
    c(27)(lambda:geo('return G.bom({%s,items:[],openings:[{kind:"door",width:1,height:2}],finish:"lime",floor:"kota"},{}).find(r=>r.key==="masonry").qty'%W)==16)
    rates=lambda:g.wait_for_timeout(200)
    c(28)(lambda:(rates(),'total ₹0' not in g.locator('body').inner_text())[-1])
    c(29)(lambda:dl('Export CSV').startswith(b'Item,Unit'))
    c(30)(lambda:len(json.loads(dl('Save project'))['walls'])==6)
    def opened():
        g.locator('input[type=file]').set_input_files(files=[{'name':'a.json','mimeType':'application/json','buffer':b'{"walls":[],"items":[],"openings":[],"finish":"lime","floor":"kota"}'}]); g.wait_for_timeout(500); return H()['walls']==[]
    c(31)(opened); c(32)(lambda:dl('Save picture')[:4]==b'\x89PNG')
    floor=lambda v:g.locator('select').filter(has_text='Ground').select_option(v)
    def upper():
        floor('1'); btn('Wall'); click(1,1); click(5,1); btn('Select'); return H()['walls'][-1].get('level')==1
    c(33)(upper); c(34)(lambda:(floor('1'),g.locator('main svg line').count()==0)[-1])
    def roofed():
        if lab('Cutaway').is_checked(): lab('Cutaway').click()
        g.wait_for_timeout(500); r=changes(lambda:lab('Roof and verandah').click()); lab('Cutaway').click(); return r
    c(35)(roofed); c(36)(roofed)
    def walk():
        lab('Walk (').check(); g.wait_for_timeout(2000); a=ev('window.__t.camera.position.toArray()')
        g.keyboard.down('KeyW'); g.wait_for_timeout(1500); g.keyboard.up('KeyW'); b=ev('window.__t.camera.position.toArray()')
        lab('Walk (').uncheck(); g.wait_for_timeout(1500); return a!=b and abs(a[1]-1.6)<.01
    c(37)(walk)
    c(38)(lambda:geo('return G.blocked({%s,openings:[]},2,0)'%W))
    c(39)(lambda:urllib.request.urlopen(U+'/models/sofa.glb').read()[:4]==b'glTF')
    c(40)(lambda:(lab('Cutaway').click(),g.wait_for_timeout(700),ev('(()=>{let n=0;window.__t.scene.traverse(o=>{if(o.material&&o.material.map)n++});return n})()')>0,lab('Cutaway').click())[2])
    def existing():
        btn('Set as existing house'); ev('window.__s.getState().edit(h=>({...h,walls:[],openings:[],items:[]}))'); g.wait_for_timeout(700)
        r=changes(lambda:lab('Show existing').check()); lab('Show existing').uncheck(); return r
    c(41)(existing)
    c(42)(lambda:(btn('Save to server'),g.wait_for_timeout(500),ev('window.__s.getState().edit(h=>({...h,walls:[]}))'),btn('Load from server'),g.wait_for_timeout(700),len(H()['walls'])==6)[-1])
    c(43)(lambda:b'true' in urllib.request.urlopen(U+'/api/health').read())
    c(46)(lambda:(g.set_viewport_size({'width':390,'height':800}),g.wait_for_timeout(700),ev('document.documentElement.scrollWidth<=391'),g.set_viewport_size({'width':1300,'height':900}))[2])
    def material():
        sel(); g.locator('nav label').filter(has_text='Material').locator('select').select_option('metal'); g.wait_for_timeout(500)
        return item('i3')['mat']=='metal' and b'KHR_draco' in urllib.request.urlopen(U+'/models/table.glb').read()
    c(47)(material)
    c(48)(lambda:(btn('Power Socket'),g.wait_for_timeout(300),n:=g.locator('main svg text',has_text='Power socket').count(),lab('Electrical').click(),g.wait_for_timeout(300),n==1 and g.locator('main svg text',has_text='Power socket').count()==0)[-1])
    def crm():
        rates(); btn('Save quote version'); g.get_by_label('Supplier').fill('Demo'); btn('Order'); lab('Received').check(); b=H()['biz']; return len(b['quotes'])>=1 and b['orders'][0]['received']
    c(49)(crm); c(50)(lambda:(crm(),'Received: ₹0' not in g.locator('body').inner_text())[-1])
    bad=[]
    for n in sorted(C):
        reset()
        try: ok=C[n]()
        except Exception as e: ok=False; print(n,str(e).split('\n')[0][:120])
        if not ok: bad.append(n)
        g.set_viewport_size({'width':1300,'height':900})
    print('checked',len(C),'passed',len(C)-len(bad),'failed',bad,'errors',errs[:3]); br.close()
