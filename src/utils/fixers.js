export const textColor = [
  "#000",
  "#FFF",
  "#B80000",
  "#DB3E00",
  "#FCCB00",
  "#008B02",
  "#006B76",
  "#1273DE",
  "#004DCF",
  "#5300EB",
  "#EB9694",
  "#FAD0C3",
  "#FEF3BD",
  "#C1E1C5",
];

export const photoboothContents = [
  "capture", // do not edit this option
  // "background",
  "model",
  // "sticker",
  // "text",
];

export const copyUrlBlock = false;

export const galleryButton = false;

export const galleryLink = true;

export const shareButton = true;

export const editTextFixer = { color: false, size: false, style: false };

export const textSize = ["16px", "20px", "24px", "28px", "32px", "34px"];

export const textStyle = ["", "Charm", "Great Vibes", "Italianno", "Niconne"];

export const eventName = "ai_photobooth";

export const textFixer = {
  color: textColor[0],
  edit: { all: true, color: false, size: false, style: false },
  options: true,
  position: {},
  size: 2,
  style: textStyle[0],
  text: "",
};

export const customModalStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

export const style = {
  background: "transparent",
  height: "100%",
  border: "dashed 1px",
  position: "relative",
};

export const webCamSettings = {
  id: "my-video",
  className: "capturePic",
  audio: false,
  screenshotFormat: "image/jpeg",
  forceScreenshotSourceSize: "true",
  mirrored: true,
  screenshotQuality: 1,
  videoConstraints: {
    width: 240,
    height: 240,
    facingMode: "user",
  },
};

export const resizeSettings = {
  top: false,
  right: false,
  bottom: false,
  left: false,
  topRight: false,
  bottomRight: true,
  bottomLeft: false,
  topLeft: false,
};
