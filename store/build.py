# -*- coding: utf-8 -*-
"""يبني صفحات البرامج من programs.json بنفس القالب."""
import html as H
import json, pathlib

AR = '٠١٢٣٤٥٦٧٨٩'
def w(s):
    """يحوّل الأرقام العربية-الهندية لأرقام عادية عشان السعر والمقاسات تترسم واضحة."""
    for i, d in enumerate(AR):
        s = s.replace(d, str(i))
    return s

ICONS = {
 'scissors': '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
 'play': '<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
 'image': '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',
 'layers': '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
 'music': '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 'wave': '<path d="M3 12h2l2-6 3 14 3-10 2 5 2-3h4"/>',
 'gauge': '<path d="M12 21a9 9 0 1 1 9-9"/><path d="M12 12l4-4"/><path d="M16 21h5v-5"/>',
 'activity': '<path d="M3 12h3.5l2.5-7 4 14 2.5-7H21"/>',
 'sliders': '<path d="M4 7h8M16 7h4M4 17h4M12 17h8"/><circle cx="14" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
 'cpu': '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
 'receipt': '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9.5 8h5M9.5 12h5"/>',
 'gamepad': '<path d="M7 7h10a5 5 0 0 1 4.9 6l-.7 3.2a3 3 0 0 1-5.1 1.4L14.5 16h-5l-1.6 1.6a3 3 0 0 1-5.1-1.4L2.1 13A5 5 0 0 1 7 7Z"/><path d="M8 10v4M6 12h4"/><circle cx="16" cy="11" r=".8"/><circle cx="18" cy="13.5" r=".8"/>',
 'record': '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="3.4"/>',
 'rocket': '<path d="M13.2 3.6c2.9.8 5.1 3 5.9 5.9-1.1 3.2-3.6 5.7-6.8 6.8l-2.1-2.1-2.1-2.1c1.1-3.2 3.6-5.7 6.8-6.8z"/><circle cx="14.7" cy="9.3" r="1.5"/><path d="M9.8 14.2 5.2 18.8"/><path d="M7.6 12l-3 .7.7-3"/>',
 'folder': '<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h3.3l2 2.2h7.7A2.5 2.5 0 0 1 21 10.7v6.8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z"/><path d="M3.4 10.8h17.2"/><path d="M9.6 15.4h4.8"/><path d="m12.6 13.2 2.2 2.2-2.2 2.2"/>',
 'sparkles': '<path d="M11 3.2 12.6 7.7 17 9.3l-4.4 1.6L11 15.4 9.4 10.9 5 9.3l4.4-1.6z"/><path d="M17.6 14.2l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
 'driver': '<rect x="3.5" y="3.5" width="11" height="11" rx="2.2"/><path d="M7 3.5v11M11 3.5v11M3.5 7h11M3.5 11h11"/><circle cx="16.4" cy="16.4" r="3.4"/><path d="m18.9 18.9 2.4 2.4"/>',
 'vault': '<rect x="4.2" y="10.2" width="15.6" height="9.6" rx="2.3"/><path d="M8 10.2V7.6a4 4 0 0 1 8 0v2.6"/><circle cx="12" cy="15" r="1.5"/>',
 'monitor': '<rect x="2.6" y="4" width="18.8" height="12.6" rx="2.4"/><path d="M8.6 20.6h6.8"/><path d="M12 16.6v4"/><path d="m7.6 12.4 2.4-3 2.2 2.4 1.7-2 2.5 2.8"/>',
 'thermometer': '<path d="M10 13.6V5a2 2 0 1 1 4 0v8.6a4 4 0 1 1-4 0Z"/><path d="M12 16.6v-3.2"/>',
}

HEAD = '''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — صندوق</title>
<meta name="description" content="{desc_meta}">
<meta property="og:title" content="{title} — صندوق">
<meta property="og:description" content="{tagline}">
<meta property="og:image" content="{hero_img}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3E%3Cdefs%3E%3ClinearGradient%20id='g'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3E%3Cstop%20offset='0'%20stop-color='#F2C68F'/%3E%3Cstop%20offset='1'%20stop-color='#C67F35'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width='64'%20height='64'%20rx='15'%20fill='url(#g)'/%3E%3Cg%20transform='scale(2.6667)'%20fill='none'%20stroke='#171310'%20stroke-width='1.9'%20stroke-linejoin='round'%3E%3Cpath%20d='M3.8%208.9%207.6%204.6h8.8l3.8%204.3'/%3E%3Crect%20x='4.4'%20y='10.4'%20width='15.2'%20height='9.6'%20rx='2.1'/%3E%3C/g%3E%3C/svg%3E">
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="style.css">
{head_extra}
</head>
<body>

<header class="site-head">
  <div class="wrap">
    <a class="brand" href="index.html">
      <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3.8 8.9 7.6 4.6h8.8l3.8 4.3"/><rect x="4.4" y="10.4" width="15.2" height="9.6" rx="2.1"/></g></svg></span>
      <span class="brand-text">
        <span class="brand-latin">SANDOUQ</span>
        <span class="brand-ar">صندوق</span>
      </span>
    </a>
    <button class="burger" id="burger" aria-label="القائمة" aria-expanded="false"><span></span></button>
    <nav class="nav" id="nav">
      <a href="index.html#programs" class="is-active">البرامج</a>
      <a href="index.html#how">إزاي بتشتري</a>
      <a href="checkout.html">الدفع</a>
      <a href="index.html#faq">أسئلة</a>
    </nav>
    <a class="head-cta" href="index.html#programs">شوف البرامج</a>
  </div>
</header>

<main>
  <div class="wrap">
    <div class="crumbs">
      <a href="index.html">الرئيسية</a> <span>/</span>
      <a href="index.html#programs">{category}</a> <span>/</span>
      <span>{title}</span>
    </div>
  </div>

  <section class="wrap prog-hero">
    <div>
      {brand}<div class="prog-title-row">
        <span class="prog-icon{icon_cls}" style="color:{color}">
          {icon_html}
        </span>
        <div>
          <h1>{title}</h1>
          <p class="tagline">{tagline}</p>
        </div>
      </div>

      <p class="prog-desc">{desc}</p>

      <div class="prog-tags">
        <span class="tag net net-{net_kind}">{net_label}</span>
        {tags}
      </div>
    </div>

    <aside class="buy-box">
      <div class="sub-badge">دفعة واحدة — مشمول</div>
      <div class="sub-title">دفعة واحدة بـ50 جنيه تفتح <b>الـ25 برنامج</b> — يعني البرنامج أقل من 2 جنيه</div>
      <div class="note">الكود بيتفعّل على جهاز واحد. وبعد ما تدفع مرة واحدة، بتنزّل اللي انت عايزه بس — مش لازم تحمّل كل البرامج.</div>
      <a class="btn btn-primary btn-block" href="checkout.html">افتح كل البرامج</a>
      <div class="buy-dl">التحميل بعد كود التفعيل على واتساب</div>
{screens_btn}
      <div class="buy-list">
        {buy_rows}
      </div>
    </aside>
  </section>

{screens_block}

{extra_block}

{video_block}
  <section class="wrap section" style="padding-top:20px">
    <div class="section-head">
      <div><h2>المميزات</h2><p>{features_note}</p></div>
    </div>
    <div class="feature-grid">
      {features}
    </div>
  </section>

  <section class="wrap section" style="padding-top:20px">
    <div class="section-head">
      <div><h2>التشغيل في خطوات</h2><p>{steps_note}</p></div>
    </div>
    <div class="steps {steps_class}">
      {steps}
    </div>
  </section>

  <section class="wrap section" style="padding-top:20px">
    <div class="section-head">
      <div><h2>متطلبات التشغيل</h2></div>
    </div>
    <table class="spec-table">
      <tbody>
        {specs}
      </tbody>
    </table>
  </section>

  <section class="wrap section" style="padding-top:10px">
    {runtime_block}
  </section>

  <section class="wrap section" style="padding-top:10px">
    <div class="callout">
      <h4>خد بالك قبل ما تشغّل</h4>
      <ul>
        {warnings}
      </ul>
    </div>
  </section>

{license_block}
  <section class="wrap section" style="padding-top:10px">
    <div class="pay-strip" style="justify-content:space-between">
      <div>
        <strong style="font-size:20px">{title} — مشمول بالدفعة الواحدة</strong>
        <p style="margin:6px 0 0;color:var(--muted);font-size:14.5px">الـ25 برنامج بـ50 جنيه — يعني البرنامج أقل من 2 جنيه. تدفع على المحفظة، تبعت سكرين التحويل، ويوصلك كود التفعيل ولينك التحميل على واتساب. لو مش شغال عندك، فلوسك ترجع.</p>
      </div>
      <a class="btn btn-primary" href="checkout.html">افتح كل البرامج</a>
    </div>
  </section>

</main>

<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="brand" href="index.html">
          <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3.8 8.9 7.6 4.6h8.8l3.8 4.3"/><rect x="4.4" y="10.4" width="15.2" height="9.6" rx="2.1"/></g></svg></span>
          <span class="brand-text">
            <span class="brand-latin">SANDOUQ</span>
            <span class="brand-ar">صندوق</span>
          </span>
        </a>
        <p><b data-progcount>22</b> برنامج بتشتغل على جهازك، من غير دفعات شهرية ومن غير رفع ملفاتك على أي سيرفر.</p>
      </div>
      <div class="foot-cols">
        <div class="foot-col">
          <h5>البرامج</h5>
          <a href="shorts-cutter.html">قطّاع الشورتس</a>
          <a href="laqta.html">لقطة</a>
          <a href="thumbs.html">مولّد الثامبنيلز</a>
          <a href="pc-check.html">فحص الجهاز</a>
          <a href="games-organizer.html">منظّم مكتبة الألعاب</a>
          <a href="perf-scan.html">فاحص الأداء والاختناق</a>
          <a href="cashier.html">كاشير محايد</a>
        </div>
        <div class="foot-col">
          <h5>المتجر</h5>
          <a href="checkout.html">الدفع والتفعيل</a>
          <a href="index.html#faq">أسئلة</a>
        </div>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© 2026 صندوق — كل الحقوق محفوظة.</span>
      <span>الخط: ثمانية — <a href="https://font.thmanyah.com/" target="_blank" rel="noopener">font.thmanyah.com</a></span>
    </div>
  </div>
</footer>

<div class="lightbox" id="lightbox"><img alt=""></div>
{body_extra}
<script src="app.js"></script>
</body>
</html>
'''

def _size_str(n, like):
    """حجم الملف من رقم واحد (size_bytes) بنفس صيغة العرض اللي في الصفحة."""
    if 'بايت' in like:
        return '{:,} بايت'.format(n)
    if 'ميجا' in like:
        return '%.1f ميجا' % (n / 1048576.0)
    return '%d كيلو' % round(n / 1024)

def page(p):
    buy_pairs = [list(r) for r in p['buy']]
    tags_list = list(p['tags'])
    sb = p.get('size_bytes')
    if sb:
        buy_pairs = [[a, _size_str(sb, b) if a == 'حجم الملف' else b] for a, b in buy_pairs]
        tags_list = [_size_str(sb, t) if ('كيلو' in t or 'بايت' in t) else t for t in tags_list]
    tags = '\n        '.join('<span class="tag">%s</span>' % t for t in tags_list)
    buy = '\n        '.join('<div><span>%s</span><b>%s</b></div>' % (a, b) for a, b in buy_pairs)
    def _shot(g):
        badge = '<span class="shot-badge">%s</span>' % g['badge'] if g.get('badge') else ''
        return ('<figure class="shot" data-full="%s" style="margin:0">\n'
                '        %s<img src="%s" alt="%s" loading="lazy">\n'
                '        <figcaption class="cap">%s</figcaption>\n'
                '      </figure>') % (g['img'], badge, g['img'], g['alt'], g['cap'])
    has_gal = bool(p.get('gallery'))
    gal = '\n      '.join(_shot(g) for g in p.get('gallery', []))
    vid = p.get('video')
    video_block = ''
    if vid:
        video_block = ('''
  <section class="wrap section" id="video" style="padding-top:20px">
    <div class="section-head">
      <div><h2>فيديو من البرنامج</h2><p>%s</p></div>
    </div>
    <div class="video-frame" data-src="%s" data-poster="%s">
      <img src="%s" alt="%s" loading="lazy">
      <button class="video-play" type="button" aria-label="شغّل الفيديو">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
      </button>
    </div>
    <p class="video-cap">فيديو من البرنامج شغال</p>
  </section>
''') % (vid.get('note', 'فيديو قصير للبرنامج وهو شغال، من غير صوت.'),
         vid['mp4'], vid.get('poster', p['gallery'][0]['img']),
         vid.get('poster', p['gallery'][0]['img']),
         'فيديو من البرنامج شغال')
    if p.get('icon_img'):
        icon_cls = ' has-img'
        icon_html = '<img src="%s" alt="أيقونة %s" class="prog-icon-img">' % (p['icon_img'], p['title'])
    else:
        icon_cls = ''
        icon_html = ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" '
                     'stroke-linecap="round" stroke-linejoin="round">%s</svg>') % ICONS[p['icon']]
    feats = '\n      '.join(
        '<div class="feature">\n        <span class="tick">✓</span>\n'
        '        <div><h4>%s</h4><p>%s</p></div>\n      </div>' % (f[0], f[1]) for f in p['features'])
    steps = '\n      '.join(
        '<div class="step">\n        <span class="num">%d</span>\n'
        '        <h4>%s</h4>\n        <p>%s</p>\n      </div>' % (i + 1, s[0], s[1]) for i, s in enumerate(p['steps']))
    specs = '\n        '.join('<tr><th>%s</th><td>%s</td></tr>' % (a, b) for a, b in p['specs'] if a != 'السعر')
    warns = '\n        '.join('<li>%s</li>' % x for x in p['warnings'])
    # بلوك الزيب الكامل — كل البرامج + الرن تايم المشترك في زيب واحد
    DRIVE_ALL = 'https://drive.google.com/file/d/1EPTm3aTpKUfA-lEZq6okIPNmdYAtsbCI/view'
    runtime_block = (
        '<div class="runtime-box">\n'
        '      <div class="runtime-txt">\n'
        '        <strong>زيب واحد فيه الـ25 برنامج + الرن تايم</strong>\n'
        '        <span>نزّل الزيب الكامل مرة واحدة (13.7 ميجا)، فكّه، ودوس run.bat على أي برنامج. مفيش تثبيت بايثون ولا أي تحميل تاني.</span>\n'
        '      </div>\n'
        '      <a class="btn btn-ghost runtime-btn" href="%s" target="_blank" rel="noopener">نزّل الزيب الكامل</a>\n'
        '    </div>' % DRIVE_ALL)
    bundled_block = '' if not p.get('bundled_runtime') else (
        '<div class="runtime-box">\n'
        '      <div class="runtime-txt">\n'
        '        <strong>الزيب شايل كل حاجة جواه</strong>\n'
        '        <span>فكّ الزيب ودوس run.bat. مفيش تثبيت بايثون، ومفيش أي تحميل تاني.</span>\n'
        '      </div>\n'
        '    </div>')

    pay_note = ('<p class="pay-note" style="margin:14px 0 0;padding:12px 14px;border-radius:12px;'
                'background:rgba(232,164,92,.10);border:1px solid rgba(232,164,92,.35);'
                'font-size:14px;line-height:1.7">'
                'الكود بيتبعتلك على واتساب بعد الدفع، بتلزقه مرة واحدة.</p>')
    bf = p.get('brand_file')
    brand_block = '' if not bf else (pathlib.Path(bf).read_text(encoding='utf-8').strip() + '\n      ')
    lic = p.get('license')
    license_block = '' if not lic else (
        '<section class="wrap section" id="license" style="padding-top:10px">\n'
        '    <div class="section-head">\n'
        '      <div><h2>تراخيص المكتبات</h2><p>%s</p></div>\n'
        '    </div>\n'
        '    <pre class="license-box" dir="ltr">%s</pre>\n'
        '  </section>' % (lic['note'], H.escape(lic['text'])))
    out = HEAD.format(
        title=p['title'], tagline=p['tagline'], desc_meta=p['desc_meta'],
        hero_img=(p.get('hero') or (p['gallery'][0]['img'] if p.get('gallery') else 'icon-'+p['slug']+'.png')),
        category=p['category'],
        head_extra=p.get('head_extra', ''),
        extra_block=(pathlib.Path(p['extra_file']).read_text(encoding='utf-8') if p.get('extra_file') else ''),
        body_extra=p.get('body_extra', ''),
        color=p['color'], icon=ICONS[p['icon']], desc=p['desc'],
        icon_cls=icon_cls, icon_html=icon_html,
        tags=tags, buy_rows=buy, slug=p['slug'], gallery=gal, video_block=video_block,
        screens_block=((
            '  <section class="wrap section" id="screens" style="padding-top:10px">\n'
            '    <div class="section-head">\n'
            '      <div><h2>من جوه البرنامج</h2><p>%s</p></div>\n'
            '    </div>\n'
            '    <div class="gallery">\n      %s\n    </div>\n'
            '  </section>\n') % (p.get('gallery_note', 'صور حقيقية من الشاشة، مش موك أب.'), gal)) if has_gal else '',
        screens_btn=((lambda sb: '      <a class="btn btn-ghost btn-block" href="%s" style="margin-top:10px">%s</a>' % (sb[0], sb[1]))(p['screens_btn'])
                    if p.get('screens_btn') else
                    ('      <a class="btn btn-ghost btn-block" href="#screens" style="margin-top:10px">شوف صور الشاشة</a>' if has_gal else '')),
        gallery_note=p.get('gallery_note', 'صور حقيقية من الشاشة، مش موك أب.'),
        features_note=p.get('features_note', 'كل حاجة بتحصل على جهازك.'),
        features=feats, steps=steps,
        steps_note=p.get('steps_note', ''),
        steps_class='steps-4' if len(p['steps']) == 4 else '',
        specs=specs, warnings=warns, runtime_block=runtime_block + bundled_block + pay_note, has_gal=has_gal,
        net_kind=p['net'][0], net_label=p['net'][1], license_block=license_block,
        brand=brand_block)
    return w(out)

if __name__ == '__main__':
    data = json.load(open('programs.json', encoding='utf-8'))
    for p in data:
        if p.get('draft') and '--drafts' not in __import__('sys').argv:
            print('skip (draft)', p['slug'])
            continue
        pathlib.Path(p['slug'] + '.html').write_text(page(p), encoding='utf-8')
        print('wrote', p['slug'] + '.html')
