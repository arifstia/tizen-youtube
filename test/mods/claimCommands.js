import assert from 'assert';

const state = { handled: false };

global.window = {
    localStorage: { 'tube.settings': '{}' },
    _yttv: {
        resolver: {
            instance: {
                resolveCommand: () => 'YouTube'
            }
        }
    }
};

const { onCommand, PASS } = await import('../../framework/registries/commands.js');
const { claimCommandsWhenReady } = await import('../../mods/shell/claimCommands.js');

onCommand('test action', (command) => {
    if (!command.customAction) return PASS;
    state.handled = true;
    return 'handled';
});

// No video element is present: settings actions must still be intercepted from the home screen.
claimCommandsWhenReady();

const result = window._yttv.resolver.instance.resolveCommand({ customAction: { action: 'TEST' } });
assert.strictEqual(result, 'handled');
assert.strictEqual(state.handled, true);
console.log('PASS  the command resolver is claimed without waiting for a video');
