import { FC, ReactNode, useEffect } from "react";
import { Modal as AntdModal } from "antd";

export interface ModalProps {
  open: boolean;
  title?: ReactNode;
  onClose: () => void;
  width?: number | string;
  rootClassName?: string;
  children?: ReactNode;
}

export const Modal: FC<ModalProps> = ({
  open,
  title,
  onClose,
  width,
  rootClassName,
  children,
}) => {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [open]);

  return (
    <AntdModal
      open={open}
      onCancel={onClose}
      title={title}
      footer={null}
      centered
      width={width}
      closable
      maskClosable
      keyboard
      rootClassName={rootClassName}
    >
      {children}
    </AntdModal>
  );
};
