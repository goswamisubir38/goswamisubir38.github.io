/**
 * Blog CMS v2 - Full SEO & E-E-A-T Optimized
 */
class BlogCMS {
    constructor() {
        this.posts = []; this.categories = []; this.tags = []; this.siteSettings = null;
        this.currentPage = 1; this.postsPerPage = 6;
        this.currentCategory = null; this.currentTag = null;
        this.init();
    }
    async init() {
        await this.loadPosts();
        this.render();
        this.setupRevealAnimations();
        this.injectAuthorSchema();
    }
    async loadPosts() {
        try {
            const response = await fetch('data/posts.json');
            const data = await response.json();
            this.posts = data.posts.filter(p => p.status === 'published');
            this.categories = data.categories; this.tags = data.tags; this.siteSettings = data.siteSettings;
        } catch (error) { console.error('Failed to load posts:', error); }
    }
    getFilteredPosts() {
        let filtered = [...this.posts];
        if (this.currentCategory) filtered = filtered.filter(p => p.categorySlug === this.currentCategory);
        if (this.currentTag) filtered = filtered.filter(p => p.tagsSlug.some(t => t === this.currentTag));
        return filtered;
    }
    getPaginatedPosts() { return this.getFilteredPosts().slice((this.currentPage - 1) * this.postsPerPage, this.currentPage * this.postsPerPage); }
    getTotalPages() { return Math.ceil(this.getFilteredPosts().length / this.postsPerPage); }
    render() { this.renderFeaturedPost(); this.renderPosts(); this.renderPagination(); this.renderCategories(); this.renderTags(); }
    renderFeaturedPost() {
        const featured = this.posts.find(p => p.featured);
        if (!featured) return;
        const el = document.getElementById('featured-post');
        if (!el) return;
        el.innerHTML = `<div class="insight-featured reveal"><div class="insight-featured__image" style="background: var(--gradient-accent);">${this.getCategoryIcon(featured.category)}</div><div class="insight-featured__content"><span class="insight-featured__label">Featured</span><h3 class="insight-featured__title"><a href="insights/${featured.slug}.html" style="color: inherit; text-decoration: none;">${featured.title}</a></h3><p class="insight-featured__excerpt">${featured.excerpt}</p><div class="flex flex--gap-sm flex--wrap" style="margin-bottom: var(--space-lg);"><span class="tag">${featured.category}</span><span style="color: var(--gray-500); font-size: 0.875rem;">${featured.content?.readTime || '5 min read'}</span></div><a href="insights/${featured.slug}.html" class="btn btn--primary">Read the full post</a></div></div>`;
    }
    renderPosts() {
        const container = document.getElementById('posts-grid');
        if (!container) return;
        const posts = this.getPaginatedPosts();
        if (posts.length === 0) { container.innerHTML = '<div class="section-header" style="grid-column: 1/-1;"><p class="lead">No posts found.</p><button class="btn btn--outline" onclick="blog.clearFilters()">Clear filters</button></div>'; return; }
        container.innerHTML = posts.map(post => `<article class="insight-card reveal"><div class="insight-card__image">${this.getCategoryIcon(post.category)}</div><div class="insight-card__content"><div class="insight-card__meta"><span class="tag tag--light">${post.category}</span><span>${post.content?.readTime || '5 min read'}</span></div><h3 class="insight-card__title"><a href="insights/${post.slug}.html" style="color: inherit; text-decoration: none;">${post.title}</a></h3><p class="insight-card__excerpt">${post.excerpt}</p><div class="flex flex--between" style="margin-top: var(--space-md);"><span style="font-size: 0.8125rem; color: var(--gray-500);">${this.formatDate(post.date)}</span><a href="insights/${post.slug}.html" class="insight-card__link">Read more</a></div></div></article>`).join('');
    }
    renderPagination() {
        const el = document.getElementById('pagination');
        if (!el) return;
        const total = this.getTotalPages();
        if (total <= 1) { el.innerHTML = ''; return; }
        let html = `<button class="btn btn--small btn--outline" ${this.currentPage === 1 ? 'disabled' : ''} onclick="blog.goToPage(${this.currentPage - 1})">← Previous</button>`;
        for (let i = 1; i <= total; i++) html += `<button class="btn btn--small ${i === this.currentPage ? 'btn--primary' : 'btn--outline'}" onclick="blog.goToPage(${i})">${i}</button>`;
        html += `<button class="btn btn--small btn--outline" ${this.currentPage === total ? 'disabled' : ''} onclick="blog.goToPage(${this.currentPage + 1})">Next →</button>`;
        el.innerHTML = html;
    }
    renderCategories() {
        const el = document.getElementById('categories');
        if (!el) return;
        el.innerHTML = this.categories.map(cat => `<button class="btn btn--small ${this.currentCategory === cat.slug ? 'btn--primary' : 'btn--outline'}" onclick="blog.filterByCategory('${cat.slug}')">${cat.name} <span style="opacity: 0.6;">(${cat.count})</span></button>`).join('');
    }
    renderTags() {
        const el = document.getElementById('tags');
        if (!el) return;
        el.innerHTML = this.tags.slice(0, 15).map(tag => `<button class="tag tag--light ${this.currentTag === tag.toLowerCase().replace(/\s+/g, '-') ? 'active' : ''}" onclick="blog.filterByTag('${tag.toLowerCase().replace(/\s+/g, '-')}')">${tag}</button>`).join('');
    }
    setupRevealAnimations() { const observer = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); }); }, { threshold: 0.1 }); document.querySelectorAll('.reveal').forEach(el => observer.observe(el)); }
    injectAuthorSchema() { if (!this.siteSettings?.authorSchema) return; const script = document.createElement('script'); script.type = 'application/ld+json'; script.textContent = JSON.stringify(this.siteSettings.authorSchema); document.head.appendChild(script); }
    filterByCategory(slug) { this.currentCategory = this.currentCategory === slug ? null : slug; this.currentPage = 1; this.render(); }
    filterByTag(slug) { this.currentTag = this.currentTag === slug ? null : slug; this.currentPage = 1; this.render(); }
    clearFilters() { this.currentCategory = null; this.currentTag = null; this.currentPage = 1; this.render(); }
    goToPage(page) { this.currentPage = page; this.render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    getCategoryIcon(cat) { const icons = { 'AI Marketing': '🤖', 'Revenue Systems': '📊', 'B2B Strategy': '🏢', 'Brand Strategy': '🎯', 'Marketing Leadership': '👔', 'Traditional Marketing': '📺' }; return icons[cat] || '📝'; }
    formatDate(dateStr) { return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
    static slugify(text) { return text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim(); }
}

class PostPage {
    constructor() { this.post = null; this.init(); }
    async init() { const slug = this.getSlugFromURL(); await this.loadPost(slug); if (this.post) { this.render(); this.updateMeta(); this.injectSchemas(); } else { window.location.href = '../insights/post-not-found.html'; } }
    getSlugFromURL() { return window.location.pathname.split('/').pop().replace('.html', ''); }
    async loadPost(slug) { try { const response = await fetch('../data/posts.json'); const data = await response.json(); this.post = data.posts.find(p => p.slug === slug && p.status === 'published'); } catch (error) { console.error('Failed to load post:', error); } }
    render() {
        document.title = `${this.post.title} | Subir Goswami`;
        const breadcrumb = document.getElementById('breadcrumb');
        if (breadcrumb) breadcrumb.innerHTML = `<a href="../insights.html">Insights</a> / <span>${this.post.category}</span>`;
        const header = document.getElementById('post-header');
        if (header) header.innerHTML = `<span class="tag">${this.post.category}</span><h1 class="page-header__title">${this.post.title}</h1><p class="page-header__desc">${this.post.excerpt}</p><div class="flex flex--gap-md" style="margin-top: var(--space-lg); justify-content: center; flex-wrap: wrap;"><span style="color: var(--gray-500);">By ${this.post.author.name}</span><span style="color: var(--gray-300);">•</span><span style="color: var(--gray-500);">${this.formatDate(this.post.date)}</span><span style="color: var(--gray-300);">•</span><span style="color: var(--gray-500);">${this.post.content?.readTime || '5 min read'}</span></div>`;
        const tags = document.getElementById('post-tags');
        if (tags) tags.innerHTML = this.post.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
        const content = document.getElementById('post-content');
        if (content) content.innerHTML = this.markdownToHTML(this.post.content?.content || '');
        const authorEl = document.getElementById('author-info');
        if (authorEl) authorEl.innerHTML = `<img src="${this.post.author.image}" alt="${this.post.author.name}" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover;"><div><h4 style="margin-bottom: 0;">${this.post.author.name}</h4><span style="font-size: 0.8125rem; color: var(--gray-500);">${this.post.author.credentials?.join(' • ') || 'CMO'}</span></div>`;
        this.renderRelatedPosts();
    }
    updateMeta() {
        const post = this.post;
        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', post.seo?.metaDescription || post.excerpt);
        let keywords = document.querySelector('meta[name="keywords"]');
        if (keywords) keywords.setAttribute('content', post.seo?.metaKeywords || post.tags?.join(', '));
        let canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) canonical.setAttribute('href', post.seo?.canonicalUrl || post.permalink);
        const og = post.openGraph || {};
        document.querySelectorAll('meta[property^="og:"]').forEach(el => { const prop = el.getAttribute('property').replace('og:', ''); if (og[prop]) el.setAttribute('content', og[prop]); });
        const tw = post.twitter || {};
        document.querySelectorAll('meta[name^="twitter:"]').forEach(el => { const name = el.getAttribute('name').replace('twitter:', ''); if (tw[name]) el.setAttribute('content', tw[name]); });
        if (post.geo) { ['geo.region', 'geo.placename'].forEach(name => { let meta = document.querySelector(`meta[name="${name}"]`); if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', name); document.head.appendChild(meta); } meta.setAttribute('content', post.geo[name.split('.')[1]]); }); }
    }
    injectSchemas() {
        const schemas = [];
        if (this.post.schema?.schemaData) schemas.push(this.post.schema.schemaData);
        if (this.post.faq?.length > 0) schemas.push({ "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": this.post.faq.map(f => ({ "@type": "Question", "name": f.question, "acceptedAnswer": { "@type": "Answer", "text": f.answer } })) });
        schemas.push({ "@context": "https://schema.org", "@type": "Person", "name": this.post.author.name, "jobTitle": "CMO and Growth Strategist", "url": "https://subirgoswami.com/about.html", "sameAs": ["https://www.linkedin.com/in/subirgoswami"] });
        schemas.forEach(schema => { const script = document.createElement('script'); script.type = 'application/ld+json'; script.textContent = JSON.stringify(schema); document.head.appendChild(script); });
    }
    renderRelatedPosts() {
        const related = document.getElementById('related-posts');
        if (!related) return;
        fetch('../data/posts.json').then(res => res.json()).then(data => {
            const relatedPosts = data.posts.filter(p => p.status === 'published' && p.slug !== this.post.slug).slice(0, 3);
            if (!relatedPosts.length) { related.innerHTML = ''; return; }
            related.innerHTML = `<h3 style="margin-bottom: var(--space-xl);">More Insights</h3><div class="insights-grid">${relatedPosts.map(post => `<article class="insight-card"><div class="insight-card__image">${this.getCategoryIcon(post.category)}</div><div class="insight-card__content"><div class="insight-card__meta"><span class="tag tag--light">${post.category}</span><span>${post.content?.readTime || '5 min'}</span></div><h3 class="insight-card__title"><a href="${post.slug}.html" style="color: inherit; text-decoration: none;">${post.title}</a></h3><p class="insight-card__excerpt">${post.excerpt}</p></div></article>`).join('')}</div>`;
        });
    }
    markdownToHTML(markdown) { return markdown.replace(/^### (.*$)/gm, '<h3>$1</h3>').replace(/^## (.*$)/gm, '<h2>$1</h2>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>').replace(/^\d+\. (.*$)/gm, '<li>$1</li>').replace(/^- (.*$)/gm, '<li>$1</li>').split('\n\n').map(p => p.trim().startsWith('<') ? p : `<p>${p.replace(/\n/g, '<br>')}</p>`).join('\n'); }
    getCategoryIcon(cat) { const icons = { 'AI Marketing': '🤖', 'Revenue Systems': '📊', 'B2B Strategy': '🏢', 'Brand Strategy': '🎯', 'Marketing Leadership': '👔', 'Traditional Marketing': '📺' }; return icons[cat] || '📝'; }
    formatDate(dateStr) { return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }); }
}

let blog;
document.addEventListener('DOMContentLoaded', () => { if (document.getElementById('posts-grid')) blog = new BlogCMS(); if (document.getElementById('post-content')) new PostPage(); });
window.BlogCMS = BlogCMS;