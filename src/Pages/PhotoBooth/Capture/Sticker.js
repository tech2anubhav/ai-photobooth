import React, { useEffect } from "react";
import { Rnd } from "react-rnd";
import { resizeSettings, style } from "../../../utils/fixers";
import resizeimage from "../../../Assets/img/resize.png";

function StickerComponent({
  selectedStickers,
  selectStickers,
  activateSticker,
  activeSticker,
}) {
  useEffect(() => {
    window.addEventListener("mousedown", (e) => {
      if (
        (e.target.className === "fa fa-close" ||
          e.target.className.includes("top")) &&
        e.target.id
      ) {
        handleRemoveSticker(parseInt(e.target.id));
      } else if (!e.target.className.includes("capturePic"))
        activateSticker(null);
    });

    return () => window.removeEventListener("mousedown", () => false);
  }, []); // eslint-disable-line

  const handleRemoveSticker = (stickerId) =>
    selectStickers((stickers) =>
      stickers.filter((sticker) => sticker.id !== stickerId)
    );

  function handleResizeSticker({ sticker, ref }) {
    selectStickers((stickers) =>
      stickers.map((item) =>
        item.id !== sticker.id
          ? item
          : {
              ...sticker,
              size: {
                x: ref.style.width,
                y: ref.style.height,
              },
              position: {
                x: sticker?.position?.x,
                y: sticker?.position?.y,
              },
            }
      )
    );
  }

  function handleDragSticker({ sticker, d }) {
    const endX = d?.node?.parentNode?.clientWidth - d?.node?.clientWidth - 10;
    const endY = d?.node?.parentNode?.clientHeight - d?.node?.clientHeight - 10;

    selectStickers((stickers) =>
      stickers.map((item) =>
        item.id !== sticker.id
          ? item
          : {
              ...sticker,
              size: {
                x: sticker?.size?.x,
                y: sticker?.size?.y,
              },
              position: {
                x:
                  d.x >= 0 && d.x < endX - 10 ? d?.x : d.x < 0 ? 10 : endX - 10,
                y:
                  d.y >= 0 && d.y < endX - 10 ? d?.y : d.y < 0 ? 10 : endY - 10,
              },
            }
      )
    );
  }

  return (
    <div id="sticker" className="frameV2" style={{ overflow: "hidden" }}>
      {selectedStickers.map((sticker, index) =>
        activeSticker === sticker.id ? (
          <Rnd
            enableResizing={resizeSettings}
            position={{ x: sticker?.position?.x, y: sticker?.position?.y }}
            size={{ width: sticker?.size?.x, height: sticker?.size?.y }}
            disableDragging={activeSticker !== sticker.id}
            dragHandleClassName="drag"
            key={index}
            lockAspectRatio={true}
            onDragStop={(e, d) => handleDragSticker({ sticker, d, e })}
            onResizeStop={(e, direction, ref, delta, position) =>
              handleResizeSticker({
                e,
                sticker,
                direction,
                ref,
                delta,
                position,
              })
            }
          >
            <div style={{ ...style }}>
              <div className="topLeft cornersIcons">
                {" "}
                <i id={sticker.id} className="fa fa-close" />
              </div>

              <div className="bottomRight cornersIcons">
                {" "}
                <img src={resizeimage} alt="" />
              </div>

              <img
                className="capturePic"
                height="100%"
                src={sticker.sticker}
                alt=""
                style={{ position: "relative" }}
              />
              <div
                className="capturePic drag"
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  right: 0,
                  left: 0,
                  zIndex: 2,
                }}
              />
            </div>
          </Rnd>
        ) : (
          <Rnd
            enableResizing={false}
            position={{ x: sticker?.position?.x, y: sticker?.position?.y }}
            size={{ width: sticker?.size?.x, height: sticker?.size?.y }}
            disableDragging={true}
            key={index}
          >
            <div
              style={{
                ...style,
                border: "none",
              }}
            >
              <img
                className="capturePic"
                src={sticker.sticker}
                height="100%"
                alt=""
                onClick={() => activateSticker(sticker.id)}
              />
            </div>
          </Rnd>
        )
      )}
    </div>
  );
}

export default StickerComponent;
