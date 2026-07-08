window.renderCalculatorSection = function() {
    const mainArea = document.getElementById('main-content-area');
    
    mainArea.innerHTML = `
        <div class="space-y-8">
            <div>
                <h2 class="text-3xl font-bold text-white tracking-tight">Internal Marks Calculator</h2>
                <p class="text-gray-400 mt-1">Calculate your final internal marks based on CT, MID, and Assignment scores.</p>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <!-- Calculator Form -->
                <div class="lg:col-span-2 space-y-6">
                    <div class="glass-card p-8 rounded-[2rem] border border-white/5 space-y-6">
                        <div class="space-y-2">
                            <label class="text-sm font-bold text-gray-400 uppercase tracking-widest">Select Subject</label>
                            <select id="calc-subject" class="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all">
                                ${subjectsData.map(sub => `<option value="${sub.code}">${sub.name} (${sub.code})</option>`).join('')}
                            </select>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="space-y-4">
                                <h4 class="text-xs font-black text-accent-blue uppercase tracking-[0.2em]">Class Tests (CT)</h4>
                                <div class="space-y-3">
                                    <div>
                                        <label class="text-xs text-gray-500 block mb-1">CT 1 Marks</label>
                                        <input type="number" id="ct1" placeholder="Max 20" class="w-full bg-dark-400 border border-white/5 rounded-xl px-4 py-3 text-white focus:border-accent-blue outline-none transition-all">
                                    </div>
                                    <div>
                                        <label class="text-xs text-gray-500 block mb-1">CT 2 Marks</label>
                                        <input type="number" id="ct2" placeholder="Max 20" class="w-full bg-dark-400 border border-white/5 rounded-xl px-4 py-3 text-white focus:border-accent-blue outline-none transition-all">
                                    </div>
                                </div>
                            </div>
                            <div class="space-y-4">
                                <h4 class="text-xs font-black text-accent-purple uppercase tracking-[0.2em]">Mid Exams (MID)</h4>
                                <div class="space-y-3">
                                    <div>
                                        <label class="text-xs text-gray-500 block mb-1">MID 1 Marks</label>
                                        <input type="number" id="mid1" placeholder="Max 30" class="w-full bg-dark-400 border border-white/5 rounded-xl px-4 py-3 text-white focus:border-accent-purple outline-none transition-all">
                                    </div>
                                    <div>
                                        <label class="text-xs text-gray-500 block mb-1">MID 2 Marks</label>
                                        <input type="number" id="mid2" placeholder="Max 30" class="w-full bg-dark-400 border border-white/5 rounded-xl px-4 py-3 text-white focus:border-accent-purple outline-none transition-all">
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="space-y-2">
                            <label class="text-sm font-bold text-gray-400 uppercase tracking-widest">Assignment Marks</label>
                            <input type="number" id="assignment" placeholder="Max 10" class="w-full bg-dark-300 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent-pink outline-none transition-all">
                        </div>

                        <button onclick="calculateMarks()" class="w-full py-4 rounded-2xl bg-gradient-to-r from-accent-blue to-accent-purple text-white font-bold text-lg shadow-xl shadow-accent-blue/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                            Calculate Final Score
                        </button>
                    </div>
                </div>

                <!-- Result Display -->
                <div id="result-container" class="space-y-6 opacity-0 transition-all duration-500 transform translate-y-4">
                    <h3 class="text-2xl font-bold text-white tracking-tight">Your Result</h3>
                    <div id="result-card" class="glass-card p-8 rounded-[2rem] border border-white/10 text-center space-y-6 relative overflow-hidden">
                        <div id="result-glow" class="absolute inset-0 bg-accent-blue/5 blur-3xl -z-10"></div>
                        
                        <div>
                            <p class="text-gray-400 text-sm font-medium uppercase tracking-widest">Internal Score</p>
                            <div class="flex items-baseline justify-center gap-1 mt-2">
                                <span id="final-score" class="text-6xl font-black text-white">00</span>
                                <span class="text-xl text-gray-500 font-bold">/ 40</span>
                            </div>
                        </div>

                        <div id="compliment-box" class="py-4 px-6 rounded-2xl bg-white/5 border border-white/5">
                            <p id="compliment-emoji" class="text-4xl mb-2">🤔</p>
                            <h4 id="compliment-title" class="text-xl font-bold text-white">Enter Marks</h4>
                            <p id="compliment-text" class="text-sm text-gray-400 mt-1">Fill the details to see your performance.</p>
                        </div>

                        <div class="pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                            <div class="text-left">
                                <p class="text-[10px] font-black text-gray-500 uppercase tracking-wider">CT Contribution</p>
                                <p id="ct-contrib" class="text-lg font-bold text-white">0.0</p>
                            </div>
                            <div class="text-left">
                                <p class="text-[10px] font-black text-gray-500 uppercase tracking-wider">MID Contribution</p>
                                <p id="mid-contrib" class="text-lg font-bold text-white">0.0</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    lucide.createIcons();
};

window.calculateMarks = function() {
    const ct1 = parseFloat(document.getElementById('ct1').value) || 0;
    const ct2 = parseFloat(document.getElementById('ct2').value) || 0;
    const mid1 = parseFloat(document.getElementById('mid1').value) || 0;
    const mid2 = parseFloat(document.getElementById('mid2').value) || 0;
    const assignment = parseFloat(document.getElementById('assignment').value) || 0;

    // Formula: Higher CT * 0.66 + Lower CT * 0.33
    const ctHigh = Math.max(ct1, ct2);
    const ctLow = Math.min(ct1, ct2);
    const ctScore = (ctHigh * 0.66) + (ctLow * 0.33);

    // Formula: Higher MID * 0.66 + Lower MID * 0.33
    const midHigh = Math.max(mid1, mid2);
    const midLow = Math.min(mid1, mid2);
    const midScore = (midHigh * 0.66) + (midLow * 0.33);

    // Final Score out of 40 (assuming CTs are scaled to 10, MIDs to 20, and Assignment to 10)
    // Wait, the prompt says "Display result out of 40". 
    // Usually: CT (10) + MID (20) + Assignment (10) = 40.
    // If CT is out of 20, we need to scale it to 10. If MID is out of 30, scale to 20.
    
    const finalScore = (ctScore / 2) + (midScore * 2/3) + assignment;
    const roundedScore = Math.min(40, Math.round(finalScore * 10) / 10);

    // Update UI
    document.getElementById('final-score').textContent = roundedScore;
    document.getElementById('ct-contrib').textContent = (ctScore / 2).toFixed(1);
    document.getElementById('mid-contrib').textContent = (midScore * 2/3).toFixed(1);

    const resultContainer = document.getElementById('result-container');
    const compEmoji = document.getElementById('compliment-emoji');
    const compTitle = document.getElementById('compliment-title');
    const compText = document.getElementById('compliment-text');
    const resultCard = document.getElementById('result-card');

    resultContainer.classList.remove('opacity-0', 'translate-y-4');
    
    // Logic for compliments
    if (roundedScore >= 36) {
        compEmoji.textContent = "🔥";
        compTitle.textContent = "Super Brooo!!";
        compText.textContent = "Outstanding Performance 🚀";
        resultCard.style.borderColor = "rgba(59, 130, 246, 0.5)";
    } else if (roundedScore >= 25) {
        compEmoji.textContent = "😎";
        compTitle.textContent = "Ahhaa...";
        compText.textContent = "Parledhu Bane Undhi...";
        resultCard.style.borderColor = "rgba(139, 92, 246, 0.3)";
    } else if (roundedScore >= 20) {
        compEmoji.textContent = "🌚";
        compTitle.textContent = "Just Miss Bayyooo...";
        compText.textContent = "Better luck next time!";
        resultCard.style.borderColor = "rgba(236, 72, 153, 0.3)";
    } else {
        compEmoji.textContent = "😂";
        compTitle.textContent = "Naa Mata Vini...";
        compText.textContent = "Nuv Chadhuvu Maneeyy!!";
        resultCard.style.borderColor = "rgba(239, 68, 68, 0.5)";
    }
};
