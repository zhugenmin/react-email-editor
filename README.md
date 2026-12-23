# Editex · React Email Editor

[简体中文](README.zh-CN.md) · [Component source](src/components/EmailEditor) · [Demo app](src/MyEmailEditor) · [Hosted demo](https://emaileditordnd.netlify.app/) · [License](LICENSE)

Embed a drag-and-drop email editor in a React app. Arrange text, headings, images, buttons, dividers and social links in columns, preview the layout and export HTML. The interface includes English and Simplified Chinese.

**This is the main repository for both the editor and its example app.** The demo imports the [local component](src/components/EmailEditor/index.js), so changes to the source are visible as you work. The [previous source repository](https://github.com/zhugenmin/react-email-editor-source_code) preserves earlier commits and discussions.

## Run the source

Use Node.js 24 and npm 11 for the tested setup. React 18 and Ant Design 4 are pinned in this checkout.

```sh
git clone https://github.com/zhugenmin/react-email-editor.git
cd react-email-editor
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). Drag a block onto the canvas, edit it and click **export html**. Try **Photos** to search the sample images by description or URL. The demo loads public image URLs and needs no photo service API key.

| Command | Result |
| --- | --- |
| `npm test -- --watchAll=false --runInBand` | Check HTML export for the original template and a blank email |
| `npm run build` | Build the demo into `build/` |

The root package is a private development app to prevent accidental publication. The deployed demo and the [published npm package](https://www.npmjs.com/package/@editex/react-email-editor) have separate release cycles. Use this checkout to try the current source.

## Embed the editor

This example runs from a file in `src/` in this checkout. If you copy the component to another app, keep its [dependencies](package.json) and the Ant Design 4 compact stylesheet imported by [the demo](src/index.css). Give the editor a container with a defined height.

```jsx
import { useRef } from "react";
import EmailEditor from "./components/EmailEditor";

export default function Designer({ onExport, photos = [] }) {
  const editor = useRef(null);

  return (
    <>
      <button onClick={() => onExport(editor.current.exportHtml())}>
        Export HTML
      </button>
      <div style={{ height: "80vh", overflow: "auto" }}>
        <EmailEditor
          ref={editor}
          defaultBlockList={[]}
          photos={photos}
          language="en"
        />
      </div>
    </>
  );
}
```

For a full example, see the [demo component](src/MyEmailEditor/index.js), [download handler](src/MyEmailEditor/Header.js) and [sample block list](src/MyEmailEditor/defaultBlockList.json).

| Input | How it works |
| --- | --- |
| `defaultBlockList` | Initial rows, columns and blocks. Use `[]` for a blank document. Mount the editor after loading saved data. |
| `language` | `en` or `zh`. The demo also shows a partial `zh_TW` dictionary. |
| `customLanguageLibraries` | Supply a dictionary keyed by locale. Use the [English](src/components/EmailEditor/translation/en.js) and [Chinese](src/components/EmailEditor/translation/zh.js) keys as a reference. |
| `photos` | Source checkout only. Pass an array of `{ src, alt }` objects containing public image URLs and descriptions. Search happens locally. Keep provider credentials on your server. |

The ref exposes `blockList`, `actionType` and `exportHtml()`. Save a copy of the block data if you need to reopen the layout. Global settings such as the preheader are separate from the block list. Only load trusted template data. Verify links, image availability and rendering in your target mail clients before sending.

### Existing npm consumers

```sh
npm install @editex/react-email-editor@1.0.9
```

Use `import EmailEditor from "@editex/react-email-editor"` in your app. Version 1.0.9 predates the `photos` prop. Use React 18 with this release. A React 19 setup failed to mount in compatibility testing.

## Contributing

Please file [new issues here](https://github.com/zhugenmin/react-email-editor/issues). Include your React and Ant Design versions, browser, the smallest reproducible template and what you expected to see. Remove credentials, customer data and private URLs before posting.

The component snapshot comes from [the previous source tree at 8abb9f9](https://github.com/zhugenmin/react-email-editor-source_code/tree/8abb9f94c8f9ea8f54f9066c5983af2e0b262296/src/components/EmailEditor). The example now supplies the photo library directly.

## License

This source tree is available under [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). The license permits commercial use by eligible parties and contains an exclusion covering Anthropic and other parties defined in Section 2. Read the full terms before using or redistributing the code. This is a source-available license. Previously released npm artifacts retain the terms included with their releases. Third-party dependencies and images retain their own terms.
