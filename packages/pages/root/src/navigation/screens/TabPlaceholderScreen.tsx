import type { ComponentType } from "react";
import { css, html } from "react-strict-dom";

export function tabPlaceholderScreen(title: string): ComponentType {
  function TabPlaceholderScreen() {
    return (
      <html.div style={styles.root}>
        <html.h1 style={styles.title}>{title}</html.h1>
        <html.span style={styles.text}>Coming soon</html.span>
      </html.div>
    );
  }

  TabPlaceholderScreen.displayName = `TabPlaceholderScreen(${title})`;

  return TabPlaceholderScreen;
}

const styles = css.create({
  root: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    gap: 8,
    padding: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },

  text: {
    color: "#8b949e",
  },
});
