import React from "react";
// import size from "../../../Assets/img/size.png";
// import textOption from "../../../Assets/img/textOption.png";
// import color from "../../../Assets/img/color.png";
// import {
//   style,
//   textFixer,
//   textStyle as textStyles,
// } from "../../../utils/fixers";
// import { textColor as textColors } from "../../../utils/fixers";
// import { GithubPicker } from "react-color";
// import { editTextFixer } from "../../../utils/fixers";
// import edit from "../../../Assets/img/edit.png";
// import { Rnd } from "react-rnd";

function TextComponent({ frameCenter, text, setText }) {
  // const [editText, setEditText] = useState(editTextFixer);

  // const handleChangeTextColor = () =>
  //   setEditText((prev) => ({ ...editTextFixer, color: !prev.color }));

  // const handleChangeTextStyle = () =>
  //   setEditText((prev) => ({ ...editTextFixer, style: !prev.style }));

  // const handleChangeTextSize = () =>
  //   setEditText((prev) => ({ ...editTextFixer, size: !prev.size }));

  // useEffect(() => {
  //   document.addEventListener("mousedown", (e) => {
  //     if (e.target.className.includes("edit")) {
  //       setText((prev) => ({ ...prev, edit: false }));
  //       setEditText(editTextFixer);
  //     } else if (e.target.className === "frameV2") {
  //       setText((prev) => ({ ...prev, options: false }));
  //       setEditText(editTextFixer);
  //     }
  // //   });

  //   return () => document.removeEventListener("mousedown", () => false);
  // }, []); // eslint-disable-line

  return (
    <div className="frameV2" style={{ overflow: "hidden" }}>
      {/* <Rnd
        position={{ x: text.position?.x, y: text.position?.y }}
        onDragStop={(e, d) => {
          const endX =
            d?.node?.parentNode?.clientWidth - d?.node?.clientWidth - 10;
          const endY =
            d?.node?.parentNode?.clientHeight - d?.node?.clientHeight - 10;

          setText((prev) => ({
            ...prev,
            position: {
              x: d.x >= 0 && d.x < endX ? d?.x : d.x < 0 ? 10 : endX,
              y: d.y >= 0 && d.y < endY ? d?.y : d.y < 0 ? 10 : endY,
            },
          }));
        }}
        onDragStart={() =>
          setText((prev) => ({
            ...prev,
            edit: false,
          }))
        }
        enableResizing={false}
        dragHandleClassName="drag"
      >
        {text.options && text.text ? (
          <div style={{ ...style, padding: 10 }}>
            <div
              className="topLeft cornersIcons"
              onClick={() => {
                setText(textFixer);
                setText((prev) => ({ ...prev, position: frameCenter }));
              }}
            >
              {" "}
              <i id="text" className="fa fa-close" />
            </div>

            {!text.edit && (
              <div
                className="bottomRight cornersIcons"
                onClick={() => setText((prev) => ({ ...prev, edit: true }))}
              >
                {" "}
                <img src={edit} alt="" />
              </div>
            )}
            <span
              style={{
                color: text.color,
                fontSize: textSize[text.size],
                fontFamily: text.style,
                cursor: "move",
              }}
            >
              {text.text}
            </span>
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
        ) : (
          <div
            style={{ ...style, padding: 11, border: "none" }}
            onClick={() => setText((prev) => ({ ...prev, options: true }))}
          >
            <span
              style={{
                color: text.color,
                fontSize: textSize[text.size],
                fontFamily: text.style,
                cursor: "move",
              }}
            >
              {text.text}
            </span>
          </div>
        )}
      </Rnd> */}
      {text.edit && (
        <div className="addTextModal">
          {/* {text.text && (
            <div className="topRight cornersIcons">
              {" "}
              <i id="text" className="fa fa-close edit" />
            </div>
          )} */}
          {/* <div
            className="textAction"
            style={
              !editText.color || !editText.size
                ? { justifyContent: "flex-end" }
                : {}
            }
          >
            {(editText.color || editText.size || editText.style) &&
              !text.text && (
                <div className="noTextWarning">Please enter some text.</div>
              )}
            {editText.color && text.text && (
              <GithubPicker
                colors={textColors}
                onChangeComplete={(color) =>
                  setText((prev) => ({ ...prev, color: color.hex }))
                }
              />
            )}
            {editText.size && text.text && (
              <div className="editTextSize">
                <div className="progbar" style={{ padding: "0 5px 0 5px" }}>
                  <input
                    type="range"
                    min={0}
                    max={textSize.length - 1}
                    value={text.size}
                    onChange={({ target }) =>
                      setText((prev) => ({ ...prev, size: target.value }))
                    }
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    alignItems: "flex-end",
                  }}
                >
                  {textSize.map((size, index) => (
                    <div
                      onClick={() =>
                        setText((prev) => ({ ...prev, size: index }))
                      }
                      className="textSize"
                      key={index}
                      style={{
                        background:
                          textSize[text.size] === size ? "#19062a" : "",
                        color:
                          textSize[text.size] === size ? "#fff" : "#19062a",
                        fontSize: size,
                      }}
                    >
                      a
                    </div>
                  ))}
                </div>
              </div>
            )}
            {editText.style && text.text && (
              <div className="editTextStyle">
                {textStyles.map((style, index) => (
                  <div
                    className="textStyle"
                    key={index}
                    style={
                      style === text.style
                        ? {
                            background: "#fff",
                          }
                        : {}
                    }
                    onClick={() => setText((prev) => ({ ...prev, style }))}
                  >
                    <span
                      style={{
                        fontFamily: style,
                        color: text.color,
                      }}
                    >
                      {text.text.substring(0, 19)}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <div className="textActionImg">
              <img
                src={size}
                alt=""
                className="mR10"
                onClick={handleChangeTextSize}
              />
              <img
                src={textOption}
                alt=""
                onClick={handleChangeTextStyle}
                className="mR10"
              />
              <img src={color} alt="" onClick={handleChangeTextColor} />
            </div>
          </div> */}
          <div className="textInput">
            <input
              type="text"
              placeholder="Add your AI prompt here"
              className="formControl"
              onChange={(e) =>
                setText((prev) => ({
                  ...prev,
                  text: e.target.value,
                }))
              }
              value={text.text}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default React.memo(TextComponent);
