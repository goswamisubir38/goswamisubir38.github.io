#!/usr/bin/env python3
import json
import re
from datetime import datetime

with open('data/posts.json', 'r') as f:
    data = json.load(f)

def slugify(text):
    return re.sub(r'[^\w\s-]', '', text.lower()).replace(' ', '-')

def process_content(content):
    html = ''
    paragraphs = content.split('\n\n')
    for para in paragraphs:
        para = para.strip()
        if not para:
            continue
        if para.startswith('## '):
            text = para.replace('## ', '')
            html += '<h2 id="{}">{}</h2>'.format(slugify(text), text)
        elif para.startswith('### '):
            html += '<h3>{}</h3>'.format(para.replace('### ', ''))
        elif para.startswith('- '):
            items = [l.replace('- ', '') for l in para.split('\n') if l.strip()]
            html += '<ul>' + ''.join(['<li>{}</li>'.format(process_inline(i)) for i in items]) + '</ul>'
        elif para[0].isdigit() and '. ' in para[:4]:
            items = [l for l in para.split('\n') if l.strip()]
            html += '<ol>' + ''.join(['<li>{}</li>'.format(process_inline(l)) for l in items]) + '</ol>'
        else:
            html += '<p>{}</p>'.format(process_inline(para))
    return html

def process_inline(text):
    text = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', text)
    text = re.sub(r'\*(.+?)\*', r'<em>\1</em>', text)
    return text

def get_icon(cat):
    icons = {'AI Marketing': '🤖', 'Revenue Systems': '📊', 'B2B Strategy': '🏢', 'Brand Strategy': '🎯', 'Marketing Leadership': '👔', 'Traditional Marketing': '📺'}
    return icons.get(cat, '📝')

def fmt_date(d):
    return datetime.strptime(d, '%Y-%m-%d').strftime('%b %d, %Y')

CSS = '''<style>
:root{--post-accent:#FF4D00;--post-accent-soft:#FFF4F0;--post-dark:#1A1A1A;--post-gray:#6B6B6B;--post-gray-light:#E5E5E5;--post-radius:16px;--post-shadow:0 4px 24px rgba(0,0,0,0.06);--post-shadow-hover:0 12px 48px rgba(0,0,0,0.12);--font-serif:'Cormorant Garamond',Georgia,serif;--font-sans:'Inter',-apple-system,sans-serif}
.reading-progress{position:fixed;top:0;left:0;width:0%;height:4px;background:linear-gradient(90deg,#FF4D00,#FF8C42);z-index:9999;transition:width .1s}
.post-hero{min-height:70vh;display:flex;align-items:center;justify-content:center;padding:4rem 1.5rem;background:linear-gradient(180deg,#FFF 0%,#FAFAFA 100%);position:relative;overflow:hidden}
.post-hero::before{content:'';position:absolute;top:-50%;right:-20%;width:60%;height:200%;background:radial-gradient(ellipse,#FFF4F0 0%,transparent 70%);opacity:.6}
.post-hero__content{max-width:800px;text-align:center;position:relative;z-index:1}
.post-hero__category{display:inline-flex;align-items:center;gap:.5rem;padding:.5rem 1.5rem;background:var(--post-dark);color:#fff;border-radius:100px;font-size:.75rem;font-weight:600;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:1.5rem}
.post-hero__category span{width:6px;height:6px;background:var(--post-accent);border-radius:50%}
.post-hero__title{font-family:var(--font-serif);font-size:clamp(2.5rem,6vw,4rem);font-weight:600;line-height:1.15;color:var(--post-dark);margin-bottom:1.5rem;letter-spacing:-.02em}
.post-hero__excerpt{font-size:1.25rem;color:var(--post-gray);line-height:1.7;max-width:600px;margin:0 auto 2rem}
.post-hero__meta{display:flex;align-items:center;justify-content:center;gap:2rem;flex-wrap:wrap}
.post-hero__author{display:flex;align-items:center;gap:1rem}
.post-hero__author img{width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid #fff;box-shadow:var(--post-shadow)}
.post-hero__author-info h4{font-size:.9375rem;margin-bottom:2px}
.post-hero__author-info span{font-size:.8125rem;color:var(--post-gray)}
.post-hero__stats{display:flex;gap:1.5rem;padding-left:2rem;border-left:1px solid var(--post-gray-light)}
.post-hero__stat-value{font-size:1.125rem;font-weight:600;color:var(--post-dark)}
.post-hero__stat-label{font-size:.6875rem;color:var(--post-gray);text-transform:uppercase}
.share-floating{position:fixed;left:1.5rem;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:.5rem;z-index:100}
@media(max-width:1200px){.share-floating{display:none}}
.share-floating a{width:44px;height:44px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:var(--post-shadow);transition:all .3s;color:var(--post-gray);font-size:1rem;text-decoration:none}
.share-floating a:hover{transform:scale(1.1);box-shadow:var(--post-shadow-hover);color:var(--post-accent)}
.article-container{max-width:720px;margin:0 auto;padding:3rem 1.5rem}
.article-content{font-family:var(--font-serif);font-size:1.25rem;line-height:1.85;color:var(--post-dark)}
.article-content h2{font-family:var(--font-sans);font-size:1.75rem;font-weight:600;margin:3rem 0 1.5rem;color:var(--post-dark);position:relative;padding-left:1.5rem}
.article-content h2::before{content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);width:4px;height:100%;background:linear-gradient(180deg,#FF4D00,#FF8C42);border-radius:2px}
.article-content h3{font-family:var(--font-sans);font-size:1.375rem;font-weight:600;margin:2rem 0 1rem;color:var(--post-dark)}
.article-content p{margin-bottom:1.5rem}
.article-content p:first-of-type::first-letter{float:left;font-family:var(--font-serif);font-size:4.5rem;line-height:.8;padding-right:1rem;padding-top:.5rem;color:var(--post-accent);font-weight:600}
.article-content strong{color:var(--post-dark);font-weight:600}
.article-content ul,.article-content ol{margin:1.5rem 0;padding-left:1.5rem}
.article-content li{margin-bottom:.75rem;position:relative}
.article-content ul li::before{content:'';position:absolute;left:-1.5rem;top:.75em;width:8px;height:8px;background:var(--post-accent);border-radius:50%}
.article-content ol{counter-reset:list-counter}
.article-content ol li{counter-increment:list-counter;padding-left:.5rem}
.article-content ol li::before{content:counter(list-counter);position:absolute;left:-2rem;top:0;width:28px;height:28px;background:var(--post-dark);color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--font-sans);font-size:.8125rem;font-weight:600}
.author-card{margin:3rem 0;background:#fff;border-radius:var(--post-radius);padding:2rem;box-shadow:var(--post-shadow);display:flex;gap:1.5rem;align-items:flex-start}
@media(max-width:640px){.author-card{flex-direction:column;align-items:center;text-align:center}}
.author-card__avatar{width:100px;height:100px;border-radius:50%;object-fit:cover;flex-shrink:0}
.author-card__name{font-family:var(--font-sans);font-size:1.25rem;font-weight:600;margin-bottom:.5rem}
.author-card__role{font-size:.875rem;color:var(--post-accent);font-weight:500;margin-bottom:1rem}
.author-card__bio{font-size:.9375rem;color:var(--post-gray);line-height:1.7;margin-bottom:1rem}
.author-card__links{display:flex;gap:.5rem}
.author-card__links a{width:36px;height:36px;background:#FAFAFA;border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--post-gray);text-decoration:none;transition:all .2s}
.author-card__links a:hover{background:var(--post-dark);color:#fff}
.faq-section{margin:3rem 0}
.faq-section__title{font-family:var(--font-sans);font-size:1.5rem;font-weight:600;margin-bottom:1.5rem;display:flex;align-items:center;gap:1rem}
.faq-section__title::before{content:'?';width:40px;height:40px;background:var(--post-accent);color:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.25rem;font-weight:700}
.faq-item{background:#fff;border-radius:var(--post-radius);margin-bottom:1rem;box-shadow:var(--post-shadow);overflow:hidden}
.faq-item__question{padding:1.5rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-family:var(--font-sans);font-weight:600;font-size:1rem}
.faq-item__icon{width:24px;height:24px;position:relative;flex-shrink:0}
.faq-item__icon::before,.faq-item__icon::after{content:'';position:absolute;background:var(--post-dark);transition:transform .3s}
.faq-item__icon::before{width:100%;height:2px;top:50%;left:0;transform:translateY(-50%)}
.faq-item__icon::after{width:2px;height:100%;left:50%;top:0;transform:translateX(-50%)}
.faq-item.active .faq-item__icon::after{transform:translateX(-50%) rotate(90deg)}
.faq-item__answer{max-height:0;overflow:hidden;transition:max-height .3s}
.faq-item.active .faq-item__answer{max-height:500px}
.faq-item__answer-content{padding:0 1.5rem 1.5rem;color:var(--post-gray);line-height:1.7}
.post-tags{display:flex;flex-wrap:wrap;gap:.5rem;margin:3rem 0;padding-top:2rem;border-top:1px solid var(--post-gray-light)}
.post-tags a{padding:.5rem 1rem;background:#FAFAFA;border:1px solid var(--post-gray-light);border-radius:100px;font-size:.8125rem;color:var(--post-gray);transition:all .2s;text-decoration:none}
.post-tags a:hover{background:var(--post-dark);color:#fff;border-color:var(--post-dark)}
.share-bottom{margin:3rem 0;padding:1.5rem;background:#FAFAFA;border-radius:var(--post-radius);text-align:center}
.share-bottom__title{font-family:var(--font-sans);font-size:1.125rem;font-weight:600;margin-bottom:1rem}
.share-bottom__buttons{display:flex;justify-content:center;gap:1rem;flex-wrap:wrap}
.share-bottom__btn{display:flex;align-items:center;gap:.5rem;padding:.75rem 1.5rem;border-radius:100px;font-size:.875rem;font-weight:500;transition:all .2s;text-decoration:none}
.share-bottom__btn--linkedin{background:#0077B5;color:#fff}
.share-bottom__btn--twitter{background:#1DA1F2;color:#fff}
.share-bottom__btn--copy{background:var(--post-dark);color:#fff;cursor:pointer;border:none}
.share-bottom__btn:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,0.15)}
.related-posts{margin:3rem 0;padding-top:3rem;border-top:1px solid var(--post-gray-light)}
.related-posts__title{font-family:var(--font-sans);font-size:1.5rem;font-weight:600;margin-bottom:1.5rem}
.related-posts__grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem}
@media(max-width:640px){.related-posts__grid{grid-template-columns:1fr}}
.related-card{background:#fff;border-radius:var(--post-radius);overflow:hidden;box-shadow:var(--post-shadow);transition:all .3s}
.related-card:hover{transform:translateY(-4px);box-shadow:var(--post-shadow-hover)}
.related-card__image{height:160px;background:linear-gradient(135deg,#FFF4F0 0%,#FFE5D9 100%);display:flex;align-items:center;justify-content:center;font-size:3rem}
.related-card__content{padding:1.5rem}
.related-card__category{font-size:.75rem;color:var(--post-accent);font-weight:600;text-transform:uppercase;letter-spacing:.5px;margin-bottom:.5rem}
.related-card__title{font-family:var(--font-sans);font-size:1.0625rem;font-weight:600;line-height:1.4;margin-bottom:.75rem}
.related-card__title a{color:var(--post-dark);text-decoration:none}
.related-card__meta{font-size:.8125rem;color:var(--post-gray)}
.toc{position:sticky;top:100px;background:#fff;border-radius:var(--post-radius);padding:1.5rem;box-shadow:var(--post-shadow);margin-bottom:2rem}
.toc__title{font-family:var(--font-sans);font-size:.875rem;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--post-gray);margin-bottom:1rem}
.toc__list{list-style:none;padding:0;margin:0}
.toc__item{margin-bottom:.5rem}
.toc__link{font-size:.9375rem;color:var(--post-gray);text-decoration:none;display:block;padding:.5rem 0;border-left:2px solid transparent;padding-left:1rem;transition:all .2s}
.toc__link:hover,.toc__link.active{color:var(--post-dark);border-left-color:var(--post-accent)}
.header{background:rgba(255,255,255,0.95);backdrop-filter:blur(10px)}
.footer{background:var(--post-dark);color:#fff}
.footer__copyright{color:rgba(255,255,255,0.6)}
</style>'''

HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TITLE | Subir Goswami</title>
    <meta name="description" content="DESC">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="CANONICAL">
    <meta property="og:type" content="article">
    <meta property="og:locale" content="en_IN">
    <meta property="og:title" content="OG_TITLE">
    <meta property="og:description" content="DESC">
    <meta property="og:url" content="CANONICAL">
    <meta property="og:site_name" content="Subir Goswami">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="TITLE">
    <meta name="twitter:description" content="DESC">
    <meta name="geo.region" content="GEO_REGION">
    <meta name="geo.placename" content="GEO_PLACE">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../styles.css">
    SCHEMA
    CSS
</head>
<body>
    <div class="reading-progress" id="readingProgress"></div>
    <div class="share-floating">
        <a href="#" onclick="shareLinkedIn()" title="LinkedIn">in</a>
        <a href="#" onclick="shareTwitter()" title="Twitter">X</a>
        <a href="#" onclick="copyLink()" title="Copy">copy</a>
    </div>
    <header class="header">
        <nav class="nav">
            <a href="../index.html" class="nav__logo">Subir<span style="color:var(--post-accent)">.</span></a>
            <ul class="nav__menu">
                <li><a href="../index.html" class="nav__link">Home</a></li>
                <li><a href="../services.html" class="nav__link">Services</a></li>
                <li><a href="../about.html" class="nav__link">About</a></li>
                <li><a href="../case-studies.html" class="nav__link">Case Studies</a></li>
                <li><a href="../insights.html" class="nav__link active">Insights</a></li>
                <li class="nav__cta"><a href="../contact.html" class="btn btn--primary btn--small">Get In Touch</a></li>
            </ul>
        </nav>
    </header>
    <section class="post-hero">
        <div class="post-hero__content">
            <div class="post-hero__category"><span></span> <span>CATEGORY</span></div>
            <h1 class="post-hero__title">TITLE</h1>
            <p class="post-hero__excerpt">DESC</p>
            <div class="post-hero__meta">
                <div class="post-hero__author">
                    <img src="../images/profile.webp" alt="AUTHOR_NAME">
                    <div class="post-hero__author-info">
                        <h4>AUTHOR_NAME</h4>
                        <span>AUTHOR_CREDS</span>
                    </div>
                </div>
                <div class="post-hero__stats">
                    <div class="post-hero__stat"><div class="post-hero__stat-value">DATE</div><div class="post-hero__stat-label">Published</div></div>
                    <div class="post-hero__stat"><div class="post-hero__stat-value">READTIME</div><div class="post-hero__stat-label">Read Time</div></div>
                </div>
            </div>
        </div>
    </section>
    <div class="article-container">
        <nav class="toc" id="toc"><h3 class="toc__title">Contents</h3><ul class="toc__list">TOC</ul></nav>
        <article class="article-content">CONTENT</article>
        <div class="post-tags">TAGS</div>
        <section class="faq-section"><h2 class="faq-section__title">Frequently Asked Questions</h2>FAQ</section>
        <div class="author-card">
            <img src="../images/profile.webp" alt="AUTHOR_NAME" class="author-card__avatar">
            <div>
                <h3 class="author-card__name">AUTHOR_NAME</h3>
                <p class="author-card__role">AUTHOR_CREDS</p>
                <p class="author-card__bio">AUTHOR_BIO</p>
                <div class="author-card__links">
                    <a href="https://www.linkedin.com/in/subirgoswami" target="_blank">in</a>
                    <a href="https://twitter.com/subirgoswami" target="_blank">X</a>
                    <a href="mailto:subirgoswami2009@gmail.com">@</a>
                </div>
            </div>
        </div>
        <div class="share-bottom">
            <h3 class="share-bottom__title">Share this insight</h3>
            <div class="share-bottom__buttons">
                <a href="#" class="share-bottom__btn share-bottom__btn--linkedin" onclick="shareLinkedIn()">in Share</a>
                <a href="#" class="share-bottom__btn share-bottom__btn--twitter" onclick="shareTwitter()">Tweet</a>
                <a href="#" class="share-bottom__btn share-bottom__btn--copy" onclick="copyLink()">Copy Link</a>
            </div>
        </div>
        <section class="related-posts"><h2 class="related-posts__title">More Insights</h2><div class="related-posts__grid">RELATED</div></section>
    </div>
    <footer class="footer"><div class="container"><div class="footer__bottom"><p class="footer__copyright">© 2024 Subir Goswami. All rights reserved.</p></div></div></footer>
    <script src="../main.js"></script>
    <script>
        window.addEventListener('scroll',()=>{const s=document.body.scrollTop||document.documentElement.scrollTop;const h=document.documentElement.scrollHeight-document.documentElement.clientHeight;document.getElementById('readingProgress').style.width=(s/h*100)+'%'});
        function shareLinkedIn(){window.open('https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(window.location.href),'_blank','width=600,height=600')}
        function shareTwitter(){window.open('https://twitter.com/intent/tweet?url='+encodeURIComponent(window.location.href)+'&text='+encodeURIComponent(document.title),'_blank','width=600,height=400')}
        function copyLink(){navigator.clipboard.writeText(window.location.href);alert('Link copied!')}
        document.addEventListener('click',(e)=>{if(e.target.closest('.faq-item__question')){e.target.closest('.faq-item').classList.toggle('active')}})
    </script>
</body>
</html>'''

for post in data['posts']:
    if post['status'] != 'published':
        continue
    
    # Build TOC
    toc_items = ''.join(['<li class="toc__item"><a href="#{}" class="toc__link">{}</a></li>'.format(h['id'], h['text']) for h in post.get('content', {}).get('tableOfContents', [])])
    
    # Build tags
    tags_html = ''.join(['<a href="../insights.html">{}</a>'.format(t) for t in post.get('tags', [])])
    
    # Build FAQ
    faq_html = ''.join(['<div class="faq-item"><div class="faq-item__question">{}<span class="faq-item__icon"></span></div><div class="faq-item__answer"><div class="faq-item__answer-content">{}</div></div></div>'.format(f['question'], f['answer']) for f in post.get('faq', [])])
    
    # Build related
    related_posts = [p for p in data['posts'] if p['status'] == 'published' and p['slug'] != post['slug']][:2]
    related_html = ''.join(['<article class="related-card"><div class="related-card__image">{}</div><div class="related-card__content"><div class="related-card__category">{}</div><h3 class="related-card__title"><a href="{}.html">{}</a></h3><div class="related-card__meta">{} - {}</div></div></article>'.format(get_icon(rp['category']), rp['category'], rp['slug'], rp['title'], rp.get('content', {}).get('readTime', '5 min'), fmt_date(rp['date'])) for rp in related_posts])
    
    # Content
    content_html = process_content(post.get('content', {}).get('content', ''))
    
    # Author
    author = post.get('author', {})
    author_creds = ' - '.join(author.get('credentials', ['CMO']))
    
    # Schema
    schema_json = json.dumps(post.get('schema', {}).get('schemaData', {}))
    schema_html = '<script type="application/ld+json">{}</script>'.format(schema_json)
    
    # Build HTML
    html = HEAD
    html = html.replace('TITLE', post['title'])
    html = html.replace('DESC', post['excerpt'])
    html = html.replace('CANONICAL', post.get('permalink', ''))
    html = html.replace('OG_TITLE', post.get('openGraph', {}).get('title', post['title']))
    html = html.replace('GEO_REGION', post.get('geo', {}).get('region', 'IN'))
    html = html.replace('GEO_PLACE', post.get('geo', {}).get('placename', 'India'))
    html = html.replace('CATEGORY', post['category'])
    html = html.replace('DATE', fmt_date(post['date']))
    html = html.replace('READTIME', post.get('content', {}).get('readTime', '5 min read'))
    html = html.replace('AUTHOR_NAME', author.get('name', 'Subir Goswami'))
    html = html.replace('AUTHOR_CREDS', author_creds)
    html = html.replace('AUTHOR_BIO', author.get('bio', ''))
    html = html.replace('TOC', toc_items or '<li class="toc__item">No sections</li>')
    html = html.replace('CONTENT', content_html)
    html = html.replace('TAGS', tags_html)
    html = html.replace('FAQ', faq_html or '<p style="color:var(--post-gray)">No FAQ for this post.</p>')
    html = html.replace('RELATED', related_html)
    html = html.replace('SCHEMA', schema_html)
    html = html.replace('CSS', CSS)
    
    filepath = 'insights/{}.html'.format(post['slug'])
    with open(filepath, 'w') as f:
        f.write(html)
    print('Created: {}'.format(filepath))

print('\n✅ All blog posts generated!')
