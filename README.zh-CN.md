# Editex · React 邮件编辑器

[English](README.md) · [组件源码](src/components/EmailEditor) · [示例工程](src/MyEmailEditor) · [在线演示](https://emaileditordnd.netlify.app/) · [许可协议](LICENSE)

在 React 应用里嵌入邮件编辑器。拖入标题、正文、图片、按钮、分割线和社交链接，调整分栏布局，预览并导出 HTML。界面内置英文和简体中文。

**组件源码、演示和使用说明已集中到本仓库。** 演示直接引用[本地组件](src/components/EmailEditor/index.js)，修改组件就能看到效果。[旧源码仓库](https://github.com/zhugenmin/react-email-editor-source_code)保留原提交记录和已有讨论。

## 本地运行

已用 Node.js 24 和 npm 11 验证。当前工程使用 React 18 和 Ant Design 4。

```sh
git clone https://github.com/zhugenmin/react-email-editor.git
cd react-email-editor
npm ci
npm start
```

打开 [localhost:3000](http://localhost:3000)，点击右上角“中文”。从左侧拖入模块，在画布中选中它并修改样式，点击 **export html** 下载邮件。图片面板可按描述和地址搜索示例图片。演示会加载公开图片，无需配置图库 API 密钥。

- 运行 `npm test -- --watchAll=false --runInBand` 验证示例模板和空白邮件的 HTML 导出。
- 运行 `npm run build` 将演示构建到 `build/` 目录。

根目录的 `private: true` 用于防止把演示工程误发到 npm。在线演示和 npm 包分别发布，体验本仓库的新功能请运行本地源码。

## 接入现有项目

下面的示例以本仓库的 `src/` 目录为起点。复制到其他工程时，请一并核对[依赖版本](package.json)和[示例样式中的 Ant Design 4 样式表](src/index.css)，并给编辑器容器设置明确的高度。

```jsx
import { useRef } from "react";
import EmailEditor from "./components/EmailEditor";

export default function Designer({ onExport, photos = [] }) {
  const editor = useRef(null);

  return (
    <>
      <button onClick={() => onExport(editor.current.exportHtml())}>
        导出 HTML
      </button>
      <div style={{ height: "80vh", overflow: "auto" }}>
        <EmailEditor
          ref={editor}
          defaultBlockList={[]}
          photos={photos}
          language="zh"
        />
      </div>
    </>
  );
}
```

完整示例见[编辑器页面](src/MyEmailEditor/index.js)、[下载逻辑](src/MyEmailEditor/Header.js)和[模板 JSON](src/MyEmailEditor/defaultBlockList.json)。

| 参数 | 用途 |
| --- | --- |
| `defaultBlockList` | 初始区块数组。空白模板传 `[]`。异步加载时，数据就绪后再挂载组件。 |
| `language` | 内置 `en` 和 `zh`。演示还提供了部分 `zh_TW` 自定义词条。 |
| `customLanguageLibraries` | 按语言代码提供词典。可参考[英文](src/components/EmailEditor/translation/en.js)和[中文](src/components/EmailEditor/translation/zh.js)词条。 |
| `photos` | 当前源码新增。传入由 `{ src, alt }` 组成的数组，分别提供公开图片地址和描述。搜索在本地进行，第三方图库密钥应留在服务端。 |

通过 ref 读取 `blockList`、`actionType`，或调用 `exportHtml()` 获取邮件 HTML。要继续编辑，请保存一份区块数据副本。预标题等全局设置独立于区块数组。只加载可信的模板数据，发送前请核对链接、图片以及目标邮件客户端的显示效果。

### 已发布的 npm 版本

```sh
npm install @editex/react-email-editor@1.0.9
```

使用 `import EmailEditor from "@editex/react-email-editor"` 引入组件。1.0.9 尚无 `photos` 参数，建议搭配 React 18 使用。兼容性测试中，React 19 环境出现了初始化失败。

## 参与维护

新问题请[在主仓库提交](https://github.com/zhugenmin/react-email-editor/issues)，附上 React、Ant Design 和浏览器版本、最小复现模板以及预期结果。请先移除密钥、客户资料和内部链接。

组件迁移自[原仓库 8abb9f9 的源码快照](https://github.com/zhugenmin/react-email-editor-source_code/tree/8abb9f94c8f9ea8f54f9066c5983af2e0b262296/src/components/EmailEditor)。图库已改由接入方直接提供。

## 许可协议

当前仓库采用 [MIT + NO CLAUDE（MITNC-1.0）](LICENSE) 源码可用许可。符合条件的用户可商用，第 2 节规定了针对 Anthropic 等主体的排除条款。使用或再分发前请阅读完整协议。已经发布的 npm 版本沿用各版本随附的许可条款。第三方依赖及图片适用各自的许可。
