// Popup Notifications system
class NotificationSystem {
    constructor() {
        this.container = document.createElement('div');
        this.container.className = 'notification-container';
        document.body.appendChild(this.container);
        
        // Add basic styles for the container dynamically if not in CSS
        Object.assign(this.container.style, {
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: '9999',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
        });
    }

    show(title, message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast slide-up card`;
        toast.style.padding = '16px';
        toast.style.minWidth = '300px';
        toast.style.borderLeft = `4px solid var(--${type}-color)`;
        toast.style.display = 'flex';
        toast.style.alignItems = 'flex-start';
        toast.style.gap = '12px';
        toast.style.backgroundColor = 'var(--card-bg)';
        toast.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';

        let icon = 'check-circle';
        if(type === 'warning') icon = 'exclamation-triangle';
        if(type === 'danger') icon = 'times-circle';
        if(type === 'info') icon = 'info-circle';

        toast.innerHTML = `
            <i class="fas fa-${icon}" style="color: var(--${type}-color); font-size: 20px; margin-top: 2px;"></i>
            <div style="flex: 1;">
                <h4 style="margin: 0; font-size: 14px; font-weight: 600; color: var(--text-color);">${title}</h4>
                <p style="margin: 4px 0 0; font-size: 12px; color: var(--text-light);">${message}</p>
            </div>
            <i class="fas fa-times" style="cursor: pointer; color: var(--text-light); font-size: 14px;" onclick="this.parentElement.remove()"></i>
        `;

        this.container.appendChild(toast);

        setTimeout(() => {
            if(toast.parentElement) {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(20px)';
                toast.style.transition = 'all 0.3s ease';
                setTimeout(() => toast.remove(), 300);
            }
        }, 5000);
    }
}

const notifier = new NotificationSystem();
window.showNotification = (title, msg, type) => notifier.show(title, msg, type);
