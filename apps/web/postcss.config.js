import babelConfig from './babel.config.js';
import { fileURLToPath } from 'node:url';

const workspaceRoot = fileURLToPath(
    new URL('../../', import.meta.url)
);

export default {
    plugins: {
        'react-strict-dom/postcss-plugin': {
            cwd: workspaceRoot,

            include: [
                'apps/web/src/**/*.{js,jsx,mjs,ts,tsx}',
                'packages/**/src/**/*.{js,jsx,mjs,ts,tsx}',
                'node_modules/react-strict-dom/**/*.{js,mjs}',
            ],

            babelConfig: {
                ...babelConfig,
                configFile: false,
                babelrc: false,
            },

            useLayers: true,
        },
    },
};