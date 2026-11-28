import {
    intro,
    outro,
    select,
    isCancel,
    log,
} from "@clack/prompts";

import { android } from "./mobile/android.mjs";

async function main() {
    intro("WarEraOps Mobile");

    const isMacOS = process.platform === "darwin";

    while (true) {
        const platform = await select({
            message: "Select platform",
            options: [
                {
                    value: "android",
                    label: "Android",
                },
                {
                    value: "ios",
                    label: "iOS",
                    hint: isMacOS ? undefined : "macOS only",
                    disabled: !isMacOS,
                },
                {
                    value: "exit",
                    label: "Exit",
                },
            ],
        });

        if (isCancel(platform) || platform === "exit") {
            break;
        }

        switch (platform) {
            case "android":
                await android();
                break;

            case "ios":
                log.info("iOS is not implemented yet");
                break;
        }
    }

    outro("Done");
}

main().catch((error) => {
    log.error(error.message);
    process.exitCode = 1;
});