import { type ReactNode } from "react";
import { FiX } from "react-icons/fi";

type ModalProps = {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
  title: string;
};

function Modal({ children, isOpen, onClose, title }: ModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-gray-950/30 p-4 backdrop-blur-sm">
      <section className="w-full max-w-xl rounded-[24px] border border-gray-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,0.22)]">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[20px] font-semibold leading-6 text-gray-950">
            {title}
          </h2>
          <button
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-500 transition hover:bg-gray-50 hover:text-gray-950 active:scale-95 focus:outline-none focus:ring-4 focus:ring-gray-100"
            onClick={onClose}
            type="button"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-5">{children}</div>
      </section>
    </div>
  );
}

export default Modal;
