const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';
const NEWS_STORAGE_KEY = 'smkn2mojokerto_news';

const defaultNews = [
    {
        id: 'news-1',
        title: 'SMK Negeri 2 Mojokerto Sukses Laksanakan Rekrutmen Pramuniaga Toko Emas Wahyu Redjo',
        date: '2025-07-23',
        image: 'berita/imgberita/b1.jpg',
        summary: 'Kegiatan rekrutmen pramuniaga yang bekerja sama dengan BKK SMK Negeri 2 dilaksanakan oleh siswa kelas XII.'
    },
    {
        id: 'news-2',
        title: 'Pendaftaran Prakerin Gelombang 2 Tahun Ajaran 2025/2026',
        date: '2025-12-05',
        image: 'assets/images/beritaaphp.jpg',
        summary: 'Dibuka pendaftaran praktek kerja industri gelombang kedua untuk siswa kelas XI.'
    },
    {
        id: 'news-3',
        title: 'Peringatan Hari Guru Nasional dengan Berbagai Kegiatan Menarik',
        date: '2025-12-01',
        image: 'assets/images/download.jpg',
        summary: 'Seluruh warga sekolah merayakan Hari Guru Nasional dengan serangkaian kegiatan apresiasi.'
    }
];

let newsItems = loadNews();
let isLoggedIn = sessionStorage.getItem('smkn2_admin') === 'true';

const loginModal = document.getElementById('adminLoginModal');
const dashboardModal = document.getElementById('adminDashboardModal');
const loginForm = document.getElementById('adminLoginForm');
const loginError = document.getElementById('loginError');
const newsForm = document.getElementById('newsAdminForm');
const dynamicNewsList = document.getElementById('dynamicNewsList');

function loadNews() {
    try {
        const stored = JSON.parse(localStorage.getItem(NEWS_STORAGE_KEY));
        return Array.isArray(stored) ? stored : defaultNews;
    } catch {
        return defaultNews;
    }
}

function saveNews() {
    localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(newsItems));
}

function formatDate(dateString) {
    const date = new Date(`${dateString}T00:00:00`);
    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function openModal(modal) {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closeModal(modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.admin-modal.active')) {
        document.body.classList.remove('modal-open');
    }
}

function renderPublicNews() {
    if (!dynamicNewsList) return;

    dynamicNewsList.innerHTML = newsItems
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date))
        .map(item => `
            <article class="news-item">
                <div class="news-image">
                    <img src="${escapeHtml(item.image || 'assets/images/beritaaphp.jpg')}" alt="${escapeHtml(item.title)}">
                    <div class="news-image-overlay"></div>
                </div>
                <div class="news-content">
                    <div class="news-meta"><span class="news-date">${formatDate(item.date)}</span></div>
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.summary)}</p>
                    <a href="#berita" class="news-link">Selengkapnya
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </a>
                </div>
            </article>
        `).join('');
}

function renderAdminNews() {
    const list = document.getElementById('adminNewsList');
    const count = document.getElementById('newsCount');
    count.textContent = `${newsItems.length} berita`;

    list.innerHTML = newsItems
        .slice()
        .sort((a, b) => b.date.localeCompare(a.date))
        .map(item => `
            <article class="admin-news-row" data-id="${escapeHtml(item.id)}">
                <img src="${escapeHtml(item.image || 'assets/images/beritaaphp.jpg')}" alt="">
                <div class="admin-news-info">
                    <span>${formatDate(item.date)}</span>
                    <h4>${escapeHtml(item.title)}</h4>
                </div>
                <div class="admin-news-actions">
                    <button type="button" class="edit-news" data-id="${escapeHtml(item.id)}">Edit</button>
                    <button type="button" class="delete-news" data-id="${escapeHtml(item.id)}">Hapus</button>
                </div>
            </article>
        `).join('');
}

function resetNewsForm() {
    newsForm.reset();
    document.getElementById('newsId').value = '';
    document.getElementById('newsSaveBtn').textContent = 'Tambah Berita';
}

document.getElementById('openAdminLogin').addEventListener('click', () => {
    if (isLoggedIn) {
        openModal(dashboardModal);
        renderAdminNews();
    } else {
        openModal(loginModal);
        document.getElementById('adminUsername').focus();
    }
});

document.querySelectorAll('[data-close-admin]').forEach(element => {
    element.addEventListener('click', () => closeModal(loginModal));
});

document.querySelectorAll('[data-close-dashboard]').forEach(element => {
    element.addEventListener('click', () => closeModal(dashboardModal));
});

loginForm.addEventListener('submit', event => {
    event.preventDefault();
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        isLoggedIn = true;
        sessionStorage.setItem('smkn2_admin', 'true');
        loginError.textContent = '';
        loginForm.reset();
        closeModal(loginModal);
        openModal(dashboardModal);
        renderAdminNews();
    } else {
        loginError.textContent = 'Username atau password tidak sesuai.';
    }
});

document.getElementById('adminLogout').addEventListener('click', () => {
    isLoggedIn = false;
    sessionStorage.removeItem('smkn2_admin');
    closeModal(dashboardModal);
});

newsForm.addEventListener('submit', event => {
    event.preventDefault();
    const id = document.getElementById('newsId').value;
    const item = {
        id: id || `news-${Date.now()}`,
        title: document.getElementById('newsTitle').value.trim(),
        date: document.getElementById('newsDate').value,
        image: document.getElementById('newsImage').value.trim(),
        summary: document.getElementById('newsSummary').value.trim()
    };

    if (!item.title || !item.date || !item.summary) return;

    if (id) {
        newsItems = newsItems.map(news => news.id === id ? item : news);
    } else {
        newsItems.unshift(item);
    }

    saveNews();
    renderPublicNews();
    renderAdminNews();
    resetNewsForm();
});

document.getElementById('newsCancelBtn').addEventListener('click', resetNewsForm);

document.getElementById('adminNewsList').addEventListener('click', event => {
    const editButton = event.target.closest('.edit-news');
    const deleteButton = event.target.closest('.delete-news');

    if (editButton) {
        const item = newsItems.find(news => news.id === editButton.dataset.id);
        if (!item) return;
        document.getElementById('newsId').value = item.id;
        document.getElementById('newsTitle').value = item.title;
        document.getElementById('newsDate').value = item.date;
        document.getElementById('newsImage').value = item.image;
        document.getElementById('newsSummary').value = item.summary;
        document.getElementById('newsSaveBtn').textContent = 'Simpan Perubahan';
        document.getElementById('newsTitle').focus();
    }

    if (deleteButton) {
        const item = newsItems.find(news => news.id === deleteButton.dataset.id);
        if (!item) return;
        if (window.confirm(`Hapus berita "${item.title}"?`)) {
            newsItems = newsItems.filter(news => news.id !== deleteButton.dataset.id);
            saveNews();
            renderPublicNews();
            renderAdminNews();
            resetNewsForm();
        }
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeModal(loginModal);
        closeModal(dashboardModal);
    }
});

renderPublicNews();
