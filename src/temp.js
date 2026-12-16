import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { saveAs } from "file-saver";
import Webcam from "react-webcam";
import sound from "../../../Assets/Sounds/camerashutter6305.mp3";
import Background from "../../../Assets/background/index";
import Stickers from "../../../Assets/sticker/index";
import CamIcon from "../../../Assets/img/camera-icon.svg";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
// import { uploadImage, removeBackground } from "../../../_api";
import { uploadImage } from "../../../_api";
import SWR from "../../500";
import html2canvas from "html2canvas";
import Modal from "react-modal";
import { CopyToClipboard } from "react-copy-to-clipboard";
import urlImage from "../../../Assets/img/url-image.png";
import imageCompression from "browser-image-compression";
import size from "../../../Assets/img/size.png";
import textOption from "../../../Assets/img/textOption.png";
import color from "../../../Assets/img/color.png";
import resizeimage from "../../../Assets/img/resize.png";
import abc from "../../../Assets/img/abc2.png";
import edit from "../../../Assets/img/edit.png";
import { Rnd } from "react-rnd";
import { GithubPicker } from "react-color";
import { textSize as textSizes } from "../../../utils/fixers";
import { textStyle as textStyles } from "../../../utils/fixers";
import { textColor as textColors } from "../../../utils/fixers";
import { FacebookShareButton, TwitterShareButton } from "react-share";
import SliderComponent from "./Slider";
import Frames from "../../../Assets/Frames/index";

export default function Capture() {
  const navigate = useNavigate();
  const webCamRef = useRef(null);
  const imageFrameRef = useRef(null);

  const [selectedBackground, selectBackground] = useState(null);
  const [selectedFrame, selectFrame] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [url, setUrl] = useState(null);
  const [copyBtn, setCopyBtn] = useState(false);
  const [camImage, setCamImage] = useState(null);
  const [finalImage, setFinalImage] = useState(null);
  const [camImageWithBg, setCamImageWithBg] = useState(null);
  const [camLoading, setCamLoading] = useState(false);
  const [progress, setProgress] = useState(1);
  const [stickerId, setStickerId] = useState(0);
  const [activeSticker, activateSticker] = useState(null);
  // const [rotateSticker, setRotateSticker] = useState(false);
  const [selectedStickers, selectStickers] = useState([]);
  const [imgCompress, setImgCompress] = useState(null);
  const [text, setText] = useState("");
  const [addtext, setAddText] = useState(true);
  const [editTextColor, setEditTextColor] = useState(false);
  const [editText, setEditText] = useState(false);
  const [textSize, setTextSize] = useState(0);
  const [textColor, setTextColor] = useState("#000");
  const [textStyle, setTextStyle] = useState(0);
  const [frameCenter, setFrameCenter] = useState({});

  useEffect(() => {
    if (imageFrameRef.current)
      setFrameCenter({
        x: imageFrameRef.current.clientWidth / 2 - 75,
        y: imageFrameRef.current.clientHeight / 2 - 75,
      });
  }, [imageFrameRef]); // eslint-disable-line

  const capture = () => {
    new Audio(sound).play();
    const imageSrc = webCamRef.current.getScreenshot();
    setCamImageWithBg(imageSrc);
    setCamLoading(true);
    // removeBackground({
    //   body: imageSrc,
    //   setCamImage,
    //   setCamLoading,
    //   setProgress,
    // });
    setTimeout(() => {
      setCamImage(abc);
      setCamLoading(false);
    }, 1000);
  };

  const clickAgain = () => {
    selectFrame(null);
    selectBackground(null);
    setCamImage(null);
    setCamImageWithBg(null);
    setProgress(0);
    setUrl(null);
    selectStickers([]);
    setAddText(true);
    setEditTextColor("");
    setText("");
    setProgress(0);
    setTextStyle(0);
    setTextSize(0);
  };

  const back = () => setProgress(progress - 1);
  const next = () => setProgress(progress + 1);

  const handleImageUpload = () => {
    setLoading(true);
    html2canvas(imageFrameRef.current, { scale: 2 }).then(function (canvas) {
      const dataURL = canvas.toDataURL("image/jpeg");
      changeDataUrlToBlob(dataURL);
    });
  };

  const changeDataUrlToBlob = async (url) => {
    let blob = await fetch(url);
    blob = await blob.blob();
    setImgCompress(blob);
  };

  const compressImage = async () => {
    const options = {
      maxSizeMB: 0.5,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
    };

    const compressedImage = await imageCompression(imgCompress, options);
    const dataURL = await imageCompression.getDataUrlFromFile(compressedImage);
    uploadFinalImage(dataURL);
  };

  const uploadFinalImage = (dataURL) => {
    setFinalImage(dataURL);
    const imageData = new FormData();
    imageData.append("base64", dataURL);
    uploadImage({
      body: imageData,
      setLoading,
      setError,
      setUrl,
    });
  };

  useEffect(() => {
    if (imgCompress) {
      compressImage();
    }
  }, [imgCompress]); // eslint-disable-line

  const handleImageDownload = () => {
    saveAs(finalImage, "CapturedImage.jpeg");
  };

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModel = () => {
    setShowModal(false);
  };

  const handleCopyButton = () => {
    setCopyBtn(true);
    setTimeout(() => {
      setCopyBtn(false);
    }, 3000);
  };

  // function onMouseMove({ clientX, clientY }) {
  //   if (rotateSticker) {
  //     const getCenter = (element) => {
  //       const { left, top, width, height } = element.getBoundingClientRect();
  //       return { x: left + width / 2, y: top + height / 2 };
  //     };
  //     const element = document.getElementById(activeSticker);
  //     const stickerCenter = getCenter(element);
  //     const angle = Math.atan2(
  //       clientY - stickerCenter.y,
  //       clientX - stickerCenter.x
  //     );
  //     let translate;
  //     if (element.style.transform.includes("translate"))
  //       translate = element.style.transform.substring(
  //         element.style.transform.indexOf("translate"),
  //         element.style.transform.indexOf(")") + 1
  //       );
  //     element.style.transform = `${translate} rotate(${angle + 0.75}rad)`;
  //   }
  // }

  useEffect(() => {
    document.addEventListener("mouseup", (e) => {
      if (e.target.className !== "capturePic") {
        activateSticker(null);
      }
      if (e.target.className === "frameV2") {
        setEditText(false);
      }

      // setRotateSticker(true);
      // document.removeEventListener("mousemove", onMouseMove);
      // document.removeEventListener("ondrag", onMouseMove);
      // setRotateSticker(false);
    });

    // document.addEventListener("mousemove", onMouseMove);
    // document.onselectstart = false;

    return () =>
      document.removeEventListener("mouseup", (e) => {
        if (e.target.className !== "capturePic") activateSticker(null);
        if (e.target.className === "frameV2") {
          setEditText(false);
        }

        // document.removeEventListener("mousemove", onMouseMove);
        // document.removeEventListener("ondrag", onMouseMove);
        // setRotateSticker(false);
      });
  }, []); // eslint-disable-line

  const handleRemoveSticker = (event) => {
    selectStickers((stickers) =>
      stickers.map((sticker) =>
        sticker.id !== parseInt(event.target.id) ? sticker : {}
      )
    );
  };

  function handleResizeSticker(e, sticker) {
    let stickers = selectedStickers.filter((item) => item.id !== sticker.id);
    selectStickers([
      ...stickers,
      {
        ...sticker,
        size: {
          x: document.getElementById(sticker.id).style.width,
          y: document.getElementById(sticker.id).style.height,
        },
        position: {
          x: sticker.position.x,
          y: sticker.position.y,
        },
      },
    ]);
  }

  function handleDragSticker(e, sticker) {
    let stickers = selectedStickers.filter((item) => item.id !== sticker.id);
    selectStickers([
      ...stickers,
      {
        ...sticker,
        size: {
          x: sticker.size.x,
          y: sticker.size.y,
        },
        position: {
          x: e.layerX - e.offsetX,
          y: e.layerY - e.offsetY,
        },
      },
    ]);
  }

  const handleChangeTextColor = () => setEditTextColor(!editTextColor);

  const handleChangeTextSize = () => {
    if (textSize < textSizes.length - 1) {
      setTextSize(textSize + 1);
    } else setTextSize(0);
  };

  const handleChangeTextStyle = () => {
    if (textStyle < textStyles.length - 1) setTextStyle(textStyle + 1);
    else setTextStyle(0);
  };

  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
    },
  };

  const style = {
    background: "transparent",
    height: "100%",
    border: "dashed 1px",
    position: "relative",
  };

  const renderCapture = () => (
    <>
      <div className="framephotobooth " ref={imageFrameRef}>
        <div className="descpertionSec takephotoSec">
          <div className="pictureArea dynmaicBg">
            {!camImageWithBg ? (
              <Webcam
                id="my-video"
                className="capturePic"
                audio={false}
                ref={webCamRef}
                screenshotFormat="image/jpeg"
                forceScreenshotSourceSize="true"
                screenshotQuality={1}
                videoConstraints={{
                  width: 700,
                  height: 700,
                  facingMode: "user",
                }}
              />
            ) : (
              <img className="capturePic" src={camImageWithBg} alt="" />
            )}
          </div>
        </div>
      </div>

      {!camImageWithBg ? (
        <div className="actionBlock">
          <div className="text-center mT30 mB30">
            <button
              className="rippleBtn capture"
              onClick={capture}
              disabled={camLoading}
            >
              {camLoading ? (
                <div
                  style={{
                    display: "flex",
                    width: "80%",
                    justifyContent: "space-around",
                    alignItems: "center",
                    color: "yellow",
                  }}
                >
                  <i className="fa fa-spinner fa-spin" />
                </div>
              ) : (
                <span>
                  <img src={CamIcon} alt="" />
                </span>
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="actionBlock btnAction">
          <div className="text-center mT30 btnsOuter">
            <button
              className="rippleBtn clickAgain mR10"
              disabled={loading}
              onClick={clickAgain}
            >
              Click Again
            </button>
            <button
              className="rippleBtn mR10"
              disabled={loading}
              onClick={next}
            >
              Looking Good
            </button>
          </div>
        </div>
      )}
    </>
  );

  const renderBackground = () => (
    <>
      <div
        className="framephotobooth "
        style={{
          background: `url(${selectedBackground})`,
        }}
        ref={imageFrameRef}
      >
        <div className="descpertionSec takephotoSec">
          {camImage ? (
            <div className="pictureArea dynmaicBg">
              <img className="capturePic" src={camImage} alt="" />
            </div>
          ) : null}
        </div>
      </div>

      <div className="actionBlock btnAction">
        <div className="text-center mT30 btnsOuter">
          {!selectedBackground ? (
            <button
              className={`rippleBtn clickAgain mR10 ${
                loading ? "disable" : ""
              }`}
              disabled={loading}
              onClick={clickAgain}
            >
              <span>Click Again</span>
            </button>
          ) : (
            <button
              className="rippleBtn clickAgain mR10"
              disabled={loading}
              onClick={() => selectBackground(null)}
            >
              Back
            </button>
          )}
          <button
            className="rippleBtn mR10"
            disabled={loading}
            onClick={next}
            type="button"
          >
            Next
          </button>
        </div>

        <SliderComponent
          items={Background}
          onClick={(background) => selectBackground(background)}
        />
      </div>
    </>
  );

  const renderFrame = () => (
    <>
      <div
        className="framephotobooth "
        style={{
          background: `url(${selectedBackground})`,
        }}
        ref={imageFrameRef}
      >
        <div className="descpertionSec takephotoSec">
          {camImage ? (
            <div className="pictureArea dynmaicBg">
              <img className="capturePic" src={camImage} alt="" />
            </div>
          ) : null}
          {selectedFrame ? (
            <div className="frameV2">
              <img className="capturePic" src={selectedFrame} alt="" />
            </div>
          ) : null}
        </div>
      </div>

      <div className="actionBlock btnAction">
        <div className="text-center mT30 btnsOuter">
          <button
            className="rippleBtn clickAgain mR10"
            disabled={loading}
            onClick={back}
          >
            Back
          </button>
          <button className="rippleBtn mR10" disabled={loading} onClick={next}>
            Next
          </button>
        </div>

        <SliderComponent
          items={Frames}
          onClick={(frame) => selectFrame(frame)}
        />
      </div>
    </>
  );

  const renderSticker = () => (
    <>
      <div className="framephotobooth" id="imageRef">
        <div
          style={{ backgroundImage: `url(${selectedBackground})` }}
          className="descpertionSec takephotoSec"
          ref={imageFrameRef}
        >
          {camImage ? (
            <div className="pictureArea dynmaicBg">
              <img className="capturePic" src={camImage} alt="" />
            </div>
          ) : null}
          {selectedFrame ? (
            <div className="frameV2">
              <img className="capturePic" src={selectedFrame} alt="" />
            </div>
          ) : null}
          <div className="frameV2" style={{ overflow: "hidden" }}>
            {selectedStickers.map((sticker, index) => (
              <Rnd
                enableResizing={{
                  top: false,
                  right: false,
                  bottom: false,
                  left: false,
                  topRight: false,
                  bottomRight: true,
                  bottomLeft: false,
                  topLeft: false,
                }}
                default={{
                  x: sticker.position?.x,
                  y: sticker.position?.y,
                  width: sticker.size?.x,
                  height: sticker.size?.y,
                }}
                disableDragging={activeSticker !== sticker.id}
                key={index}
                id={sticker.id}
                lockAspectRatio={true}
                onDragStop={(e) => handleDragSticker(e, sticker)}
                onResizeStop={(e) => handleResizeSticker(e, sticker)}
              >
                {activeSticker === sticker.id ? (
                  <div style={style}>
                    <div
                      className="topLeft cornersIcons"
                      onMouseDownCapture={handleRemoveSticker}
                    >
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
                      className="capturePic"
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
                    style={{ ...style, border: "none" }}
                    onClick={() => activateSticker(sticker.id)}
                  >
                    <img
                      className="capturePic"
                      src={sticker.sticker}
                      height="100%"
                      alt=""
                    />
                  </div>
                )}
              </Rnd>
            ))}
          </div>
        </div>
      </div>

      <div className="actionBlock btnAction">
        <div className="text-center mT30 btnsOuter">
          <button
            className="rippleBtn clickAgain mR10"
            disabled={loading}
            onClick={back}
          >
            Back
          </button>
          <button className="rippleBtn mR10" disabled={loading} onClick={next}>
            Add Text
          </button>
        </div>
        <SliderComponent
          items={Stickers}
          onClick={(sticker) => {
            selectStickers([
              ...selectedStickers,
              {
                sticker: sticker,
                id: stickerId,
                size: { x: 100, y: 100 },
                position: {
                  x: frameCenter.x,
                  y: frameCenter.y,
                },
              },
            ]);

            setStickerId(stickerId + 1);
            activateSticker(stickerId);
          }}
        />
      </div>
    </>
  );

  const renderText = () => (
    <>
      <div
        className="framephotobooth"
        style={{ backgroundImage: `url(${selectedBackground})` }}
        ref={imageFrameRef}
      >
        <div className="descpertionSec takephotoSec">
          {camImage ? (
            <div className="pictureArea dynmaicBg">
              <img className="capturePic" src={camImage} alt="" />
            </div>
          ) : null}
          {selectedFrame ? (
            <div className="frameV2">
              <img className="capturePic" src={selectedFrame} alt="" />
            </div>
          ) : null}

          <div className="frameV2" style={{ overflow: "hidden" }}>
            {selectedStickers.map((sticker, index) => (
              <Rnd
                key={index}
                default={{
                  x: sticker.position?.x,
                  y: sticker.position?.y,
                  width: sticker.size?.x,
                  height: sticker.size?.y,
                }}
                lockAspectRatio={true}
                enableResizing={{
                  top: false,
                  right: false,
                  bottom: false,
                  left: false,
                  topRight: false,
                  bottomRight: true,
                  bottomLeft: false,
                  topLeft: false,
                }}
                id={sticker.id}
              >
                {activeSticker === sticker.id ? (
                  <div style={style}>
                    <div
                      className="topLeft cornersIcons"
                      onMouseDownCapture={handleRemoveSticker}
                    >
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
                    />
                  </div>
                ) : (
                  <div
                    style={{ ...style, border: "none" }}
                    onClick={() => activateSticker(sticker.id)}
                  >
                    <img
                      className="capturePic"
                      src={sticker.sticker}
                      height="100%"
                      alt=""
                    />
                  </div>
                )}
              </Rnd>
            ))}
          </div>

          <div className="frameV2" style={{ overflow: "hidden" }}>
            {/* <Draggable>
                <div>
                  <span
                    style={{
                      color: textColor,
                      fontSize: textSizes[textSize],
                      fontFamily: textStyles[textStyle],
                      cursor: "move",
                    }}
                  >
                    {text}
                  </span>
                </div>
              </Draggable> */}

            <Rnd
              default={{
                x: frameCenter?.x,
                y: frameCenter?.y,
              }}
              onDragStop={(e) =>
                setFrameCenter({
                  x: e.layerX - e.offsetX,
                  y: e.layerY - e.offsetY,
                })
              }
              enableResizing={false}
            >
              {editText && text ? (
                <div style={{ ...style, padding: 10 }}>
                  <div
                    className="topLeft cornersIcons"
                    onMouseDownCapture={() => setText("")}
                  >
                    {" "}
                    <i id="text" className="fa fa-close" />
                  </div>

                  <div
                    className="bottomRight cornersIcons"
                    onClick={() => setAddText(true)}
                  >
                    {" "}
                    <img src={edit} alt="" />
                  </div>
                  <span
                    style={{
                      color: textColor,
                      fontSize: textSizes[textSize],
                      fontFamily: textStyles[textStyle],
                      cursor: "move",
                    }}
                  >
                    {text}
                  </span>
                  <div
                    className="capturePic"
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
                <span
                  onClick={() => setEditText(true)}
                  style={{
                    color: textColor,
                    fontSize: textSizes[textSize],
                    fontFamily: textStyles[textStyle],
                    cursor: "move",
                  }}
                >
                  {text}
                </span>
              )}
            </Rnd>
          </div>

          {addtext && (
            <div className="frameV2">
              <div className="addTextModal">
                <div
                  className="textAction"
                  style={!editTextColor ? { justifyContent: "flex-end" } : {}}
                >
                  {editTextColor && (
                    <GithubPicker
                      colors={textColors}
                      onChangeComplete={(color) => setTextColor(color.hex)}
                    />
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
                </div>
                <div className="textInput">
                  <input
                    type="text"
                    placeholder="Add your text here"
                    className="formControl"
                    onChange={(e) => setText(e.target.value)}
                    value={text}
                  />
                </div>

                <button
                  className="rippleBtn mt-4 "
                  onClick={() => {
                    setAddText(false);
                    setEditText(true);
                  }}
                  type="button"
                >
                  Save Text
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="actionBlock btnAction">
        <div className="text-center mT30 btnsOuter">
          <button className="rippleBtn clickAgain mR10" onClick={back}>
            Back
          </button>
          {!addtext && !text && (
            <button
              className="rippleBtn mR10"
              onClick={() => setAddText(true)}
              type="button"
            >
              Add Text
            </button>
          )}
          <button
            className="rippleBtn mR10"
            disabled={loading || editText || addtext}
            onClick={handleImageUpload}
          >
            {loading ? (
              <div
                style={{
                  display: "flex",
                  width: "80%",
                  justifyContent: "space-around",
                  alignItems: "center",
                }}
              >
                <i className="fa fa-spinner fa-spin" />
              </div>
            ) : (
              "Submit"
            )}
          </button>
        </div>
      </div>
    </>
  );

  const renderFinal = () => (
    <>
      <div>
        <div className="framephotoboothpreview">
          <img src={finalImage} alt="" />
        </div>

        <div className="actionBlock btnAction">
          <div className="text-center mT30 btnsOuter">
            <div>
              <button
                className="rippleBtn clickAgain mR10"
                onClick={clickAgain}
              >
                <span>Click Again</span>
              </button>

              <button
                className="rippleBtn clickAgain share mR10"
                onClick={handleOpenModal}
              >
                <span>Share</span>
              </button>

              <button className="rippleBtn" onClick={handleImageDownload}>
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="copyUrl">
        <img src={urlImage} alt="" height={24} width={24} />
        <input
          value={url}
          onChange={() => false}
          type="text"
          className="inputText"
        />

        <CopyToClipboard text={url} onCopy={handleCopyButton}>
          {!copyBtn ? (
            <button className="rippleBtn mL10">Copy</button>
          ) : (
            <button className="rippleBtn clickAgain" disabled={copyBtn}>
              Copied
            </button>
          )}
        </CopyToClipboard>
      </div>
    </>
  );

  return error ? (
    <SWR />
  ) : (
    <section className="wrapper ellipse-bg">
      <div className="container">
        <div className="framephotoboothOuter">
          <div className="fixedActions">
            {/* <div className="fz22"> Take a selfie </div> */}
            <span
              className="rippleBtn"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/gallery")}
            >
              Gallery
            </span>
          </div>
          {progress === 5 || url
            ? renderFinal()
            : progress === 4
            ? renderText()
            : progress === 3
            ? renderSticker()
            : progress === 2
            ? renderFrame()
            : progress === 1
            ? renderBackground()
            : renderCapture()}
          {/* {renderText()} */}
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onRequestClose={handleCloseModel}
        style={customStyles}
        className="modal2"
        overlayClassName="overlay2"
      >
        <div className="text-center ">
          <div>
            <img src={url} alt="" />
          </div>
          <div className="modalActions">
            <FacebookShareButton url={url}>
              <button className="rippleBtn mR10">
                <span>
                  Facebook <i className="fa fa-share-alt" />
                </span>
              </button>
            </FacebookShareButton>

            <TwitterShareButton url={url}>
              <button className="rippleBtn clickAgain">
                <span>
                  Twitter <i className="fa fa-share-alt" />
                </span>
              </button>
            </TwitterShareButton>
          </div>
        </div>
      </Modal>

      <div id="warning-message">
        This photo-booth is only viewable in portrait mode
      </div>
    </section>
  );
}
