// Reuse subjects list but for question papers
window.renderPapersSection = function() {
    const mainArea = document.getElementById('main-content-area');
    
    mainArea.innerHTML = `
        <div class="space-y-8">
            <div>
                <h2 class="text-3xl font-bold text-white tracking-tight">Question Papers</h2>
                <p class="text-gray-400 mt-1">Previous year questions and model papers for all subjects.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${subjectsData.map(sub => `
                    <div onclick="openPaperDetails('${sub.code}', '${sub.name}')" class="glass-card p-8 rounded-[2rem] border border-white/5 subject-card cursor-pointer group relative overflow-hidden">
                        <div class="absolute top-0 right-0 w-32 h-32 bg-accent-${sub.color || 'blue'}/5 blur-3xl rounded-full -mr-10 -mt-10 group-hover:bg-accent-${sub.color || 'blue'}/10 transition-all"></div>
                        
                        <div class="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-accent-${sub.color || 'blue'}/20 transition-all duration-500">
                            <i data-lucide="file-text" class="text-gray-400 group-hover:text-accent-${sub.color || 'blue'} w-7 h-7"></i>
                        </div>
                        
                        <span class="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2 block">${sub.code}</span>
                        <h3 class="text-xl font-bold text-white leading-tight group-hover:text-accent-${sub.color || 'blue'} transition-colors">${sub.name}</h3>
                        
                        <div class="mt-8 flex items-center justify-between">
                            <span class="text-xs font-medium text-gray-400">8 Papers Available</span>
                            <span class="text-xs font-bold text-accent-${sub.color || 'blue'} flex items-center gap-1">
                                Open Repository <i data-lucide="chevron-right" class="w-3 h-3"></i>
                            </span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    lucide.createIcons();
};

window.openPaperDetails = function(code, name) {
    const years = ["2024", "2023", "2022", "2021"];
    const types = ["Mid 1", "Mid 2", "Semester"];
    
    const content = `
        <div class="space-y-6">
            <div class="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                <div class="w-12 h-12 rounded-xl bg-accent-purple/20 flex items-center justify-center">
                    <i data-lucide="archive" class="text-accent-purple w-6 h-6"></i>
                </div>
                <div>
                    <h4 class="text-white font-bold">${code} Papers</h4>
                    <p class="text-xs text-gray-400">${name}</p>
                </div>
            </div>

            <div class="space-y-6">
                ${years.map(year => `
                    <div class="space-y-3">
                        <h5 class="text-xs font-black text-gray-500 uppercase tracking-widest">${year} Academic Year</h5>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            ${types.map(type => `
                                <div onclick="viewFile('${code}_${year}_${type.replace(' ', '')}.pdf', 'pdf')" class="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 cursor-pointer group transition-all">
                                    <div class="flex items-center gap-3 mb-2">
                                        <div class="w-8 h-8 rounded-lg bg-dark-300 flex items-center justify-center">
                                            <i data-lucide="file-text" class="w-4 h-4 text-gray-500 group-hover:text-white"></i>
                                        </div>
                                        <span class="text-sm font-bold text-white">${type}</span>
                                    </div>
                                    <p class="text-[10px] text-gray-500 uppercase font-bold">PDF Document</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    window.openModal(`Question Papers: ${name}`, content);
};
