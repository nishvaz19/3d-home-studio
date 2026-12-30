from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':1300,'height':900}); errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)[:200])); g.on('console',lambda m:m.type=='error' and errs.append(m.text[:200])); g.on('dialog',lambda d:d.accept())
    g.goto('http://127.0.0.1:5173'); g.get_by_label('6-digit code').fill('246810'); g.get_by_role('button',name='Sign in').click(); g.get_by_label('New user name').fill('Smoke'); g.get_by_role('button',name='Add user').click(); g.wait_for_timeout(1000); g.get_by_label('Customer project').select_option(label='Smoke'); g.wait_for_timeout(6000)
    def step(name,fn):
        try: fn(); g.wait_for_timeout(800); print('ok',name)
        except Exception as e: print('FAIL',name,str(e)[:150])
    btn=lambda n:g.get_by_role('button',name=n,exact=True).first.click(timeout=5000)
    for n in ['Wardrobe','Ceiling fan','Save quote version','Undo','Redo','Save to server','Load from server']: step(n,lambda:btn(n))
    step('order',lambda:(g.get_by_label('Supplier').fill('Demo'),btn('Order')))
    step('drag to plan',lambda:g.get_by_role('button',name='Sofa',exact=True).drag_to(g.locator('main svg'),target_position={'x':300,'y':300}))
    g.screenshot(path='/tmp/plan.png')
    step('roof view',lambda:g.get_by_label('Cutaway walls').uncheck()); g.wait_for_timeout(3000)
    g.locator('.view').screenshot(path='/tmp/3d.png')
    step('first floor',lambda:g.locator('select').filter(has_text='Ground').select_option('1'))
    step('walk',lambda:g.get_by_label('Walk',exact=False).check())
    print('errors',len(errs),errs[:4]); b.close()
