import { execFile, spawn } from "node:child_process";
import { promisify } from "node:util";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { fileURLToPath } from "node:url";

const mobileRoot = fileURLToPath(
    new URL("../../apps/mobile/", import.meta.url),
);

import {
    select,
    isCancel,
    log,
    spinner,
} from "@clack/prompts";

const execFileAsync = promisify(execFile);

const isWindows = process.platform === "win32";

function resolveAdb() {
    const sdkPath =
        process.env.ANDROID_HOME ||
        process.env.ANDROID_SDK_ROOT;

    const executable = isWindows ? "adb.exe" : "adb";

    if (sdkPath) {
        const path = join(
            sdkPath,
            "platform-tools",
            executable,
        );

        if (existsSync(path)) {
            return path;
        }
    }

    return executable;
}

async function adb(...args) {
    const { stdout } = await execFileAsync(
        resolveAdb(),
        args,
        {
            encoding: "utf8",
            timeout: 10_000,
            windowsHide: true,
        },
    );

    return stdout.trim();
}

async function getDeviceName(id) {
    try {
        return (
            await adb(
                "-s",
                id,
                "shell",
                "getprop",
                "ro.product.model",
            )
        ) || id;
    } catch {
        return id;
    }
}

async function getDevices() {
    const output = await adb("devices");

    const devices = output
        .split(/\r?\n/)
        .slice(1)
        .map((line) => line.trim().split(/\s+/))
        .filter(([id, status]) => {
            return id && status === "device";
        });

    return Promise.all(
        devices.map(async ([id]) => ({
            id,
            name: await getDeviceName(id),
            emulator: id.startsWith("emulator-"),
        })),
    );
}

function runAndroid(deviceId) {
    return new Promise((resolve, reject) => {
        if (!/^[a-zA-Z0-9_.:%[\]-]+$/.test(deviceId)) {
            reject(new Error("Invalid Android device ID"));
            return;
        }

        const args = [
            "run",
            "android",
            "--",
            "--no-packager",
            "--device",
            deviceId,
        ];

        const command = isWindows
            ? process.env.ComSpec || "cmd.exe"
            : "npm";

        const commandArgs = isWindows
            ? ["/d", "/s", "/c", "npm", ...args]
            : args;

        const child = spawn(command, commandArgs, {
            cwd: mobileRoot,
            stdio: "inherit",
            env: process.env,
            shell: false,
        });

        child.once("error", reject);

        child.once("close", (code, signal) => {
            if (code === 0) {
                resolve();
            } else {
                reject(
                    new Error(
                        `Android build exited: ${code ?? signal}`,
                    ),
                );
            }
        });
    });
}

export async function android() {
    while (true) {
        const loading = spinner();

        let devices;

        try {
            loading.start("Searching Android devices");

            devices = await getDevices();

            loading.stop(
                `Found ${devices.length} Android device(s)`,
            );
        } catch (error) {
            loading.stop("Failed to find Android devices");
            log.error(error.message);
            return;
        }

        const selected = await select({
            message: "Select Android device",
            options: [
                ...devices.map((device) => ({
                    value: device.id,
                    label: device.name,
                    hint: [
                        device.emulator
                            ? "Emulator"
                            : "Physical",
                        device.id,
                    ].join(" · "),
                })),
                {
                    value: "refresh",
                    label: "Refresh devices",
                },
                {
                    value: "back",
                    label: "Back",
                },
            ],
        });

        if (isCancel(selected) || selected === "back") {
            return;
        }

        if (selected === "refresh") {
            continue;
        }

        try {
            await runAndroid(selected);
        } catch (error) {
            log.error(error.message);
        }
    }
}