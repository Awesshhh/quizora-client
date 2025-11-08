import React, { useEffect } from "react";

export default function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000); // disparaît après 3s
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`absolute top-0 left-0 z-[999999] w-full h-full bg-black/70 flex justify-center items-center ${
        type === "success" ? "text-green-600" : "text-red-600"
      }`}
    >
      <div className="flex items-center justify-center bg-white h-[200px] w-[450px] text-2xl rounded-lg shadow-lg p-4">
          <i className={`ri-${type === "success" ? "check-line" : "error-warning-line"} text-4xl mr-2`}></i>
          <span>{message}</span>
      </div>
    </div>
  );
}
