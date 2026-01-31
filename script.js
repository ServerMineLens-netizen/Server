// Minecraft Pixel Hub - Sistema Completo
class MinecraftHub {
    constructor() {
        this.currentUser = null;
        this.currentPosts = [];
        this.filteredPosts = [];
        this.currentFilter = 'all';
        this.editingPost = null;
        this.MASTER_PASSWORD = "DevZynx321";
        
        this.init();
    }
    
    init() {
        console.log('🎮 Minecraft Pixel Hub iniciado');
        this.loadUser();
        this.loadSampleData();
        this.setupEventListeners();
        this.updateStats();
        this.showNotification('Bienvenido a Minecraft Pixel Hub', 'success');
    }
    
    loadUser() {
        const savedUser = localStorage.getItem('minecraft_user');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUIForLoggedUser();
        }
    }
    
    loadSampleData() {
        // Datos de ejemplo
        this.currentPosts = [
            {
                id: 1,
                title: "Better Survival Plugin",
                description: "Plugin que mejora la experiencia de supervivencia añadiendo nuevas mecánicas, objetos y eventos.",
                category: "plugins",
                image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=200&fit=crop&auto=format",
                url: "https://www.spigotmc.org/resources/bettersurvival.12345/",
                author: "DevZynx",
                date: "2024-01-15"
            },
            {
                id: 2,
                title: "Epic Adventure Map",
                description: "Mapa de aventura con historia épica, mazmorras detalladas y jefes finales desafiantes.",
                category: "maps",
                image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop&auto=format",
                url: "https://www.planetminecraft.com/project/epic-adventure-map/",
                author: "MapMaster",
                date: "2024-01-10"
            },
            {
                id: 3,
                title: "SkyBlock Server",
                description: "Servidor SkyBlock con economía activa, misiones diarias y eventos semanales.",
                category: "servers",
                image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=200&fit=crop&auto=format",
                url: "skyblock.server.com",
                author: "ServerPro",
                date: "2024-01-05"
            },
            {
                id: 4,
                title: "Redstone Masterclass",
                description: "Tutorial completo de redstone desde lo básico hasta construcciones avanzadas.",
                category: "videos",
                image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=200&fit=crop&auto=format",
                url: "https://youtube.com/watch?v=redstone-tutorial",
                author: "RedstoneMaster",
                date: "2024-01-01"
            },
            {
                id: 5,
                title: "Premium Hosting",
                description: "Servicio de hosting premium con 99.9% uptime, soporte 24/7 y backups automáticos.",
                category: "host",
                image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=200&fit=crop&auto=format",
                url: "https://hostingminecraft.com/premium",
                author: "HostPro",
                date: "2023-12-28"
            }
        ];
        
        this.filterPosts('all');
    }
    
    setupEventListeners() {
        // Menú hamburguesa
        const menuToggle = document.getElementById('menuToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (menuToggle && navMenu) {
            menuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
            
            // Cerrar menú al hacer clic en un enlace
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                });
            });
        }
        
        // Botón de subir
        const uploadBtn = document.getElementById('uploadBtn');
        if (uploadBtn) {
            uploadBtn.addEventListener('click', () => this.handleUpload());
        }
        
        // User menu
        const userMenuBtn = document.getElementById('userMenuBtn');
        if (userMenuBtn) {
            userMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const dropdown = document.getElementById('userDropdown');
                dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
            });
        }
        
        // Cerrar dropdown al hacer clic fuera
        document.addEventListener('click', () => {
            const dropdown = document.getElementById('userDropdown');
            if (dropdown) dropdown.style.display = 'none';
        });
        
        // Botón de upload en hero
        document.querySelectorAll('.btn-secondary').forEach(btn => {
            if (btn.textContent.includes('Subir Contenido')) {
                btn.addEventListener('click', () => this.handleUpload());
            }
        });
    }
    
    filterPosts(category) {
        this.currentFilter = category;
        
        // Actualizar botones activos
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelectorAll('.filter-btn').forEach(btn => {
            if (btn.textContent.includes(category.charAt(0).toUpperCase() + category.slice(1)) || 
                (category === 'all' && btn.textContent.includes('Todo'))) {
                btn.classList.add('active');
            }
        });
        
        // Filtrar posts
        if (category === 'all') {
            this.filteredPosts = [...this.currentPosts];
        } else {
            this.filteredPosts = this.currentPosts.filter(post => post.category === category);
        }
        
        this.displayPosts();
    }
    
    displayPosts() {
        const container = document.getElementById('postsContainer');
        if (!container) return;
        
        if (this.filteredPosts.length === 0) {
            container.innerHTML = `
                <div class="loading">
                    <i class="fas fa-box-open" style="font-size: 4rem; color: #00ff00; margin-bottom: 1rem;"></i>
                    <h3>No hay contenido disponible</h3>
                    <p>¡Sé el primero en subir contenido!</p>
                    <button class="btn-primary pixel-btn" onclick="minecraftHub.handleUpload()" style="margin-top: 1rem;">
                        <i class="fas fa-plus"></i> Subir Contenido
                    </button>
                </div>
            `;
            return;
        }
        
        let html = '';
        
        this.filteredPosts.forEach(post => {
            const isEditor = this.currentUser?.isEditor;
            
            html += `
                <div class="pixel-card" data-post-id="${post.id}">
                    <div class="card-header">
                        <img src="${post.image}" alt="${post.title}" 
                             onerror="this.src='https://via.placeholder.com/400x200/00ff00/000000?text=${post.category}'">
                        <span class="card-category">${post.category}</span>
                        ${isEditor ? `
                            <div class="card-actions-admin">
                                <button class="btn-edit" onclick="minecraftHub.editPost(${post.id})" 
                                        title="Editar">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn-delete" onclick="minecraftHub.deletePost(${post.id})" 
                                        title="Eliminar">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        ` : ''}
                    </div>
                    <div class="card-content">
                        <h3 class="card-title">${post.title}</h3>
                        <p class="card-description">${post.description.length > 100 ? 
                            post.description.substring(0, 100) + '...' : post.description}</p>
                        <div class="card-stats">
                            <span><i class="fas fa-user"></i> ${post.author}</span>
                            <span><i class="fas fa-calendar"></i> ${post.date}</span>
                            <span><i class="fas fa-tag"></i> ${post.category}</span>
                        </div>
                        <div class="card-actions">
                            <button class="card-btn btn-download" onclick="minecraftHub.viewPost(${post.id})">
                                <i class="fas fa-external-link-alt"></i> Visitar
                            </button>
                            <button class="card-btn btn-details" onclick="minecraftHub.showPostDetails(${post.id})">
                                <i class="fas fa-info-circle"></i> Detalles
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    }
    
    showPostDetails(postId) {
        const post = this.currentPosts.find(p => p.id === postId);
        if (!post) return;
        
        const modal = document.getElementById('postModal');
        const isEditor = this.currentUser?.isEditor;
        
        document.getElementById('modalTitle').textContent = post.title;
        document.getElementById('modalImage').src = post.image;
        document.getElementById('modalImage').onerror = function() {
            this.src = 'https://via.placeholder.com/400x200/00ff00/000000?text=' + post.category;
        };
        document.getElementById('modalDate').textContent = post.date;
        document.getElementById('modalAuthor').textContent = post.author;
        document.getElementById('modalCategory').textContent = post.category;
        document.getElementById('modalLink').textContent = post.url.replace('https://', '').replace('http://', '');
        document.getElementById('modalDescription').textContent = post.description;
        
        // Guardar ID para descarga
        document.getElementById('modalDownloadBtn').dataset.postId = postId;
        
        // Mostrar/ocultar botones de edición
        const editBtn = document.getElementById('modalEditBtn');
        const deleteBtn = document.getElementById('modalDeleteBtn');
        
        if (isEditor) {
            editBtn.style.display = 'inline-block';
            deleteBtn.style.display = 'inline-block';
            editBtn.dataset.postId = postId;
            deleteBtn.dataset.postId = postId;
        } else {
            editBtn.style.display = 'none';
            deleteBtn.style.display = 'none';
        }
        
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    viewPost(postId) {
        const post = this.currentPosts.find(p => p.id === postId);
        if (post && post.url) {
            window.open(post.url, '_blank');
        }
    }
    
    handleModalDownload() {
        const postId = document.getElementById('modalDownloadBtn').dataset.postId;
        this.viewPost(parseInt(postId));
    }
    
    handleUpload() {
        if (!this.currentUser || !this.currentUser.isEditor) {
            this.showLoginModal();
        } else {
            this.showUploadModal();
        }
    }
    
    showLoginModal() {
        const modal = document.getElementById('loginModal');
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Focus en input
        setTimeout(() => {
            document.getElementById('passwordInput').focus();
        }, 100);
    }
    
    closeLoginModal() {
        document.getElementById('loginModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('passwordInput').value = '';
    }
    
    verifyPassword() {
        const password = document.getElementById('passwordInput').value;
        
        if (password === this.MASTER_PASSWORD) {
            // Crear usuario editor
            this.currentUser = {
                username: 'Editor',
                isEditor: true,
                isAdmin: false
            };
            
            // Guardar en localStorage
            localStorage.setItem('minecraft_user', JSON.stringify(this.currentUser));
            
            // Actualizar UI
            this.updateUIForLoggedUser();
            
            // Cerrar modal
            this.closeLoginModal();
            
            // Mostrar notificación
            this.showNotification('✅ ¡Acceso de editor concedido!', 'success');
            
            // Mostrar modal de subida
            setTimeout(() => {
                this.showUploadModal();
            }, 500);
            
        } else {
            // Contraseña incorrecta - NO mostrar cuál es
            this.showNotification('❌ Contraseña incorrecta', 'error');
            document.getElementById('passwordInput').value = '';
            document.getElementById('passwordInput').focus();
        }
    }
    
    showUploadModal(postId = null) {
        const modal = document.getElementById('uploadModal');
        const form = document.getElementById('postForm');
        const title = document.getElementById('uploadModalTitle');
        
        if (postId) {
            // Modo edición
            this.editingPost = this.currentPosts.find(p => p.id === postId);
            if (this.editingPost) {
                title.innerHTML = '<i class="fas fa-edit"></i> Editar Publicación';
                document.getElementById('postTitle').value = this.editingPost.title;
                document.getElementById('postDescription').value = this.editingPost.description;
                document.getElementById('postCategory').value = this.editingPost.category;
                document.getElementById('postUrl').value = this.editingPost.url;
                
                // Mostrar preview de imagen
                const preview = document.getElementById('imagePreview');
                preview.innerHTML = `
                    <img src="${this.editingPost.image}" style="max-width: 200px; border: 2px solid #00ff00;">
                    <p style="color: #888; font-size: 0.9rem;">Imagen actual</p>
                `;
            }
        } else {
            // Modo creación
            this.editingPost = null;
            title.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Subir Contenido';
            form.reset();
            document.getElementById('imagePreview').innerHTML = '';
        }
        
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    closeUploadModal() {
        document.getElementById('uploadModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        this.editingPost = null;
        document.getElementById('postForm').reset();
        document.getElementById('imagePreview').innerHTML = '';
    }
    
    submitPost(event) {
        event.preventDefault();
        
        const title = document.getElementById('postTitle').value.trim();
        const description = document.getElementById('postDescription').value.trim();
        const category = document.getElementById('postCategory').value;
        const url = document.getElementById('postUrl').value.trim();
        
        if (!title || !description || !category || !url) {
            this.showNotification('❌ Todos los campos son obligatorios', 'error');
            return;
        }
        
        if (this.editingPost) {
            // Editar publicación existente
            const index = this.currentPosts.findIndex(p => p.id === this.editingPost.id);
            if (index !== -1) {
                this.currentPosts[index] = {
                    ...this.currentPosts[index],
                    title,
                    description,
                    category,
                    url,
                    // Mantener la imagen existente si no se cambia
                    image: this.currentPosts[index].image
                };
                
                this.showNotification('✅ Publicación actualizada correctamente', 'success');
            }
        } else {
            // Crear nueva publicación
            const newPost = {
                id: Date.now(), // ID único basado en timestamp
                title,
                description,
                category,
                url,
                image: 'https://via.placeholder.com/400x200/00ff00/000000?text=' + category,
                author: this.currentUser.username || 'Editor',
                date: new Date().toISOString().split('T')[0]
            };
            
            this.currentPosts.unshift(newPost);
            this.showNotification('✅ Publicación creada correctamente', 'success');
        }
        
        // Actualizar vista
        this.filterPosts(this.currentFilter);
        this.updateStats();
        
        // Cerrar modal
        this.closeUploadModal();
    }
    
    editPost(postId) {
        if (!this.currentUser?.isEditor) {
            this.showNotification('❌ Necesitas ser editor para editar contenido', 'error');
            return;
        }
        
        this.showUploadModal(postId);
    }
    
    deletePost(postId) {
        if (!this.currentUser?.isEditor) {
            this.showNotification('❌ Necesitas ser editor para eliminar contenido', 'error');
            return;
        }
        
        if (confirm('¿Estás seguro de que quieres eliminar esta publicación?')) {
            const index = this.currentPosts.findIndex(p => p.id === postId);
            if (index !== -1) {
                this.currentPosts.splice(index, 1);
                this.filterPosts(this.currentFilter);
                this.updateStats();
                this.showNotification('✅ Publicación eliminada correctamente', 'success');
                this.closeModal(); // Cerrar modal si está abierto
            }
        }
    }
    
    closeModal() {
        document.getElementById('postModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    updateUIForLoggedUser() {
        const guestUser = document.getElementById('guestUser');
        const loggedUser = document.getElementById('loggedUser');
        const usernameDisplay = document.getElementById('usernameDisplay');
        
        if (guestUser) guestUser.style.display = 'none';
        if (loggedUser) loggedUser.style.display = 'block';
        if (usernameDisplay) usernameDisplay.textContent = this.currentUser.username;
    }
    
    updateStats() {
        // Actualizar estadísticas
        document.getElementById('totalDownloads').textContent = 
            this.currentPosts.length * 100; // Simulado
        document.getElementById('totalUsers').textContent = 
            this.currentUser ? '1' : '0'; // Simulado
        document.getElementById('totalPosts').textContent = this.currentPosts.length;
        document.getElementById('totalEditors').textContent = 
            this.currentUser?.isEditor ? '1' : '0';
    }
    
    showNotification(message, type = 'info') {
        const container = document.getElementById('notificationContainer') || 
                         document.createElement('div');
        
        if (!container.id) {
            container.id = 'notificationContainer';
            document.body.appendChild(container);
        }
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(notification);
        
        // Eliminar después de 3 segundos
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    // Funciones públicas para uso en HTML
    scrollToContent() {
        document.querySelector('.posts-container').scrollIntoView({ 
            behavior: 'smooth' 
        });
    }
    
    logout() {
        this.currentUser = null;
        localStorage.removeItem('minecraft_user');
        
        const guestUser = document.getElementById('guestUser');
        const loggedUser = document.getElementById('loggedUser');
        
        if (guestUser) guestUser.style.display = 'block';
        if (loggedUser) loggedUser.style.display = 'none';
        
        this.showNotification('👋 Sesión cerrada correctamente', 'success');
    }
    
    previewImage(event) {
        const input = event.target;
        const preview = document.getElementById('imagePreview');
        
        if (input.files && input.files[0]) {
            const reader = new FileReader();
            
            reader.onload = function(e) {
                preview.innerHTML = `
                    <img src="${e.target.result}" style="max-width: 200px; border: 2px solid #00ff00;">
                    <p style="color: #888; font-size: 0.9rem;">Vista previa</p>
                `;
            };
            
            reader.readAsDataURL(input.files[0]);
        }
    }
}

// Inicializar la aplicación
const minecraftHub = new MinecraftHub();

// Funciones globales para uso en HTML
window.filterPosts = (category) => minecraftHub.filterPosts(category);
window.showPostDetails = (id) => minecraftHub.showPostDetails(id);
window.handleUpload = () => minecraftHub.handleUpload();
window.verifyPassword = () => minecraftHub.verifyPassword();
window.closeLoginModal = () => minecraftHub.closeLoginModal();
window.closeUploadModal = () => minecraftHub.closeUploadModal();
window.closeModal = () => minecraftHub.closeModal();
window.handleModalDownload = () => minecraftHub.handleModalDownload();
window.editPost = () => {
    const postId = document.getElementById('modalEditBtn').dataset.postId;
    if (postId) minecraftHub.editPost(parseInt(postId));
};
window.deletePost = () => {
    const postId = document.getElementById('modalDeleteBtn').dataset.postId;
    if (postId) minecraftHub.deletePost(parseInt(postId));
};
window.scrollToContent = () => minecraftHub.scrollToContent();
window.logout = () => minecraftHub.logout();

// Función para preview de imagen
window.previewImage = (event) => minecraftHub.previewImage(event);

// Función para submit de formulario
window.submitPost = (event) => minecraftHub.submitPost(event);

// Funciones de ejemplo para otros botones
window.showCommunityRules = () => minecraftHub.showNotification('📜 Reglas de la comunidad cargadas', 'info');
window.showContributors = () => minecraftHub.showNotification('👥 Información de contribuyentes', 'info');
window.showDiscord = () => {
    window.open('https://discord.gg/minecraft', '_blank');
    minecraftHub.showNotification('🎮 Redirigiendo a Discord...', 'success');
};
window.showForum = () => minecraftHub.showNotification('💬 Foro de discusión', 'info');
window.showHelp = () => minecraftHub.showNotification('❓ Centro de ayuda', 'info');
window.showFAQ = () => minecraftHub.showNotification('📋 Preguntas frecuentes', 'info');
window.showContact = () => minecraftHub.showNotification('📧 Información de contacto', 'info');
window.showReport = () => minecraftHub.showNotification('🚨 Sistema de reportes', 'info');

// Cerrar menú al hacer clic fuera
document.addEventListener('click', (event) => {
    const navMenu = document.getElementById('navMenu');
    const menuToggle = document.getElementById('menuToggle');
    
    if (navMenu && menuToggle && 
        !navMenu.contains(event.target) && 
        !menuToggle.contains(event.target) &&
        navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
});

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Asegurar que el menú esté cerrado en móviles al cargar
    if (window.innerWidth <= 768) {
        const navMenu = document.getElementById('navMenu');
        if (navMenu) navMenu.classList.remove('active');
    }
});

console.log('🔑 Contraseña de editor: DevZynx321');
console.log('💡 Sistema listo - Todos los botones funcionan');