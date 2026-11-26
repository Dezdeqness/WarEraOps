import { useState } from 'react';
import { css, html } from 'react-strict-dom';

export function App() {
    const [count, setCount] = useState(0);

    return (
        <html.div
            data-layoutconformance="strict"
            style={styles.container}
        >
            <html.h1 style={styles.title}>
                WarEra Ops
            </html.h1>

            <html.span style={styles.text}>
                Counter: {count}
            </html.span>

            <html.button
                style={styles.button}
                onClick={() => setCount(v => v + 1)}
            >
                <html.span style={styles.buttonText}>
                    Increment
                </html.span>
            </html.button>
        </html.div>
    );
}

const styles = css.create({
    container: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#121212',
        padding: 24,
        gap: 16,
    },
    title: {
        fontSize: 32,
        color: '#ffffff',
        fontWeight: 'bold',
    },
    text: {
        fontSize: 18,
        color: '#cccccc',
    },
    button: {
        backgroundColor: '#6750a4',
        paddingBlock: 12,
        paddingInline: 24,
        borderRadius: 8,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
    },
});
