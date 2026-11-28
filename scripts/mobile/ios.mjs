import { run } from './process.mjs';

export async function launchIOS() {
    if (process.platform !== 'darwin') {
        console.log('iOS is only available on macOS');
        return;
    }

    await run('npm', [
        'run',
        'ios',
        '--',
        '--list-devices',
    ]);
}
