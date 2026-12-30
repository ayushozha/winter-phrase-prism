from playwright.sync_api import expect

def run(p,narrow,snap,out):
    q=p.locator
    def shot(n):
        p.evaluate("scrollTo(0,0)")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        snap("step"+str(n))
    expect(q("header strong")).to_have_text("Phrase Prism")
    expect(q('.hot')).to_have_text('5')
    shot(1)
    q('#change').click()
    expect(q('#headline')).to_contain_text('0.')
    shot(2)
    q('#refs').fill('4 | executive roles promotion\n3 | workplace promotion barriers')
    expect(q('#headline')).to_contain_text('3.')
    shot(3)
    q('#reset').click()
    expect(q('.hot')).to_have_text('5')
