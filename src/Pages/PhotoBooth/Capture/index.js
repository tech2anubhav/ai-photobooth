import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { saveAs } from "file-saver";
import Webcam from "react-webcam";
import sound from "../../../Assets/Sounds/camerashutter6305.mp3";
import Background from "../../../Assets/background/index";
import Stickers from "../../../Assets/sticker/index";
import Frames from "../../../Assets/Frames/index";
import { uploadImage } from "../../../_api";
import { camIcon, urlImage } from "../../../Assets/img";
import {
  copyUrlBlock,
  galleryButton,
  photoboothContents,
  shareButton,
  textFixer,
  webCamSettings,
} from "../../../utils/fixers";
import SliderComponent from "./Slider";
import StickerComponent from "./Sticker";
import TextComponent from "./TextComponent";
import ButtonLoder from "../../../components/ButtonLoder";
import CopyUrl from "../../../components/CopyUrl.js";
import ModalComponent from "../../../components/Modal";
import { models } from "../../../Assets/models";
import imageCompression from "browser-image-compression";
import mainLogo from "../../../Assets/img/logo.svg";
import topBdr from "../../../Assets/img/top-border.png";
import bottomBdr from "../../../Assets/img/bottom-border.png";
import useWindowDimensions from "../../../components/dimensions.js";

export default function Capture() {
  const { height } = useWindowDimensions();
  const navigate = useNavigate();
  const webCamRef = useRef(null);
  const imageFrameRef = useRef(null);

  const [selectedBackground, selectBackground] = useState(null);
  const [selectedModel, selectModel] = useState(models[0]);
  const [selectedFrame, selectFrame] = useState(
    Frames.length === 1 ? Frames[0] : null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [url, setUrl] = useState(null);
  const [copyBtn, setCopyBtn] = useState(false);
  const [camImage, setCamImage] = useState(null);
  const [camImageWithBg, setCamImageWithBg] = useState(null);
  const [progress, setProgress] = useState(0);
  const [activeSticker, activateSticker] = useState(null);
  const [selectedStickers, selectStickers] = useState([]);
  const [frameCenter, setFrameCenter] = useState({});
  const [text, setText] = useState(textFixer);
  const [stickerId, setStickerId] = useState(0);
  const [bg, setBg] = useState(null);

  useEffect(() => {
    if (imageFrameRef.current) {
      setFrameCenter({
        x: imageFrameRef.current.clientWidth / 2 - 75,
        y: imageFrameRef.current.clientHeight / 2 - 75,
      });
      setText((prev) => ({
        ...prev,
        position: {
          x: imageFrameRef.current.clientWidth / 2 - 75,
          y: imageFrameRef.current.clientHeight / 2 - 75,
        },
      }));
    }
  }, [imageFrameRef]); // eslint-disable-line

  function capture() {
    new Audio(sound).play();
    const imageSrc = webCamRef.current.getScreenshot();
    if (photoboothContents.includes("background")) setCamImageWithBg(imageSrc);
    else {
      setCamImage(imageSrc);
      next();
    }
  }

  function clearBackground() {
    if (photoboothContents.includes("background")) {
      setCamImage(camImageWithBg);
      next();
      return;
    }

    setCamImage(camImageWithBg);
    next();
  }

  function clickAgain() {
    selectModel(Frames.length === 1 ? Frames[0] : null);
    selectBackground(null);
    setCamImage(null);
    setCamImageWithBg(null);
    setProgress(0);
    setUrl(null);
    selectStickers([]);
    setText(textFixer);
    setProgress(0);
    selectFrame(null);
  }

  const back = () => setProgress(progress - 1);

  const next = () => {
    if (progress === 1 && bg === null) return;
    setProgress(progress + 1);
  };

  async function uploadFinalImage(dataURL) {
    setLoading(true);

    let blob = await fetch(selectedModel);
    blob = await blob.blob();

    // const options = {
    //   maxSizeMB: 0.5,
    //   maxWidthOrHeight: 1920,
    //   useWebWorker: true,
    // };

    // const compressedImage = await imageCompression(blob, options);
    const model = await imageCompression.getDataUrlFromFile(blob);

    const imageData = {
      target_image: model,
      source_image: dataURL,
      face_index: [0],
      scale: 1,
      upscale_visibility: 1,
      face_restorer: "None",
      restorer_visibility: 1,
      model:
        "E:\\AI PhotoBooth\\sd.webui1\\webui\\models\\roop\\inswapper_128.onnx",
    };

    uploadImage({
      body: imageData,
      setLoading,
      setError,
      setUrl,
    });
  }

  function handleImageDownload() {
    saveAs(url, "CapturedImage.jpeg");
  }

  function handleOpenModal() {
    setShowModal(true);
  }

  function handleCloseModel() {
    setShowModal(false);
  }

  function handleCopyButton() {
    setCopyBtn(true);
    setTimeout(() => {
      setCopyBtn(false);
    }, 3000);
  }

  function addNewSticker(sticker) {
    selectStickers((prev) => [
      ...prev,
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
    activateSticker(stickerId);
    setStickerId((prev) => prev + 1);
  }

  const ActionBlock = () =>
    !camImageWithBg && !camImage ? (
      <div className="actionBlock">
        <div className="text-center mT30 mB30">
          <button className="rippleBtn capture" onClick={capture}>
            <span>
              <img src={camIcon} alt="" />
            </span>
          </button>
        </div>
      </div>
    ) : (
      <>
        <div className="actionBlock btnAction">
          <div className="text-center mT30 btnsOuter">
            <button
              className="rippleBtn clickAgain mR10"
              disabled={loading}
              onMouseUpCapture={
                progress - 1 === 0 || (!camImage && camImageWithBg) || url
                  ? clickAgain
                  : back
              }
            >
              {progress - 1 === 0 || (!camImage && camImageWithBg) || url
                ? "Click Again"
                : "Back"}
            </button>
            {url && shareButton && false && (
              <button
                className="rippleBtn clickAgain share mR10"
                onClick={handleOpenModal}
              >
                <span>Share</span>
              </button>
            )}
            <button
              className="rippleBtn mR10"
              style={{ color: "red" }}
              disabled={loading}
              onMouseUpCapture={
                url
                  ? handleImageDownload
                  : progress + 1 === photoboothContents.length ||
                    photoboothContents.length === 1
                  ? () => uploadFinalImage(camImage)
                  : !camImage && camImageWithBg
                  ? clearBackground
                  : next
              }
            >
              {url ? (
                "Download"
              ) : loading ? (
                <ButtonLoder />
              ) : progress + 1 === photoboothContents.length ||
                photoboothContents.length === 1 ? (
                "Submit"
              ) : !camImage && camImageWithBg ? (
                "Looking Good"
              ) : (
                "Next"
              )}
            </button>
          </div>
        </div>
        {error ? (
          <span className="upload-error">{error} </span>
        ) : url && copyUrlBlock ? (
          <CopyUrl
            copyBtn={copyBtn}
            icon={urlImage}
            onCopy={handleCopyButton}
            url={url}
          />
        ) : null}
      </>
    );

  return (
    <section
      className="wrapper ellipse-bg"
      style={{ height, overflowY: "auto", padding: "20px 0px" }}
    >
      <img src={topBdr} className="top-bdr" alt="" />
      <img src={bottomBdr} className="bottom-bdr" alt="" />
      <div
        className="mainLogo"
        style={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <img style={{ maxWidth: 150 }} src={mainLogo} alt="" />
      </div>
      <div className="container">
        <div
          className="framephotoboothOuter"
          style={{
            margin: "unset",
            height: "unset",
            ...(url ? { justifyContent: "center" } : {}),
          }}
        >
          {galleryButton && (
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
          )}

          <div className={url ? "framephotoboothpreview" : ""}>
            {url ? (
              <div className="pictureArea dynmaicBg">
                <img
                  className="capturePic"
                  style={{ maxHeight: "60vh", marginTop: 10 }}
                  src={url}
                  alt=""
                />
              </div>
            ) : (
              <div className="framephotobooth">
                <div
                  className="descpertionSec takephotoSec"
                  style={
                    selectedBackground
                      ? {
                          backgroundImage: `url(${selectedBackground})`,
                          backgroundSize: "cover",
                        }
                      : {}
                  }
                  ref={imageFrameRef}
                >
                  {camImage ? (
                    <div className="pictureArea dynmaicBg">
                      <img
                        style={{ width: 240, height: 240 }}
                        className="capturePic"
                        src={camImage}
                        alt=""
                      />
                    </div>
                  ) : !camImageWithBg ? (
                    <Webcam {...webCamSettings} ref={webCamRef} />
                  ) : (
                    <img className="capturePic" src={camImageWithBg} alt="" />
                  )}
                  {((photoboothContents.includes("model") &&
                    progress >= photoboothContents.indexOf("model")) ||
                    Frames.length === 1) && (
                    <div className="frameV2">
                      <img className="capturePic" src={selectedFrame} alt="" />
                    </div>
                  )}
                  {photoboothContents.includes("sticker") &&
                    progress >= photoboothContents.indexOf("sticker") && (
                      <StickerComponent
                        activeSticker={activeSticker}
                        activateSticker={activateSticker}
                        selectedStickers={selectedStickers}
                        selectStickers={selectStickers}
                      />
                    )}
                  {photoboothContents.includes("text") &&
                    progress >= photoboothContents.indexOf("text") && (
                      <TextComponent
                        frameCenter={frameCenter}
                        text={text}
                        setText={setText}
                      />
                    )}
                </div>
              </div>
            )}

            {(photoboothContents[progress] === "background" ||
              photoboothContents[progress] === "model" ||
              photoboothContents[progress] === "sticker") &&
              !url && (
                <SliderComponent
                  action={(item, index) => {
                    if (loading) return;
                    else if (photoboothContents[progress] === "background") {
                      selectBackground(item);
                      setBg(`background${index + 1}`);
                    } else if (photoboothContents[progress] === "model") {
                      selectModel(item);
                    } else addNewSticker(item);
                  }}
                  activeItem={
                    photoboothContents[progress] === "background"
                      ? selectedBackground
                      : photoboothContents[progress] === "model"
                      ? selectedModel
                      : selectedStickers
                  }
                  ac={bg}
                  items={
                    photoboothContents[progress] === "background"
                      ? Background
                      : photoboothContents[progress] === "model"
                      ? models
                      : Stickers
                  }
                  text={
                    photoboothContents[progress] === "background"
                      ? "Add Background"
                      : photoboothContents[progress] === "model"
                      ? "Select Model"
                      : "Add Stickers"
                  }
                />
              )}
            <ActionBlock />
          </div>
        </div>
      </div>

      {shareButton && showModal && (
        <ModalComponent open={showModal} close={handleCloseModel} ulr={url} />
      )}

      <div id="warning-message">
        This photo-booth is only viewable in portrait mode
      </div>
    </section>
  );
}
