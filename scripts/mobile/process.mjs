import { spawn } from 'node:child_process';

export function run(command, args = []) {
    return new Promise((resolve, reject) => {
        const child = spawn(command, args, {
            stdio: 'inherit',
            shell: process.platform === 'win32',
        });

        child.on('error', reject);

        child.on('close', code => {
            if (code === 0) {
                resolve();
            } else {
                reject(new Error(
                    `${command} exited with code ${code}`
                ));
            }
        });
    });
}
