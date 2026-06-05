/**
 * Post Page v2 - Stunning Blog Design
 */
class PostPage {
    constructor() {
        this.post = null;
        this.init();
    }

    async init() {
        const slug = this.getSlugFromURL();
        await this.loadPost(slug);
        if (this.post) {
            this.render();
            this.updateMeta();
            this.injectSchemas();
        } else {
            window.location.href = '../insights/post-not-found.html';
        }
    }

    getSlugFromURL() {
        return window.location.pathname.split('/').pop().replace('.html', '');
    }

    async loadPost(slug) {
        try {
            const response = await fetch('../data/posts.json');
            const data = await response.json();
            this.post = data.posts.find(p => p.slug === slug && p.status === 'published');
        } catch (error) {
            console.error('Failed to load post:', error);
        }
    }

    render() {
        const post = this.post;
        
        // Title & Meta
        document.title = `${post.title} | Subir Goswami`;
        document.getElementById('post-title').textContent = post.title;
        document.getElementById('post-excerpt').textContent = post.excerpt;
        document.getElementById('categoryName').textContent = post.category;
        document.getElementById('postDate').textContent = this.formatDate(post.date);
        document.getElementById('postReadTime').textContent = post.content?.readTime || '5 min read';
        
        // Author
        document.getElementById('authorName').textContent = post.author.name;
        document.getElementById('authorCredentials').textContent = post.author.credentials?.join(' • ') || 'CMO';
        document.getElementById('authorImage').src = post.author.image;
        
        // Author Card
        document.getElementById('authorCardName').textContent = post.author.name;
        document.getElementById('authorCardRole').textContent = post.author.credentials?.join(' • ') || 'CMO';
        document.getElementById('authorCardBio').textContent = post.author.bio;
        document.getElementById('authorCardImage').src = post.author.image;
        
        // Content
        document.getElementById('post-content').innerHTML = this.processContent(post.content?.content || '');
        
        // TOC
        this.renderTOC(post.content?.tableOfContents || []);
        
        // Tags
        this.renderTags(post.tags || []);
        
        // FAQ
        this.renderFAQ(post.faq || []);
        
        // Related
        this.renderRelatedPosts();
    }

    processContent(content) {
        // Split into paragraphs and process
        const paragraphs = content.split('\n\n');
        let html = '';
        let inList = false;
        let listItems = [];
        
        paragraphs.forEach(para => {
            para = para.trim();
            if (!para) return;
            
            // H2
            if (para.startsWith('## ')) {
                const text = para.replace('## ', '');
                const id = this.slugify(text);
                html += `<h2 id="${id}">${text}</h2>`;
                return;
            }
            
            // H3
            if (para.startsWith('### ')) {
                const text = para.replace('### ', '');
                html += `<h3>${text}</h3>`;
                return;
            }
            
            // List items
            if (para.match(/^[-*\d]+\.\s/m)) {
                const isOrdered = para.match(/^\d+\./);
                const items = para.split('\n').filter(l => l.match(/^[-*\d]+\.\s/));
                
                if (isOrdered) {
                    html += `<ol>${items.map(l => `<li>${this.processInline(l.replace(/^\d+\.\s/, ''))}</li>`).join('')}</ol>`;
                } else {
                    html += `<ul>${items.map(l => `<li>${this.processInline(l.replace(/^[-*]\s/, ''))}</li>`).join('')}</ul>`;
                }
                return;
            }
            
            // Check for pull quote (starts with strong statement)
            if (para.startsWith('**') && para.endsWith('**')) {
                const text = para.replace(/\*\*/g, '');
                html += `<div class="pull-quote"><p>${text}</p></div>`;
                return;
            }
            
            // Check for info box
            if (para.startsWith('**Info:**') || para.startsWith('**Note:**')) {
                const text = para.replace(/^\*\*(Info|Note):\*\*\s*/, '');
                html += `<div class="info-box"><div class="info-box__title">💡 ${para.startsWith('**Info:') ? 'Info' : 'Note'}</div><p>${text}</p></div>`;
                return;
            }
            
            // Regular paragraph
            html += `<p>${this.processInline(para)}</p>`;
        });
        
        return html;
    }

    processInline(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    }

    slugify(text) {
        return text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
    }

    renderTOC(headings) {
        const tocList = document.getElementById('tocList');
        if (!headings.length) {
            document.getElementById('toc').style.display = 'none';
            return;
        }
        
        tocList.innerHTML = headings.map(h => `
            <li class="toc__item">
                <a href="#${h.id}" class="toc__link">${h.text}</a>
            </li>
        `).join('');
    }

    renderTags(tags) {
        const tagsContainer = document.getElementById('post-tags');
        tagsContainer.innerHTML = tags.map(tag => `<a href="../insights.html?tag=${this.slugify(tag)}">${tag}</a>`).join('');
    }

    renderFAQ(faqs) {
        const faqSection = document.getElementById('faqSection');
        const faqList = document.getElementById('faqList');
        
        if (!faqs.length) {
            faqSection.style.display = 'none';
            return;
        }
        
        faqList.innerHTML = faqs.map((faq, i) => `
            <div class="faq-item ${i === 0 ? 'active' : ''}">
                <div class="faq-item__question">
                    ${faq.question}
                    <span class="faq-item__icon"></span>
                </div>
                <div class="faq-item__answer">
                    <div class="faq-item__answer-content">${faq.answer}</div>
                </div>
            </div>
        `).join('');
    }

    renderRelatedPosts() {
        const container = document.getElementById('relatedPosts');
        fetch('../data/posts.json')
            .then(res => res.json())
            .then(data => {
                const related = data.posts
                    .filter(p => p.status === 'published' && p.slug !== this.post.slug)
                    .slice(0, 2);
                
                if (!related.length) {
                    container.parentElement.style.display = 'none';
                    return;
                }
                
                container.innerHTML = related.map(post => `
                    <article class="related-card">
                        <div class="related-card__image">${this.getCategoryIcon(post.category)}</div>
                        <div class="related-card__content">
                            <div class="related-card__category">${post.category}</div>
                            <h3 class="related-card__title">
                                <a href="${post.slug}.html">${post.title}</a>
                            </h3>
                            <div class="related-card__meta">${post.content?.readTime || '5 min read'} • ${this.formatDate(post.date)}</div>
                        </div>
                    </article>
                `).join('');
            });
    }

    updateMeta() {
        const post = this.post;
        
        // Meta
        document.querySelector('meta[name="description"]').setAttribute('content', post.seo?.metaDescription || post.excerpt);
        
        // OG
        const og = post.openGraph || {};
        if (og.title) document.querySelector('meta[property="og:title"]').setAttribute('content', og.title);
        if (og.description) document.querySelector('meta[property="og:description"]').setAttribute('content', og.description);
        document.querySelector('meta[property="og:url"]').setAttribute('content', post.permalink);
        
        // Twitter
        const tw = post.twitter || {};
        if (tw.title) document.querySelector('meta[name="twitter:title"]').setAttribute('content', tw.title);
        if (tw.description) document.querySelector('meta[name="twitter:description"]').setAttribute('content', tw.description);
        
        // Canonical
        document.querySelector('link[rel="canonical"]').setAttribute('href', post.seo?.canonicalUrl || post.permalink);
    }

    injectSchemas() {
        const schemas = [];
        
        // Article
        if (this.post.schema?.schemaData) {
            schemas.push(this.post.schema.schemaData);
        }
        
        // FAQ
        if (this.post.faq?.length) {
            schemas.push({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": this.post.faq.map(f => ({
                    "@type": "Question",
                    "name": f.question,
                    "acceptedAnswer": { "@type": "Answer", "text": f.answer }
                }))
            });
        }
        
        // Author
        schemas.push({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": this.post.author.name,
            "jobTitle": "CMO and Growth Strategist",
            "url": "https://subirgoswami.com/about.html",
            "sameAs": ["https://www.linkedin.com/in/subirgoswami"]
        });
        
        schemas.forEach(schema => {
            const script = document.createElement('script');
            script.type = 'application/ld+json';
            script.textContent = JSON.stringify(schema);
            document.head.appendChild(script);
        });
    }

    getCategoryIcon(cat) {
        const icons = {
            'AI Marketing': '🤖', 'Revenue Systems': '📊', 'B2B Strategy': '🏢',
            'Brand Strategy': '🎯', 'Marketing Leadership': '👔', 'Traditional Marketing': '📺'
        };
        return icons[cat] || '📝';
    }

    formatDate(dateStr) {
        return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('post-content')) new PostPage();
});