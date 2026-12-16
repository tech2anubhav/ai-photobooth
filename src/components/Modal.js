import React from "react";
import Modal from "react-modal";
import { FacebookShareButton, TwitterShareButton } from "react-share";
import { customModalStyles } from "../utils/fixers";

export default function ModalComponent({ close, open, url }) {
  return (
    <Modal
      isOpen={open}
      onRequestClose={close}
      style={customModalStyles}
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
  );
}
