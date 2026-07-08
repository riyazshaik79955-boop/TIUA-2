const timetableData = {
    "Monday": [
        { time: "09:00 - 10:00", code: "24EI301", name: "Process Control", faculty: "Dr. A. Sharma" },
        { time: "10:00 - 11:00", code: "24EI302", name: "Digital Signal Processing", faculty: "Prof. B. Verma" },
        { time: "11:00 - 11:15", name: "Short Break", type: "break" },
        { time: "11:15 - 12:15", code: "24EI303", name: "VLSI Design", faculty: "Dr. C. Reddy" },
        { time: "12:15 - 01:15", name: "Lunch Break", type: "break" },
        { time: "01:15 - 03:15", code: "24EI383", name: "Process Control Laboratory", faculty: "Dr. A. Sharma" }
    ],
    "Tuesday": [
        { time: "09:00 - 10:00", code: "24EI310C", name: "Robotics and Control", faculty: "Prof. D. Gupta" },
        { time: "10:00 - 11:00", code: "24UC302", name: "Environmental Science", faculty: "Dr. E. Khan" },
        { time: "11:00 - 11:15", name: "Short Break", type: "break" },
        { time: "11:15 - 12:15", code: "24EI301", name: "Process Control", faculty: "Dr. A. Sharma" },
        { time: "12:15 - 01:15", name: "Lunch Break", type: "break" },
        { time: "01:15 - 03:15", code: "24EI384", name: "Virtual Instrumentation Laboratory", faculty: "Prof. F. Rao" }
    ],
    "Wednesday": [
        { time: "09:00 - 10:00", code: "24EI302", name: "Digital Signal Processing", faculty: "Prof. B. Verma" },
        { time: "10:00 - 11:00", code: "24EI303", name: "VLSI Design", faculty: "Dr. C. Reddy" },
        { time: "11:00 - 11:15", name: "Short Break", type: "break" },
        { time: "11:15 - 12:15", code: "24EI381", name: "EPICS", faculty: "Dr. G. Murthy" },
        { time: "12:15 - 01:15", name: "Lunch Break", type: "break" },
        { time: "01:15 - 02:15", code: "24EI310C", name: "Robotics and Control", faculty: "Prof. D. Gupta" },
        { time: "02:15 - 03:15", name: "Training & Placement", faculty: "Soft Skills Team" }
    ],
    "Thursday": [
        { time: "09:00 - 11:00", code: "24EI382", name: "Digital System Design Using Verilog", faculty: "Prof. H. Singh" },
        { time: "11:00 - 11:15", name: "Short Break", type: "break" },
        { time: "11:15 - 12:15", code: "24EI301", name: "Process Control", faculty: "Dr. A. Sharma" },
        { time: "12:15 - 01:15", name: "Lunch Break", type: "break" },
        { time: "01:15 - 02:15", code: "24EI302", name: "Digital Signal Processing", faculty: "Prof. B. Verma" },
        { time: "02:15 - 03:15", code: "24EI303", name: "VLSI Design", faculty: "Dr. C. Reddy" }
    ],
    "Friday": [
        { time: "09:00 - 10:00", code: "24EI310C", name: "Robotics and Control", faculty: "Prof. D. Gupta" },
        { time: "10:00 - 11:00", code: "24EI301", name: "Process Control", faculty: "Dr. A. Sharma" },
        { time: "11:00 - 11:15", name: "Short Break", type: "break" },
        { time: "11:15 - 12:15", code: "24EI302", name: "Digital Signal Processing", faculty: "Prof. B. Verma" },
        { time: "12:15 - 01:15", name: "Lunch Break", type: "break" },
        { time: "01:15 - 03:15", code: "24EI381", name: "EPICS", faculty: "Dr. G. Murthy" }
    ],
    "Saturday": [
        { time: "09:00 - 12:00", name: "Self Study / Project Work", type: "break" },
        { time: "12:00 - 01:00", name: "Lunch Break", type: "break" }
    ],
    "Sunday": []
};

function getTodayClasses() {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const today = days[new Date().getDay()];
    return timetableData[today] || [];
}

function createClassCard(item) {
    if (item.type === 'break') {
        return `
            <div class="glass-card p-4 rounded-2xl border border-white/5 flex items-center justify-between opacity-60">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl bg-gray-500/10 flex items-center justify-center">
                        <i data-lucide="coffee" class="text-gray-400 w-5 h-5"></i>
                    </div>
                    <div>
                        <h4 class="text-white font-semibold">${item.name}</h4>
                        <p class="text-xs text-gray-400">${item.time}</p>
                    </div>
                </div>
            </div>
        `;
    }

    return `
        <div class="glass-card p-5 rounded-3xl border border-white/5 timetable-card group">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div class="flex items-center gap-5">
                    <div class="w-14 h-14 rounded-2xl bg-accent-blue/10 flex flex-col items-center justify-center shrink-0 group-hover:bg-accent-blue/20 transition-colors">
                        <span class="text-[10px] font-bold text-accent-blue uppercase tracking-tighter">Room</span>
                        <span class="text-lg font-bold text-white leading-none">302</span>
                    </div>
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-400 font-bold uppercase tracking-wider">${item.code}</span>
                            <span class="text-xs text-accent-blue font-bold">${item.time}</span>
                        </div>
                        <h4 class="text-lg font-bold text-white mt-1 group-hover:text-accent-blue transition-colors">${item.name}</h4>
                        <div class="flex items-center gap-1.5 mt-1 text-gray-400">
                            <i data-lucide="user" class="w-3 h-3"></i>
                            <span class="text-xs font-medium">${item.faculty}</span>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-3">
                    <button class="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold transition-all">Join Class</button>
                    <button class="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all">
                        <i data-lucide="more-horizontal" class="w-5 h-5"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

window.initDashboardSchedule = function() {
    const container = document.getElementById('dashboard-timetable');
    const countEl = document.getElementById('today-classes-count');
    if (!container) return;

    const classes = getTodayClasses();
    countEl.textContent = classes.filter(c => !c.type).length;

    if (classes.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10 glass-card rounded-3xl border border-white/5">
                <i data-lucide="calendar-off" class="w-12 h-12 text-gray-600 mx-auto mb-3"></i>
                <p class="text-gray-400 font-medium">No classes scheduled for today. Enjoy your day!</p>
            </div>
        `;
    } else {
        container.innerHTML = classes.map(item => createClassCard(item)).join('');
    }
    lucide.createIcons();
};

window.renderTimetableSection = function() {
    const mainArea = document.getElementById('main-content-area');
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const currentDay = days[new Date().getDay() - 1] || "Monday";

    mainArea.innerHTML = `
        <div class="space-y-8">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 class="text-3xl font-bold text-white tracking-tight">Academic Timetable</h2>
                    <p class="text-gray-400 mt-1">Real-time schedule for B.Tech Electronics & Instrumentation</p>
                </div>
                <div class="flex bg-dark-200 p-1 rounded-2xl border border-white/5 overflow-x-auto custom-scrollbar">
                    ${days.map(day => `
                        <button onclick="switchTimetableDay('${day}')" id="btn-${day}" class="day-tab px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${day === currentDay ? 'bg-accent-blue text-white shadow-lg shadow-accent-blue/20' : 'text-gray-400 hover:text-white'}">
                            ${day}
                        </button>
                    `).join('')}
                </div>
            </div>
            <div id="full-timetable-container" class="space-y-4">
                <!-- Day classes will be injected here -->
            </div>
        </div>
    `;

    window.switchTimetableDay = function(day) {
        document.querySelectorAll('.day-tab').forEach(btn => {
            btn.classList.remove('bg-accent-blue', 'text-white', 'shadow-lg', 'shadow-accent-blue/20');
            btn.classList.add('text-gray-400', 'hover:text-white');
        });
        const activeBtn = document.getElementById(`btn-${day}`);
        activeBtn.classList.add('bg-accent-blue', 'text-white', 'shadow-lg', 'shadow-accent-blue/20');
        activeBtn.classList.remove('text-gray-400', 'hover:text-white');

        const container = document.getElementById('full-timetable-container');
        const classes = timetableData[day] || [];
        
        if (classes.length === 0) {
            container.innerHTML = `<div class="text-center py-20"><p class="text-gray-400">No classes scheduled for ${day}.</p></div>`;
        } else {
            container.innerHTML = classes.map(item => createClassCard(item)).join('');
        }
        lucide.createIcons();
    };

    switchTimetableDay(currentDay);
};
