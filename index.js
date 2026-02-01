function loadPage(file) {
    fetch(file)
        .then(response => {
            if(!response.ok) throw new Error('Erro ao carregar');
            return response.text();
        })
        .then(html => {
            document.getElementById('content').innerHTML = html;
        })
        .catch(error => {
            console.error('Erro:', error);
        });
}

window.onload = () => {
    loadPage('home.html');
}

const links = document.querySelectorAll('.nav-link');

links.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        links.forEach(l => l.classList.remove('active'));
        this.classList.add('active');

        const page = this.getAttribute('data-page');
        
        if(page) {
            loadPage(page);
        }
    });
});

const toggles = document.querySelectorAll('.submenu-toggle');

toggles.forEach(toggle => {
    toggle.addEventListener('click', function(e) {
        e.preventDefault(); // Não deixa atualizar a página

        this.classList.toggle('active');

        const submenu = this.nextElementSibling;

        if (submenu) {
            submenu.classList.toggle('open');
        }
    });
});

// Lógica Responsividade

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    sidebar.classList.toggle('show-sidebar');
    
    overlay.classList.toggle('active');
}

const mobileLinks = document.querySelectorAll('.nav-link');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            toggleSidebar();
        }
    });
});
