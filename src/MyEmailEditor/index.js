import EmailEditor from "../components/EmailEditor";
import { useRef, useState } from "react";
import defaultBlockList from "./defaultBlockList.json";
import Header from "./Header";

// Reuse the sample template's public assets. A host may supply its own library.
const images = defaultBlockList.flatMap((row) =>
  row.children.flatMap((column) => column.children.filter((item) => item.key === "image"))
);
const photos = Array.from(new Map(images.map(({ src, alt }) => [src, { src, alt }])).values());

function Dashboard() {
  const emailEditorRef = useRef(null);
  const [language, setLanguage] = useState("en");

  return (
    <div className="dashboard">
      <Header emailEditorEl={emailEditorRef} setLanguage={setLanguage} />
      <div className="dashboard-content">
        <EmailEditor
          ref={emailEditorRef}
          defaultBlockList={defaultBlockList}
          photos={photos}
          language={language}
          customLanguageLibraries={{
            en: {
              column: "Column",
              columns: "Columns",
            },
            zh: {
              column: "列",
              columns: "列",
            },
            zh_TW: {
              drag_block_here: "請將模組拖曳到此處",
              blocks: "模組",
              photos: "圖片",
              search_photos: "搜尋圖片",
              no_matches: "沒有符合的圖片。",
              empty_photos: "新增圖片模組後可以輸入圖片網址。",
              loading: "載入中...",
              content: "內容",
              body_settings: "郵件主旨設定",
              pre_header: "預標題",
              pre_header_description: "預標題是在收件匣中查看電子郵件時跟隨主題行的簡短摘要文字。",
              confirm: "確認",
              cancel: "取消",
              // ........
            },
          }}
        />
      </div>
    </div>
  );
}

export default Dashboard;
