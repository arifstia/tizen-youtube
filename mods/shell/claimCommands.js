import { claimCommands, whenFound } from '../../framework/index.js';

const claimCommandsWhenReady = () => whenFound(
    'command resolver',
    () => claimCommands() || null,
    () => undefined,
    { everyMs: 250 }
);

export { claimCommandsWhenReady };
