import assert from 'assert';

global.window = { localStorage: { 'tube.settings': '{}' } };
global.CustomEvent = class {
    constructor(type, options) {
        this.type = type;
        this.detail = options.detail;
    }
};

const nodes = Object.create(null);
global.document = {
    body: {
        appendChild(node) {
            nodes[node.id] = node;
            node.parentNode = this;
        }
    },
    createElement(tag) {
        return {
            tagName: tag.toUpperCase(),
            style: {
                setProperty(name, value) {
                    this[name] = value;
                }
            },
            attributes: {},
            setAttribute(name, value) {
                this.attributes[name] = value;
            },
            textContent: ''
        };
    },
    getElementById(id) {
        return nodes[id] || null;
    }
};

const timers = [];
global.setInterval = (callback, milliseconds) => {
    timers.push({ callback, milliseconds });
    return timers.length;
};

const { configRead, configWrite } = await import('../../framework/runtime/config.js');
const { formatTime, start, updateClock } = await import('../../mods/clock/index.js');

const results = [];

const check = (name, run) => {
    try {
        run();
        results.push(true);
        console.log(`PASS  ${name}`);
    } catch (failure) {
        results.push(false);
        console.log(`FAIL  ${name}\n      ${String(failure.message).split('\n').slice(0, 5).join('\n      ')}`);
    }
};

check('the clock uses a zero-padded 24-hour local time', () => {
    assert.strictEqual(formatTime(new Date(2026, 0, 1, 4, 7)), '04:07');
    assert.strictEqual(formatTime(new Date(2026, 0, 1, 16, 42)), '16:42');
});

check('the digital clock is enabled by default and appears at the upper right', () => {
    assert.strictEqual(configRead('enableDigitalClock'), true);
    start();
    updateClock(new Date(2026, 0, 1, 16, 42));

    const clock = document.getElementById('tube-digital-clock');
    assert.ok(clock, 'the clock was not added to the page');
    assert.strictEqual(clock.textContent, '16:42');
    assert.strictEqual(clock.style.position, 'fixed');
    assert.strictEqual(clock.style.top, '24px');
    assert.strictEqual(clock.style.right, '32px');
});

check('the settings switch hides and shows the clock immediately', () => {
    const clock = document.getElementById('tube-digital-clock');
    configWrite('enableDigitalClock', false);
    assert.strictEqual(clock.style.display, 'none');
    configWrite('enableDigitalClock', true);
    assert.strictEqual(clock.style.display, 'block');
});

check('the clock refreshes once per second', () => {
    assert.strictEqual(timers.length, 1);
    assert.strictEqual(timers[0].milliseconds, 1000);
});

const failed = results.filter((ok) => !ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed.`);
process.exit(failed ? 1 : 0);
