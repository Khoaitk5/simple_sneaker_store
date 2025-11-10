import React from "react";
import Toast from "./Toast";

const ToastContainer = ({ notifications, removeNotification }) => {
  if (notifications.length === 0) return null;

  return (
    <div
      className="toast-container position-fixed"
      style={{
        top: "20px",
        right: "20px",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "10px",
      }}
    >
      {notifications.map((notification) => (
        <Toast
          key={notification.id}
          message={notification.message}
          type={notification.type}
          onClose={() => removeNotification(notification.id)}
          duration={notification.duration}
        />
      ))}
    </div>
  );
};

export default ToastContainer;

