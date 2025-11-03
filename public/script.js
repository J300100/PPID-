// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });
    }

    // Load news on homepage
    if (document.getElementById('newsContainer')) {
        loadNews();
    }

    // Load regulasi on regulasi page
    if (document.getElementById('regulasiTable')) {
        loadRegulasi();
    }

    // Load informasi pages
    if (document.getElementById('informasiBerkala')) {
        loadInformasiBerkala();
    }
    if (document.getElementById('informasiSertaMerta')) {
        loadInformasiSertaMerta();
    }
    if (document.getElementById('informasiSetiapSaat')) {
        loadInformasiSetiapSaat();
    }

    // Load penilaian
    if (document.getElementById('penilaianContainer')) {
        loadPenilaian();
    }

    // Tab functionality
    setupTabs();

    // Form handlers
    setupForms();
});

// Load News
async function loadNews() {
    try {
        const response = await fetch('/api/berita');
        const berita = await response.json();
        
        const container = document.getElementById('newsContainer');
        
        if (berita.length === 0) {
            container.innerHTML = '<p class="loading">Belum ada berita tersedia.</p>';
            return;
        }

        container.innerHTML = berita.map(item => `
            <div class="news-card">
                <div class="news-image">${item.icon || '📰'}</div>
                <div class="news-content">
                    <div class="news-date">${item.tanggal}</div>
                    <h3 class="news-title">${item.judul}</h3>
                    <p class="news-excerpt">${item.ringkasan}</p>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading news:', error);
        document.getElementById('newsContainer').innerHTML = '<p class="loading">Gagal memuat berita.</p>';
    }
}

// Load Regulasi
async function loadRegulasi() {
    try {
        const response = await fetch('/api/regulasi');
        const regulasi = await response.json();
        
        const tbody = document.getElementById('regulasiTable');
        
        if (regulasi.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">Belum ada data regulasi.</td></tr>';
            return;
        }

        tbody.innerHTML = regulasi.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>${item.nomor}</td>
                <td>${item.tentang}</td>
                <td><a href="${item.file}" class="download-btn" download>Unduh PDF</a></td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading regulasi:', error);
    }
}

// Load Informasi Berkala
async function loadInformasiBerkala() {
    try {
        const response = await fetch('/api/informasi/berkala');
        const data = await response.json();
        
        const tbody = document.getElementById('informasiBerkala');
        
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Belum ada data tersedia.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.judul}</td>
                <td>${item.tahun}</td>
                <td><a href="${item.file}" class="download-btn" download>Unduh</a></td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading informasi berkala:', error);
    }
}

// Load Informasi Serta Merta
async function loadInformasiSertaMerta() {
    try {
        const response = await fetch('/api/informasi/serta-merta');
        const data = await response.json();
        
        const tbody = document.getElementById('informasiSertaMerta');
        
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Belum ada data tersedia.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.judul}</td>
                <td>${item.tahun}</td>
                <td><a href="${item.file}" class="download-btn" download>Unduh</a></td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading informasi serta merta:', error);
    }
}

// Load Informasi Setiap Saat
async function loadInformasiSetiapSaat() {
    try {
        const response = await fetch('/api/informasi/setiap-saat');
        const data = await response.json();
        
        const tbody = document.getElementById('informasiSetiapSaat');
        
        if (data.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Belum ada data tersedia.</td></tr>';
            return;
        }

        tbody.innerHTML = data.map((item, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${item.judul}</td>
                <td>${item.tahun}</td>
                <td><a href="${item.file}" class="download-btn" download>Unduh</a></td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading informasi setiap saat:', error);
    }
}

// Load Penilaian
async function loadPenilaian() {
    try {
        const response = await fetch('/api/penilaian');
        const data = await response.json();
        
        const container = document.getElementById('penilaianContainer');
        
        if (data.length === 0) {
            container.innerHTML = '<p class="loading">Belum ada data penilaian.</p>';
            return;
        }

        container.innerHTML = data.map(item => `
            <div class="indicator-card">
                <div class="indicator-header">
                    <h3 class="indicator-title">${item.aspek}</h3>
                    <span class="indicator-bobot">Bobot: ${item.bobot}%</span>
                </div>
                <ul class="indicator-list">
                    ${item.indikator.map(ind => `
                        <li class="indicator-item">
                            <span class="status-icon">✔️</span>
                            <span>${ind}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading penilaian:', error);
    }
}

// Tab Functionality
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Form Handlers
function setupForms() {
    // Permohonan Form
    const permohonanForm = document.getElementById('permohonanForm');
    if (permohonanForm) {
        permohonanForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            try {
                const response = await fetch('/api/permohonan', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    showAlert('success', result.message);
                    this.reset();
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                showAlert('error', 'Terjadi kesalahan saat mengirim permohonan.');
            }
        });
    }

    // Saran Form
    const saranForm = document.getElementById('saranForm');
    if (saranForm) {
        saranForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            try {
                const response = await fetch('/api/saran', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                });
                
                const result = await response.json();
                
                if (result.success) {
                    showAlert('success', result.message);
                    this.reset();
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                showAlert('error', 'Terjadi kesalahan saat mengirim saran.');
            }
        });
    }
}

// Show Alert
function showAlert(type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const form = document.querySelector('form');
    form.parentNode.insertBefore(alertDiv, form);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}