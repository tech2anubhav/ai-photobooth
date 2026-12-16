import React from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";

export default function CopyUrl({ copyBtn, icon, onCopy, url }) {
  return (
    <div className="copyUrl">
      <img src={icon} alt="" height={24} width={24} />
      <input
        value={url}
        onChange={() => false}
        type="text"
        className="inputText"
      />

      <CopyToClipboard text={url} onCopy={onCopy}>
        {!copyBtn ? (
          <button className="rippleBtn mL10">Copy</button>
        ) : (
          <button className="rippleBtn clickAgain" disabled={copyBtn}>
            Copied
          </button>
        )}
      </CopyToClipboard>
    </div>
  );
}
