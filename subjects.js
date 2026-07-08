const subjectsData = [
    { code: "24EI301", name: "Process Control", icon: "settings-2", color: "blue" },
    { code: "24EI302", name: "Digital Signal Processing", icon: "cpu", color: "purple" },
    { code: "24EI303", name: "VLSI Design", icon: "microchip", color: "pink" },
    { code: "24EI310C", name: "Robotics and Control", icon: "bot", color: "orange" },
    { code: "24UC302", name: "Environmental Science", icon: "leaf", color: "green" },
    { code: "24EI381", name: "EPICS", icon: "lightbulb", color: "yellow" },
    { code: "24EI382", name: "Digital System Design Using Verilog", icon: "code", color: "indigo" },
    { code: "24EI383", name: "Process Control Laboratory", icon: "flask-conical", color: "cyan" },
    { code: "24EI384", name: "Virtual Instrumentation Laboratory", icon: "monitor", color: "rose" },
    { code: "TP-SS", name: "Training & Placement (Soft Skills)", icon: "users", color: "emerald" }
];

const mockFiles = {
    "Notes": [
        { name: "Unit 1 - Introduction.pdf", type: "pdf", date: "2025-01-15" },
        { name: "Unit 2 - Advanced Concepts.docx", type: "docx", date: "2025-02-02" },
        { name: "Lecture Notes - Week 5.pdf", type: "pdf", date: "2025-02-10" }
    ],
    "PDFs": [
        { name: "Reference Textbook.pdf", type: "pdf", date: "2025-01-01" },
        { name: "Standard Operating Procedures.pdf", type: "pdf", date: "2025-01-20" }
    ],
    "PPTs": [
        { name: "Presentation - Control Systems.pptx", type: "ppt", date: "2025-02-05" },
        { name: "Case Study - Robotics.pptx", type: "ppt", date: "2025-02-12" }
    ],
    "Images": [
        { name: "Circuit Diagram.png", type: "image", date: "2025-01-25" },
        { name: "Block Diagram.jpg", type: "image", date: "2025-01-26" }
    ]
};

window.renderSubjectsSection = function() {
    const mainArea = document.getElementById('main-content-area');
    
    mainArea.innerHTML = `
        <div class="space-y-8">
            <div>
                <h2 class="text-3xl font-bold text-white tracking-tight">Academic Subjects</h2>
                <p class="text-gray-400 mt-1">Access study materials, notes, and resources for your courses.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${subjectsData.map(sub => `
                    <div onclick="openSubjectDetails('${sub.code}', '${sub.name}')" class="glass-card p-8 rounded-[2rem] border border-white/5 subject-card cursor-pointer group relative overflow-hidden">
                        <div class="absolute top-0 right-0 w-32 h-32 bg-accent-${sub.color || 'blue'}/5 blur-3xl rounded-full -mr-10 -mt-10 group-hover:bg-accent-${sub.color || 'blue'}/10 transition-all"></div>
                        
                        <div class="w-14 h-14 rounded-2xl bg-accent-${sub.color || 'blue'}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                            <i data-lucide="${sub.icon}" class="text-accent-${sub.color || 'blue'} w-7 h-7"></i>
                        </div>
                        
                        <span class="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2 block">${sub.code}</span>
                        <h3 class="text-xl font-bold text-white leading-tight group-hover:text-accent-${sub.color || 'blue'} transition-colors">${sub.name}</h3>
                        
                        <div class="mt-8 flex items-center justify-between">
                            <div class="flex -space-x-2">
                                <div class="w-8 h-8 rounded-full border-2 border-dark-200 bg-gray-800 flex items-center justify-center text-[10px] font-bold text-white">N</div>
                                <div class="w-8 h-8 rounded-full border-2 border-dark-200 bg-gray-700 flex items-center justify-center text-[10px] font-bold text-white">P</div>
                                <div class="w-8 h-8 rounded-full border-2 border-dark-200 bg-gray-600 flex items-center justify-center text-[10px] font-bold text-white">+3</div>
                            </div>
                            <span class="text-xs font-bold text-accent-${sub.color || 'blue'} flex items-center gap-1">
                                View Materials <i data-lucide="arrow-right" class="w-3 h-3"></i>
                            </span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    lucide.createIcons();
};

window.openSubjectDetails = function(code, name) {
    const content = `
        <div class="space-y-8">
            <div class="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div class="w-12 h-12 rounded-xl bg-accent-blue/20 flex items-center justify-center">
                    <i data-lucide="folder-open" class="text-accent-blue w-6 h-6"></i>
                </div>
                <div>
                    <h4 class="text-white font-bold">${code}</h4>
                    <p class="text-xs text-gray-400">${name}</p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                ${Object.keys(mockFiles).map(category => `
                    <div class="space-y-4">
                        <h5 class="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                            <i data-lucide="${getCategoryIcon(category)}" class="w-4 h-4"></i>
                            ${category}
                        </h5>
                        <div class="space-y-2">
                            ${mockFiles[category].map(file => `
                                <div onclick="viewFile('${file.name}', '${file.type}')" class="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 cursor-pointer group transition-all">
                                    <div class="flex items-center gap-3">
                                        <i data-lucide="${getFileIcon(file.type)}" class="w-4 h-4 text-gray-400 group-hover:text-white"></i>
                                        <span class="text-sm text-gray-300 group-hover:text-white truncate max-w-[150px] md:max-w-xs">${file.name}</span>
                                    </div>
                                    <i data-lucide="eye" class="w-4 h-4 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity"></i>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    window.openModal(name, content);
};

function getCategoryIcon(cat) {
    switch(cat) {
        case 'Notes': return 'file-text';
        case 'PDFs': return 'book';
        case 'PPTs': return 'presentation';
        case 'Images': return 'image';
        default: return 'folder';
    }
}

function getFileIcon(type) {
    switch(type) {
        case 'pdf': return 'file-text';
        case 'docx': return 'file-text';
        case 'ppt': return 'presentation';
        case 'image': return 'image';
        default: return 'file';
    }
}

window.viewFile = function(name, type) {
    const viewerHtml = `
        <div class="flex flex-col gap-4 h-full">
            <div class="flex items-center justify-between bg-black/40 p-3 rounded-xl border border-white/5">
                <span class="text-sm font-medium text-gray-300 flex items-center gap-2">
                    <i data-lucide="shield-check" class="w-4 h-4 text-green-500"></i>
                    Secure View Mode (Download Disabled)
                </span>
                <span class="text-xs text-gray-500">${name}</span>
            </div>
            <div class="file-viewer-container flex items-center justify-center bg-dark-400 border border-white/5">
                ${type === 'image' 
                    ? `<img src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1000&auto=format&fit=crop" alt="Mock Content" class="max-w-full max-h-full object-contain">`
                    : `<div class="text-center p-10">
                         <i data-lucide="file-text" class="w-16 h-16 text-gray-700 mx-auto mb-4"></i>
                         <h3 class="text-xl font-bold text-white mb-2">Secure PDF Viewer</h3>
                         <p class="text-gray-400 max-w-xs mx-auto">This is a simulated secure viewer for <b>${name}</b>. In a production environment, this would load the file content via a secure blob URL with print/download protections.</p>
                       </div>`
                }
            </div>
        </div>
    `;
    
    // We open another modal or replace content? Let's use a nested modal-like view
    const modalBody = document.getElementById('modal-body');
    const oldContent = modalBody.innerHTML;
    const oldTitle = document.getElementById('modal-title').textContent;
    
    modalBody.innerHTML = viewerHtml;
    document.getElementById('modal-title').innerHTML = `
        <button onclick="backToSubject('${oldTitle}', \`${oldContent.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`)" class="mr-3 text-gray-400 hover:text-white transition-colors">
            <i data-lucide="arrow-left" class="w-5 h-5 inline"></i>
        </button>
        ${name}
    `;
    lucide.createIcons();
};

window.backToSubject = function(title, content) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = content;
    lucide.createIcons();
};
