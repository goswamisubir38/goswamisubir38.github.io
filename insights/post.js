/**
 * Post Page Generator
 * Dynamically loads and renders individual blog posts from JSON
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
        } else {
            window.location.href = '../insights/post-not-found.html';
        }
    }

    getSlugFromURL() {
        const path = window.location.pathname;
        const filename = path.split('/').pop().replace('.html', '');
        return filename;
    }

    async loadPost(slug) {
        try {
            const response = await fetch('../data/posts.json');
            const data = await response.json();
            this.post = data.posts.find(p => p.slug === slug && p.published);
        } catch (error) {
            console.error('Failed to load post:', error);
        }
    }

    render() {
        document.title = `${this.post.title} | Subir Goswami`;
        
        // Render breadcrumb
        const breadcrumb = document.getElementById('breadcrumb');
        if (breadcrumb) {
            breadcrumb.innerHTML = `
                <a href="../insights.html">Insights</a> / <span>${this.post.category}</span>
            `;
        }

        // Render header
        const header = document.getElementById('post-header');
        if (header) {
            header.innerHTML = `
                <span class="tag">${this.post.category}</span>
                <h1 class="page-header__title">${this.post.title}</h1>
                <p class="page-header__desc">${this.post.excerpt}</p>
                <div class="flex flex--gap-md" style="margin-top: var(--space-lg); justify-content: center; flex-wrap: wrap;">
                    <span style="color: var(--gray-500); font-size: 0.9375rem;">By ${this.post.author}</span>
                    <span style="color: var(--gray-300);">•</span>
                    <span style="color: var(--gray-500); font-size: 0.9375rem;">${this.formatDate(this.post.date)}</span>
                    <span style="color: var(--gray-300);">•</span>
                    <span style="color: var(--gray-500); font-size: 0.9375rem;">${this.post.readTime}</span>
                </div>
            `;
        }

        // Render tags
        const tags = document.getElementById('post-tags');
        if (tags) {
            tags.innerHTML = this.post.tags.map(tag => 
                `<span class="tag">${tag}</span>`
            ).join('');
        }

        // Render content
        const content = document.getElementById('post-content');
        if (content) {
            content.innerHTML = this.markdownToHTML(this.post.content);
        }

        // Render related posts
        this.renderRelatedPosts();
    }

    updateMeta() {
        // Update meta description
        let metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute('content', this.post.excerpt);
        }

        // Update canonical URL
        let canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) {
            canonical.setAttribute('href', `https://subirgoswami.com/insights/${this.post.slug}.html`);
        }

        // Update og:title
        let ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) {
            ogTitle.setAttribute('content', this.post.title);
        }

        // Update og:description
        let ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) {
            ogDesc.setAttribute('content', this.post.excerpt);
        }

        // Add article schema
        const schema = {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": this.post.title,
            "description": this.post.excerpt,
            "author": {
                "@type": "Person",
                "name": "Subir Goswami",
                "url": "https://subirgoswami.com/about.html"
            },
            "datePublished": this.post.date,
            "publisher": {
                "@type": "Person",
                "name": "Subir Goswami",
                "url": "https://subirgoswami.com"
            }
        };

        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
    }

    renderRelatedPosts() {
        const related = document.getElementById('related-posts');
        if (!related) return;

        // Get posts from same category
        fetch('../data/posts.json')
            .then(res => res.json())
            .then(data => {
                const relatedPosts = data.posts
                    .filter(p => p.published && p.slug !== this.post.slug)
                    .slice(0, 3);

                if (relatedPosts.length === 0) {
                    related.innerHTML = '';
                    return;
                }

                related.innerHTML = `
                    <h3 style="margin-bottom: var(--space-xl);">More Insights</h3>
                    <div class="insights-grid">
                        ${relatedPosts.map(post => `
                            <article class="insight-card">
                                <div class="insight-card__image">${this.getCategoryIcon(post.category)}</div>
                                <div class="insight-card__content">
                                    <div class="insight-card__meta">
                                        <span class="tag tag--light">${post.category}</span>
                                        <span>${post.readTime}</span>
                                    </div>
                                    <h3 class="insight-card__title">
                                        <a href="${post.slug}.html" style="color: inherit; text-decoration: none;">
                                            ${post.title}
                                        </a>
                                    </h3>
                                    <p class="insight-card__excerpt">${post.excerpt}</p>
                                </div>
                            </article>
                        `).join('')}
                    </div>
                `;
            });
    }

    markdownToHTML(markdown) {
        return markdown
            // Headers
            .replace(/^### (.*$)/gm, '<h3>$1</h3>')
            .replace(/^## (.*$)/gm, '<h2>$1</h2>')
            .replace(/^# (.*$)/gm, '<h1>$1</h1>')
            // Bold and italic
            .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            // Lists
            .replace(/^\d+\. (.*$)/gm, '<li>$1</li>')
            .replace(/^- (.*$)/gm, '<li>$1</li>')
            // Wrap consecutive list items
            .replace(/(<li>.*<\/li>\n)+/g, '<ol>$&</ol>')
            // Paragraphs (double newlines)
            .split('\n\n')
            .map(para => {
                if (para.trim().startsWith('<')) return para;
                return `<p>${para.replace(/\n/g, '<br>')}</p>`;
            })
            .join('\n');
    }

    formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-IN', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        });
    }

    getCategoryIcon(category) {
        const icons = {
            'AI Marketing': '🤖',
            'Revenue Systems': '📊',
            'B2B Strategy': '🏢',
            'Brand Strategy': '🎯',
            'Marketing Leadership': '👔',
            'Traditional Marketing': '📺'
        };
        return icons[category] || '📝';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('post-content')) {
        new PostPage();
    }
});