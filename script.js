// Global timezone list
const TIMEZONES = [
    'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles',
    'America/Anchorage', 'Pacific/Honolulu', 'Europe/London', 'Europe/Paris',
    'Europe/Berlin', 'Europe/Moscow', 'Asia/Dubai', 'Asia/Kolkata', 'Asia/Bangkok',
    'Asia/Hong_Kong', 'Asia/Shanghai', 'Asia/Tokyo', 'Asia/Seoul', 'Australia/Sydney',
    'Australia/Melbourne', 'Pacific/Auckland', 'America/Toronto', 'America/Mexico_City',
    'America/Sao_Paulo', 'Africa/Cairo', 'Africa/Johannesburg', 'Africa/Lagos'
];

// Default timezones to display
const DEFAULT_TIMEZONES = [
    'America/New_York',
    'Europe/London',
    'Asia/Tokyo',
    'Australia/Sydney'
];

class TimezoneClockApp {
    constructor() {
        this.selectedTimezones = [...DEFAULT_TIMEZONES];
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.setupEventListeners();
        this.populateTimezoneList();
        this.render();
        this.startClock();
    }

    setupEventListeners() {
        document.getElementById('addBtn').addEventListener('click', () => this.addTimezone());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetToDefaults());
        document.getElementById('timezoneInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTimezone();
        });
        document.getElementById('searchTimezone').addEventListener('input', (e) => this.filterTimezones(e.target.value));
    }

    addTimezone() {
        const input = document.getElementById('timezoneInput');
        const timezone = input.value.trim();

        if (!timezone) {
            alert('Please enter a timezone');
            return;
        }

        // Check if valid timezone
        if (!this.isValidTimezone(timezone)) {
            alert(`Invalid timezone: ${timezone}\nUse format like America/New_York`);
            return;
        }

        if (this.selectedTimezones.includes(timezone)) {
            alert('This timezone is already added');
            return;
        }

        this.selectedTimezones.push(timezone);
        input.value = '';
        this.saveToStorage();
        this.render();
    }

    removeTimezone(timezone) {
        this.selectedTimezones = this.selectedTimezones.filter(tz => tz !== timezone);
        this.saveToStorage();
        this.render();
    }

    resetToDefaults() {
        this.selectedTimezones = [...DEFAULT_TIMEZONES];
        this.saveToStorage();
        this.render();
    }

    isValidTimezone(timezone) {
        try {
            Intl.DateTimeFormat(undefined, { timeZone: timezone });
            return true;
        } catch (e) {
            return false;
        }
    }

    getTimeInTimezone(timezone) {
        const date = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
        return formatter.format(date);
    }

    getDateInTimezone(timezone) {
        const date = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        return formatter.format(date);
    }

    getUTCOffsetForTimezone(timezone) {
        const date = new Date();
        const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
        const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
        const offset = (tzDate - utcDate) / (1000 * 60 * 60);
        return offset >= 0 ? `UTC+${offset}` : `UTC${offset}`;
    }

    render() {
        const container = document.getElementById('clocksContainer');
        
        if (this.selectedTimezones.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <p>📍 No timezones selected. Add one to get started!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.selectedTimezones.map(timezone => `
            <div class="clock-card">
                <button class="remove-btn" onclick="app.removeTimezone('${timezone}')">×</button>
                <div class="timezone-name">${timezone}</div>
                <div class="digital-time">${this.getTimeInTimezone(timezone)}</div>
                <div class="time-info">
                    <div>${this.getDateInTimezone(timezone)}</div>
                    <div>${this.getUTCOffsetForTimezone(timezone)}</div>
                </div>
            </div>
        `).join('');
    }

    populateTimezoneList() {
        const list = document.getElementById('timezonesList');
        list.innerHTML = TIMEZONES.map(tz => `
            <div class="timezone-item" onclick="app.quickAddTimezone('${tz}')">${tz}</div>
        `).join('');
    }

    filterTimezones(searchTerm) {
        const list = document.getElementById('timezonesList');
        const filtered = TIMEZONES.filter(tz => 
            tz.toLowerCase().includes(searchTerm.toLowerCase())
        );

        list.innerHTML = filtered.length > 0 ? 
            filtered.map(tz => `
                <div class="timezone-item" onclick="app.quickAddTimezone('${tz}')">${tz}</div>
            `).join('') :
            '<p style="opacity: 0.6; grid-column: 1 / -1; text-align: center;">No timezones found</p>';
    }

    quickAddTimezone(timezone) {
        if (!this.selectedTimezones.includes(timezone)) {
            this.selectedTimezones.push(timezone);
            this.saveToStorage();
            this.render();
        }
    }

    startClock() {
        setInterval(() => this.render(), 1000);
    }

    saveToStorage() {
        localStorage.setItem('selectedTimezones', JSON.stringify(this.selectedTimezones));
    }

    loadFromStorage() {
        const stored = localStorage.getItem('selectedTimezones');
        if (stored) {
            this.selectedTimezones = JSON.parse(stored);
        }
    }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new TimezoneClockApp();
});