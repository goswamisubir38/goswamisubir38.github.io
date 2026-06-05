/**
 * Blog CMS System for Subir Goswami Portfolio
 * Handles post loading, filtering, pagination, and SEO-friendly slugs
 */

class BlogCMS {
    constructor() {
        this.posts = [];
        this.categories = [];
        this.tags = [];
        this.currentPage = 1;
        this.postsPerPage = 6;
        this.currentCategory = null;
        this.currentTag = null;
        this.init();
    }

    async init() {
        await this.loadPosts();
        this.render();
        this.setupEventListeners();
    }

    async loadPosts() {
        try {
            const response = await fetch('data/posts.json');
            const data = await response.json();
            this.posts = data.posts.filter(p => p.published);
            this.categories = data.categories;
            this.tags = data.tags;
        } catch (error) {
            console.error('Failed to load posts:', error);
        }
    }

    getFilteredPosts() {
        let filtered = [...this.posts];
        
        if (this.currentCategory) {
            filtered = filtered.filter(p => 
                p.category.toLowerCase().replace(/\s+/g, '-') === this.currentCategory
            );
        }
        
        if (this.currentTag) {
            filtered = filtered.filter(p => 
                p.tags.some(t => t.toLowerCase().replace(/\s+/g, '-') === this.currentTag)
            );
        }
        
        return filtered;
    }

    getPaginatedPosts() {
        const filtered = this.getFilteredPosts();
        const start = (this.currentPage - 1) * this.postsPerPage;
        return filtered.slice(start, start + this.postsPerPage);
    }

    getTotalPages() {
        return Math.ceil(this.getFilteredPosts().length / this.postsPerPage);
    }

    render() {
        this.renderFeaturedPost();
        this.renderPosts();
        this.renderPagination();
        this.renderCategories();
        this.renderTags();
    }

    renderFeaturedPost() {
        const featured = this.posts.find(p => p.featured);
        if (!featured) return;

        const featuredEl = document.getElementById('featured-post');
        if (!featuredEl) return;

        featuredEl.innerHTML = `
            <div class="insight-featured reveal">
                <div class="insight-featured__image" style="background: var(--gradient-accent);">
                    ${this.getCategoryIcon(featured.category)}
                </div>
                <div class="insight-featured__content">
                    <span class="insight-featured__label">Featured</span>
                    <h3 class="insight-featured__title">
                        <a href="insights/${featured.slug}.html" style="color: inherit; text-decoration: none;">
                            ${featured.title}
                        </a>
                    </h3>
                    <p class="insight-featured__excerpt">${featured.excerpt}</p>
                    <div class="flex flex--gap-sm flex--wrap" style="margin-bottom: var(--space-lg);">
                        <span class="tag">${featured.category}</span>
                        <span style="color: var(--gray-500); font-size: 0.875rem;">${featured.readTime}</span>
                    </div>
                    <a href="insights/${featured.slug}.html" class="btn btn--primary">Read the full post</a>
                </div>
            </div>
        `;
    }

    renderPosts() {
        const postsContainer = document.getElementById('posts-grid');
        if (!postsContainer) return;

        const posts = this.getPaginatedPosts();
        
        if (posts.length === 0) {
            postsContainer.innerHTML = `
                <div class="section-header" style="grid-column: 1/-1;">
                    <p class="lead">No posts found in this category.</p>
                    <button class="btn btn--outline" onclick="blog.clearFilters()">Clear filters</button>
                </div>
            `;
            return;
        }

        postsContainer.innerHTML = posts.map(post => this.renderPostCard(post)).join('');
    }

    renderPostCard(post) {
        return `
            <article class="insight-card reveal" data-category="${post.category.toLowerCase().replace(/\s+/g, '-')}">
                <div class="insight-card__image">
                    ${this.getCategoryIcon(post.category)}
                </div>
                <div class="insight-card__content">
                    <div class="insight-card__meta">
                        <span class="tag tag--light">${post.category}</span>
                        <span>${post.readTime}</span>
                    </div>
                    <h3 class="insight-card__title">
                        <a href="insights/${post.slug}.html" style="color: inherit; text-decoration: none;">
                            ${post.title}
                        </a>
                    </h3>
                    <p class="insight-card__excerpt">${post.excerpt}</p>
                    <div class="flex flex--between" style="margin-top: var(--space-md);">
                        <span style="font-size: 0.8125rem; color: var(--gray-500);">${this.formatDate(post.date)}</span>
                        <a href="insights/${post.slug}.html" class="insight-card__link">Read more</a>
                    </div>
                </div>
            </article>
        `;
    }

    renderPagination() {
        const paginationEl = document.getElementById('pagination');
        if (!paginationEl) return;

        const totalPages = this.getTotalPages();
        
        if (totalPages <= 1) {
            paginationEl.innerHTML = '';
            return;
        }

        let html = '';
        
        html += `<button class="btn btn--small btn--outline" ${this.currentPage === 1 ? 'disabled' : ''} onclick="blog.goToPage(${this.currentPage - 1})">Previous</button>`;
        
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="btn btn--small ${i === this.currentPage ? 'btn--primary' : 'btn--outline'}" onclick="blog.goToPage(${i})">${i}</button>`;
        }
        
        html += `<button class="btn btn--small btn--outline" ${this.currentPage === totalPages ? 'disabled' : ''} onclick="blog.goToPage(${this.currentPage + 1})">Next</button>`;

        paginationEl.innerHTML = html;
    }

    renderCategories() {
        const categoriesEl = document.getElementById('categories');
        if (!categoriesEl) return;

        categoriesEl.innerHTML = this.categories.map(cat => `
            <button class="btn btn--small ${this.currentCategory === cat.slug ? 'btn--primary' : 'btn--outline'}" 
                    onclick="blog.filterByCategory('${cat.slug}')">
                ${cat.name} <span style="opacity: 0.6;">(${cat.count})</span>
            </button>
        `).join('');
    }

    renderTags() {
        const tagsEl = document.getElementById('tags');
        if (!tagsEl) return;

        tagsEl.innerHTML = this.tags.map(tag => `
            <button class="tag tag--light" 
                    onclick="blog.filterByTag('${tag.toLowerCase().replace(/\s+/g, '-')}')">
                ${tag}
            </button>
        `).join('');
    }

    setupEventListeners() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    filterByCategory(slug) {
        this.currentCategory = this.currentCategory === slug ? null : slug;
        this.currentPage = 1;
        this.render();
    }

    filterByTag(slug) {
        this.currentTag = this.currentTag === slug ? null : slug;
        this.currentPage = 1;
        this.render();
    }

    clearFilters() {
        this.currentCategory = null;
        this.currentTag = null;
        this.currentPage = 1;
        this.render();
    }

    goToPage(page) {
        this.currentPage = page;
        this.render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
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

    formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-IN', { 
            day: 'numeric', 
            month: 'short', 
            year: 'numeric' 
        });
    }

    static slugify(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim();
    }
}

let blog;
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('posts-grid')) {
        blog = new BlogCMS();
    }
});

window.BlogCMS = BlogCMS;