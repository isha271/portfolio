import React from 'react';

interface ToastProps {
  message: string;
  visible: boolean;
  clickable?: boolean;
  onClick?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, visible, clickable, onClick }) => {
  return (
    <div
      id="toast"
      role="status"
      className={`${visible ? 'on' : ''}${clickable ? ' clickable' : ''}`}
      onClick={clickable ? onClick : undefined}
    >
      {message}
    </div>
  );
};
