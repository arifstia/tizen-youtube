import { configChangeEmitter, configRead, every } from '../../framework/index.js';

const CLOCK_ID = 'tube-digital-clock';
const SETTING = 'enableDigitalClock';

const twoDigits = (value) => (value < 10 ? `0${value}` : String(value));

const formatTime = (date) => `${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`;

const createClock = () => {
    const clock = document.createElement('time');
    clock.id = CLOCK_ID;
    clock.setAttribute('role', 'timer');
    clock.setAttribute('aria-live', 'off');
    clock.style.setProperty('position', 'fixed', 'important');
    clock.style.setProperty('top', '24px', 'important');
    clock.style.setProperty('right', '32px', 'important');
    clock.style.setProperty('z-index', '99999', 'important');
    clock.style.setProperty('padding', '10px 14px', 'important');
    clock.style.setProperty('border-radius', '8px', 'important');
    clock.style.setProperty('background', 'rgba(0, 0, 0, 0.62)', 'important');
    clock.style.setProperty('color', '#ffffff', 'important');
    clock.style.setProperty('font-family', 'Arial, sans-serif', 'important');
    clock.style.setProperty('font-size', '28px', 'important');
    clock.style.setProperty('font-weight', 'bold', 'important');
    clock.style.setProperty('line-height', '1', 'important');
    clock.style.setProperty('pointer-events', 'none', 'important');
    document.body.appendChild(clock);
    return clock;
};

const updateClock = (date) => {
    const existing = document.getElementById(CLOCK_ID);

    if (!configRead(SETTING)) {
        if (existing) existing.style.setProperty('display', 'none', 'important');
        return;
    }

    const clock = existing || createClock();

    clock.style.setProperty('display', 'block', 'important');
    const time = formatTime(date || new Date());
    if (clock.textContent !== time) clock.textContent = time;
    clock.setAttribute('aria-label', `Local time ${time}`);
};

const start = () => {
    updateClock();
    configChangeEmitter.addEventListener('configChange', (event) => {
        if (event.detail && event.detail.key === SETTING) updateClock();
    });
    every('digital clock', 1000, () => updateClock());
};

export { formatTime, start, updateClock };
