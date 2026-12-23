import { useState, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import classNames from "../../utils/classNames";

import {
  faColumns,
  faMinusSquare,
  faHeading,
  faFont,
  faGripLines,
  faImages,
  faCubes,
  faImage,
  faShareAltSquare,
} from "@fortawesome/free-solid-svg-icons";
import { GlobalContext } from "../../reducers";
import { Input } from "antd";
import { deepClone } from "../../utils/helpers";

import useTranslation from "../../translation";
import useDataSource from "../../configs/useDataSource";

const LeftSideBar = (props) => {
  const { clearStyles, photos } = props;
  const { setCurrentItem, setIsDragStart, blockList, setActionType } = useContext(GlobalContext);
  const [currentSideBarKey, setCurrentSideBarKey] = useState("blocks");
  const { t } = useTranslation();
  const { blockConfigsList } = useDataSource();

  const sidebarTabsList = [
    {
      name: t("blocks"),
      icon: faCubes,
      key: "blocks",
    },
    {
      name: t("photos"),
      icon: faImages,
      key: "photos",
    },
  ];
  const [query, setQuery] = useState("");

  const icons = {
    column: faColumns,
    text: faFont,
    heading: faHeading,
    button: faMinusSquare,
    divider: faGripLines,
    image: faImage,
    social_link: faShareAltSquare,
  };

  const dragEnd = (event) => {
    event.target.style.border = "";
    event.target.children[0] && event.target.children[0].classList.remove("sidebar-block-move");
    setTimeout(() => {
      setIsDragStart(false);
      clearStyles();
    }, 50);
  };

  const dragStart = (item) => (event) => {
    setCurrentItem({ data: deepClone(item), type: "add", index: blockList.length + 1 });
    setIsDragStart(true);
    event.target.style.border = "1px dashed #ccc";
    event.target.children[0] && event.target.children[0].classList.add("sidebar-block-move");
    setActionType("add");
  };

  const blocksElement = () => {
    return (
      <motion.div
        className="side-bar-blocks"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.3 }}
        key="blocks"
      >
        <div className="side-bar-blocks-container">
          {blockConfigsList.map((item) => {
            return (
              <div
                className="side-bar-blocks-item"
                data-block_type="header"
                draggable="true"
                key={item.key}
                onDragEnd={dragEnd}
                onDragStart={dragStart(item)}
              >
                <div className="sidebar-block">
                  <FontAwesomeIcon icon={icons[item.key]} className="sidebar-block-icon" />
                  <div className="sidebar-block-text">{item.name}</div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    );
  };

  const photosElement = () => {
    const imageBlock = blockConfigsList.find(({ key }) => key === "image");
    const search = query.trim().toLowerCase();
    const matches = photos.filter(({ alt = "", src }) =>
      src && (alt.toLowerCase().includes(search) || src.toLowerCase().includes(search))
    );

    return (
      <motion.div
        className="photo-container"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.3 }}
        key="photos"
      >
        <div className="margin-bottom-12">
          <Input
            aria-label={t("search_photos")}
            placeholder={t("search_photos")}
            allowClear
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="photos-body">
          {!matches.length && <p role="status">{t(photos.length ? "no_matches" : "empty_photos")}</p>}
          <div className="photos-container default-scrollbar">
            {matches.map(({ src, alt = "" }, index) => (
              <div
                key={src + index}
                draggable
                onDragEnd={dragEnd}
                onDragStart={dragStart({ ...imageBlock, src, alt })}
                className="photo-item"
              >
                <img src={src} alt={alt} draggable={false} loading="lazy" className="width-full" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="side-bar">
      <div className="side-bar-tabs">
        {sidebarTabsList.map((item) => {
          const { key, icon, name } = item;
          return (
            <div
              onClick={() => {
                if (key !== currentSideBarKey) {
                  setCurrentSideBarKey(key);
                  setQuery("");
                }
              }}
              className={classNames(currentSideBarKey === key ? "side-bar-tab-item-active" : "side-bar-tab-item", "side-bar-item-default")}
              key={key}
            >
              <FontAwesomeIcon icon={icon} className="text-18" />
              <div className="side-bar-icon-title">{name}</div>
            </div>
          );
        })}
      </div>
      <div className="side-bar-content">
        <AnimatePresence mode="wait">
          {currentSideBarKey === "blocks" && blocksElement()}
          {currentSideBarKey === "photos" && photosElement()}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LeftSideBar;
