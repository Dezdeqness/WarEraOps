import { fileURLToPath } from 'node:url';

const dev = process.env.NODE_ENV !== 'production';

const config = {
    sourceMaps: true,
    parserOpts: {
        plugins: ['typescript', 'jsx'],
    },
    presets: [
        [
            'react-strict-dom/babel-preset',
            {
                platform: 'web',
                debug: dev,
                dev,
                rootDir: fileURLToPath(
                    new URL('../../', import.meta.url)
                ),
            },
        ],
    ],
};

export default config;