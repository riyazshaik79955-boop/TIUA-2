document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const sidebar = document.getElementById('sidebar');
    const openSidebarBtn = document.getElementById('open-sidebar');
    const closeSidebarBtn = document.getElementById('close-sidebar');
    const navLinks = document.querySelectorAll('.nav-link');
    const greetingEl = document.getElementById('greeting');
    const datetimeEl = document.getElementById('current-datetime');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');
    const closeModalBtn = document.getElementById('close-modal');

    // --- Sidebar Toggle ---
    openSidebarBtn.addEventListener('click', () => {
        sidebar.classList.add('open');
        sidebar.classList.remove('-translate-x-full');
    });

    closeSidebarBtn.addEventListener('click', () => {
        sidebar.classList.remove('open');
        sidebar.classList.add('-translate-x-full');
    });

    // --- Greeting & Time ---
    function updateGreeting() {
        const now = new Date();
        const hour = now.getHours();
        const studentName = "Riyaz";
        let greeting = "";
        let emoji = "";

        if (hour >= 5 && hour < 12) {
            greeting = "Good Morning";
            emoji = "🌅";
        } else if (hour >= 12 && hour < 17) {
            greeting = "Good Afternoon";
            emoji = "☀️";
        } else if (hour >= 17 && hour < 21) {
            greeting = "Good Evening";
            emoji = "🌆";
        } else {
            greeting = "Good Night";
            emoji = "🌙";
        }

        greetingEl.innerHTML = `${emoji} ${greeting}, ${studentName} 👋`;

        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        datetimeEl.textContent = now.toLocaleDateString('en-US', options);
    }

    updateGreeting();
    setInterval(updateGreeting, 1000);

    // --- Navigation ---
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const section = link.getAttribute('data-section');
            if (!section) return;

            e.preventDefault();
            
            // Update Active State
            navLinks.forEach(l => {
                l.classList.remove('active', 'bg-white/5', 'text-white');
                l.classList.add('text-gray-400');
            });
            link.classList.add('active');
            link.classList.remove('text-gray-400');

            // Close sidebar on mobile
            if (window.innerWidth < 1024) {
                sidebar.classList.remove('open');
                sidebar.classList.add('-translate-x-full');
            }

            // Route to section
            renderSection(section);
        });
    });

    function renderSection(sectionId) {
        const mainArea = document.getElementById('main-content-area');
        mainArea.innerHTML = ''; // Clear current
        
        // Add animation class
        mainArea.classList.remove('animate-fade-in');
        void mainArea.offsetWidth; // Trigger reflow
        mainArea.classList.add('animate-fade-in');

        switch(sectionId) {
            case 'dashboard':
                location.reload(); // Simple way to reset to dashboard for now
                break;
            case 'timetable':
                if (window.renderTimetableSection) window.renderTimetableSection();
                break;
            case 'subjects':
                if (window.renderSubjectsSection) window.renderSubjectsSection();
                break;
            case 'papers':
                if (window.renderPapersSection) window.renderPapersSection();
                break;
            case 'calculator':
                if (window.renderCalculatorSection) window.renderCalculatorSection();
                break;
            case 'profile':
                renderProfileSection();
                break;
            case 'settings':
                renderSettingsSection();
                break;
            default:
                mainArea.innerHTML = `<div class="text-center py-20"><h2 class="text-2xl font-bold text-white">${sectionId.toUpperCase()} Section</h2><p class="text-gray-400 mt-2">Coming soon...</p></div>`;
        }
    }

    function renderProfileSection() {
        const mainArea = document.getElementById('main-content-area');
        mainArea.innerHTML = `
            <div class="max-w-4xl mx-auto space-y-8">
                <div class="glass-card p-10 rounded-[3rem] border border-white/5 relative overflow-hidden text-center">
                    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-accent-blue/10 blur-[100px] -z-10"></div>
                    <div class="w-32 h-32 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple p-1 mx-auto mb-6">
                        <div class="w-full h-full rounded-full bg-dark-200 flex items-center justify-center overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Riyaz" alt="Avatar" class="w-full h-full object-cover">
                        </div>
                    </div>
                    <h2 class="text-3xl font-black text-white">Riyaz</h2>
                    <p class="text-accent-blue font-bold uppercase tracking-widest text-xs mt-2">B.Tech Electronics & Instrumentation</p>
                    
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
                        <div class="p-4 rounded-2xl bg-white/5 border border-white/5">
                            <p class="text-[10px] font-black text-gray-500 uppercase tracking-widest">Roll No</p>
                            <p class="text-white font-bold mt-1">22EI042</p>
                        </div>
                        <div class="p-4 rounded-2xl bg-white/5 border border-white/5">
                            <p class="text-[10px] font-black text-gray-500 uppercase tracking-widest">Semester</p>
                            <p class="text-white font-bold mt-1">VI</p>
                        </div>
                        <div class="p-4 rounded-2xl bg-white/5 border border-white/5">
                            <p class="text-[10px] font-black text-gray-500 uppercase tracking-widest">Attendance</p>
                            <p class="text-green-500 font-bold mt-1">85.4%</p>
                        </div>
                        <div class="p-4 rounded-2xl bg-white/5 border border-white/5">
                            <p class="text-[10px] font-black text-gray-500 uppercase tracking-widest">CGPA</p>
                            <p class="text-yellow-500 font-bold mt-1">9.2</p>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="glass-card p-6 rounded-3xl border border-white/5 space-y-4">
                        <h3 class="text-lg font-bold text-white flex items-center gap-2">
                            <i data-lucide="mail" class="w-5 h-5 text-accent-blue"></i> Contact Info
                        </h3>
                        <div class="space-y-3">
                            <div>
                                <p class="text-[10px] text-gray-500 uppercase font-bold">Email Address</p>
                                <p class="text-sm text-gray-300">riyaz.student@college.edu</p>
                            </div>
                            <div>
                                <p class="text-[10px] text-gray-500 uppercase font-bold">Phone Number</p>
                                <p class="text-sm text-gray-300">+91 98765 43210</p>
                            </div>
                        </div>
                    </div>
                    <div class="glass-card p-6 rounded-3xl border border-white/5 space-y-4">
                        <h3 class="text-lg font-bold text-white flex items-center gap-2">
                            <i data-lucide="shield" class="w-5 h-5 text-accent-purple"></i> Account Security
                        </h3>
                        <button class="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-bold transition-all text-left px-4 flex justify-between items-center">
                            Change Password <i data-lucide="chevron-right" class="w-4 h-4"></i>
                        </button>
                        <button class="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-bold transition-all text-left px-4 flex justify-between items-center">
                            Two-Factor Auth <span class="text-[10px] bg-green-500/20 text-green-500 px-2 py-0.5 rounded-full">Active</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        lucide.createIcons();
    }

    function renderSettingsSection() {
        const mainArea = document.getElementById('main-content-area');
        mainArea.innerHTML = `
            <div class="max-w-4xl mx-auto space-y-8">
                <div>
                    <h2 class="text-3xl font-bold text-white tracking-tight">Portal Settings</h2>
                    <p class="text-gray-400 mt-1">Customize your experience and manage preferences.</p>
                </div>

                <div class="glass-card rounded-[2rem] border border-white/5 divide-y divide-white/5">
                    <div class="p-6 flex items-center justify-between">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center">
                                <i data-lucide="moon" class="text-accent-blue w-5 h-5"></i>
                            </div>
                            <div>
                                <p class="text-white font-bold">Dark Mode</p>
                                <p class="text-xs text-gray-500">Enable premium dark theme interface</p>
                            </div>
                        </div>
                        <div class="w-12 h-6 bg-accent-blue rounded-full relative cursor-pointer">
                            <div class="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                        </div>
                    </div>
                    <div class="p-6 flex items-center justify-between">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 rounded-xl bg-accent-purple/10 flex items-center justify-center">
                                <i data-lucide="bell" class="text-accent-purple w-5 h-5"></i>
                            </div>
                            <div>
                                <p class="text-white font-bold">Push Notifications</p>
                                <p class="text-xs text-gray-500">Get alerts for new materials and exams</p>
                            </div>
                        </div>
                        <div class="w-12 h-6 bg-white/10 rounded-full relative cursor-pointer">
                            <div class="absolute left-1 top-1 w-4 h-4 bg-gray-400 rounded-full"></div>
                        </div>
                    </div>
                    <div class="p-6 flex items-center justify-between">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 rounded-xl bg-accent-pink/10 flex items-center justify-center">
                                <i data-lucide="languages" class="text-accent-pink w-5 h-5"></i>
                            </div>
                            <div>
                                <p class="text-white font-bold">Language</p>
                                <p class="text-xs text-gray-500">Select your preferred language</p>
                            </div>
                        </div>
                        <span class="text-sm font-bold text-gray-400">English (US)</span>
                    </div>
                </div>
            </div>
        `;
        lucide.createIcons();
    }

    // --- Modal Logic ---
    window.openModal = function(title, contentHtml) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-body').innerHTML = contentHtml;
        modalOverlay.classList.remove('hidden');
        setTimeout(() => {
            modalContent.classList.remove('scale-95', 'opacity-0');
            modalContent.classList.add('scale-100', 'opacity-100');
        }, 10);
        document.body.style.overflow = 'hidden';
        lucide.createIcons();
    };

    window.closeModal = function() {
        modalContent.classList.remove('scale-100', 'opacity-100');
        modalContent.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            modalOverlay.classList.add('hidden');
            document.body.style.overflow = '';
        }, 300);
    };

    closeModalBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Initialize Dashboard Timetable
    if (window.initDashboardSchedule) window.initDashboardSchedule();
});
