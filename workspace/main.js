// Keep shell styles with the entry so manifest URL installs also work on plain-text hosts.
const styles = `
@media screen and (min-width: 1024px) {
  :root[data-edgeever-extension-theme="com.wojin.edgeever-theme-velocity"] .edgeever-workspace-grid--editor {
    --velocity-shadow: 0 2px 10px rgb(30 31 41 / 7%);
    --velocity-selected: #e4e4e8;
  }
  :root.dark[data-edgeever-extension-theme="com.wojin.edgeever-theme-velocity"] .edgeever-workspace-grid--editor {
    --velocity-shadow: 0 3px 12px rgb(0 0 0 / 23%);
    --velocity-selected: #38383f;
  }
  :root[data-edgeever-extension-theme="com.wojin.edgeever-theme-velocity"] .edgeever-workspace-grid--editor {
    & > .edgeever-workspace-editor {
      margin: 8px 9px 9px 4px;
      border: 1px solid var(--workspace-divider);
      border-radius: 17px;
      overflow: clip;
      box-shadow: var(--velocity-shadow);
      background: var(--workspace-editor);
    }
    & > .edgeever-workspace-editor header > div:first-child {
      min-height: 56px;
      padding-block: 6px;
    }
    & .edgeever-workspace-sidebar,
    & .edgeever-workspace-memo-list {
      background: var(--workspace-canvas);
      border-right-color: transparent;
    }
    & .edgeever-workspace-memo-list .edgeever-memo-divider {
      border-color: transparent;
      border-bottom-color: transparent !important;
      border-radius: 10px;
      padding-block: 3px;
      box-shadow: none;
    }
    & .edgeever-memo-divider > [data-memo-density]:not([data-memo-density="compact"]) {
      min-height: 76px;
    }
    & .edgeever-workspace-memo-list .edgeever-memo-divider.edgeever-workspace-selection {
      background: var(--velocity-selected);
    }
    & .edgeever-workspace-memo-list .edgeever-memo-divider:focus-within {
      outline: 2px solid var(--edgeever-theme-accent);
      outline-offset: -2px;
    }
    & .ProseMirror h1,
    & .markdown-content h1 {
      font-weight: 400;
      letter-spacing: -0.025em;
      padding-bottom: 0.32em;
      border-bottom: 1px solid var(--workspace-divider);
    }
  }
}
`;

export default {
  activate() {
    const element = document.createElement("style");
    element.textContent = styles;
    document.head.append(element);
    return () => element.remove();
  },
};
