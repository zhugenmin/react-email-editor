import dataToHtml from "../components/EmailEditor/utils/dataToHTML";
import { defaultBodySettings } from "../components/EmailEditor/reducers";
import sample from "./defaultBlockList.json";

function render(blockList) {
  const html = dataToHtml({ bodySettings: defaultBodySettings, blockList });
  return new DOMParser().parseFromString(html, "text/html");
}

test("the local editor exports the original demo document", () => {
  const doc = render(JSON.parse(JSON.stringify(sample)));
  expect(doc.querySelector("h1").textContent.trim()).toBe("Your Company Logo");
  expect(doc.querySelectorAll("img")).toHaveLength(5);
  expect(doc.querySelector("img").alt).toBe("Coffee Beans");
  expect(doc.body.textContent).toContain("Buy now");
});

test("an empty block list produces a blank email", () => {
  const doc = render([]);
  expect(doc.body.textContent.trim()).toBe("");
  expect(doc.querySelector("table")).toBeNull();
});
