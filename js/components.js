// Utility functions and components for Prisma Demo

// Modal Component
class Modal {
    constructor(id) {
        this.modal = document.getElementById(id);
        this.setupEventListeners();
    }

    setupEventListeners() {
        if (!this.modal) return;
        
        const closeBtn = this.modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }

        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });
    }

    open() {
        if (this.modal) {
            this.modal.classList.add('active');
        }
    }

    close() {
        if (this.modal) {
            this.modal.classList.remove('active');
        }
    }
}

// Table with Search and Filtering
class DataTable {
    constructor(tableId, data) {
        this.table = document.getElementById(tableId);
        this.data = data;
        this.filteredData = [...data];
    }

    render() {
        const tbody = this.table.querySelector('tbody');
        if (!tbody) return;

        tbody.innerHTML = '';
        this.filteredData.forEach(row => {
            const tr = this.createRow(row);
            tbody.appendChild(tr);
        });
    }

    createRow(data) {
        // Override this method in subclasses
        const tr = document.createElement('tr');
        Object.values(data).forEach(value => {
            const td = document.createElement('td');
            td.textContent = value;
            tr.appendChild(td);
        });
        return tr;
    }

    filter(filterFn) {
        this.filteredData = this.data.filter(filterFn);
        this.render();
    }

    search(searchTerm) {
        searchTerm = searchTerm.toLowerCase();
        this.filteredData = this.data.filter(row => {
            return Object.values(row).some(value => 
                String(value).toLowerCase().includes(searchTerm)
            );
        });
        this.render();
    }

    sort(key, ascending = true) {
        this.filteredData.sort((a, b) => {
            if (a[key] < b[key]) return ascending ? -1 : 1;
            if (a[key] > b[key]) return ascending ? 1 : -1;
            return 0;
        });
        this.render();
    }
}

// Calendar Component
class Calendar {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        this.currentDate = new Date();
        this.events = options.events || [];
        this.onDateClick = options.onDateClick || null;
        this.render();
    }

    render() {
        if (!this.container) return;

        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        const monthNames = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
                           'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();
        
        let html = `
            <div class="calendar">
                <div class="calendar-header">
                    <div class="calendar-title">${monthNames[month]} ${year}</div>
                    <div class="calendar-nav">
                        <button class="btn btn-sm btn-secondary" onclick="calendar.prevMonth()">‹</button>
                        <button class="btn btn-sm btn-secondary" onclick="calendar.nextMonth()">›</button>
                    </div>
                </div>
                <div class="calendar-grid">
                    <div class="calendar-day-header">Lun</div>
                    <div class="calendar-day-header">Mar</div>
                    <div class="calendar-day-header">Mer</div>
                    <div class="calendar-day-header">Gio</div>
                    <div class="calendar-day-header">Ven</div>
                    <div class="calendar-day-header">Sab</div>
                    <div class="calendar-day-header">Dom</div>
        `;
        
        // Add empty cells for days before the first day of the month
        const adjustedStartDay = startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1;
        for (let i = 0; i < adjustedStartDay; i++) {
            html += '<div class="calendar-day other-month"></div>';
        }
        
        // Add days of the month
        const today = new Date();
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const isToday = date.toDateString() === today.toDateString();
            const dayEvents = this.getEventsForDate(date);
            
            html += `
                <div class="calendar-day ${isToday ? 'today' : ''}" data-date="${date.toISOString()}">
                    <div class="calendar-day-number">${day}</div>
                    ${dayEvents.map(e => `<div class="calendar-event">${e.title}</div>`).join('')}
                </div>
            `;
        }
        
        html += '</div></div>';
        this.container.innerHTML = html;
        
        // Add click listeners
        if (this.onDateClick) {
            this.container.querySelectorAll('.calendar-day').forEach(day => {
                day.addEventListener('click', (e) => {
                    const date = e.currentTarget.dataset.date;
                    if (date) {
                        this.onDateClick(new Date(date));
                    }
                });
            });
        }
    }

    getEventsForDate(date) {
        return this.events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate.toDateString() === date.toDateString();
        });
    }

    prevMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.render();
    }

    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.render();
    }

    addEvent(event) {
        this.events.push(event);
        this.render();
    }
}

// Form Validation
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.errors = {};
    }

    validate(rules) {
        this.errors = {};
        
        for (const [field, fieldRules] of Object.entries(rules)) {
            const input = this.form.querySelector(`[name="${field}"]`);
            if (!input) continue;
            
            const value = input.value.trim();
            
            if (fieldRules.required && !value) {
                this.errors[field] = 'Questo campo è obbligatorio';
                continue;
            }
            
            if (fieldRules.minLength && value.length < fieldRules.minLength) {
                this.errors[field] = `Minimo ${fieldRules.minLength} caratteri richiesti`;
                continue;
            }
            
            if (fieldRules.email && !this.isValidEmail(value)) {
                this.errors[field] = 'Email non valida';
                continue;
            }
            
            if (fieldRules.phone && !this.isValidPhone(value)) {
                this.errors[field] = 'Numero di telefono non valido';
                continue;
            }
        }
        
        return Object.keys(this.errors).length === 0;
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    isValidPhone(phone) {
        return /^[\d\s\+\-\(\)]+$/.test(phone);
    }

    showErrors() {
        // Clear previous errors
        this.form.querySelectorAll('.error-message').forEach(el => el.remove());
        
        for (const [field, message] of Object.entries(this.errors)) {
            const input = this.form.querySelector(`[name="${field}"]`);
            if (input) {
                const error = document.createElement('div');
                error.className = 'error-message';
                error.style.color = 'var(--color-error)';
                error.style.fontSize = '0.85rem';
                error.style.marginTop = '4px';
                error.textContent = message;
                input.parentNode.appendChild(error);
                input.style.borderColor = 'var(--color-error)';
            }
        }
    }

    clearErrors() {
        this.form.querySelectorAll('.error-message').forEach(el => el.remove());
        this.form.querySelectorAll('input, select, textarea').forEach(el => {
            el.style.borderColor = '';
        });
    }
}

// Toast Notification
class Toast {
    static show(message, type = 'info', duration = 3000) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            background-color: ${type === 'success' ? 'var(--color-success)' : 
                               type === 'error' ? 'var(--color-error)' : 
                               'var(--color-accent)'};
            color: white;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            font-size: 0.95rem;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
}

// Add CSS animations
if (!document.getElementById('toast-animations')) {
    const style = document.createElement('style');
    style.id = 'toast-animations';
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(400px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Data Storage (using localStorage)
class DataStore {
    static save(key, data) {
        localStorage.setItem(`prisma_${key}`, JSON.stringify(data));
    }

    static load(key, defaultValue = null) {
        const data = localStorage.getItem(`prisma_${key}`);
        return data ? JSON.parse(data) : defaultValue;
    }

    static remove(key) {
        localStorage.removeItem(`prisma_${key}`);
    }

    static clear() {
        const keys = Object.keys(localStorage);
        keys.forEach(key => {
            if (key.startsWith('prisma_')) {
                localStorage.removeItem(key);
            }
        });
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Modal, DataTable, Calendar, FormValidator, Toast, DataStore };
}
