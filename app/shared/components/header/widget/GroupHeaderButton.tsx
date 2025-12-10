import React, { CSSProperties, useState } from "react";

export interface ButtonItem {
  id: string;
  text: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'active' | 'not_active'
}

export interface GroupButtonProps {
  buttons: Array<ButtonItem>;
  direction?: 'horizontal' | 'vertical';
  spacing?: number;
}

const buttonStyle: React.CSSProperties = {
  padding: '12px 24px',
  backgroundColor: 'transparent',
  color: 'white',
  border: 'none',
  cursor: 'pointer',
  fontSize: '16px',
  fontWeight: '500',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
}

const buttonHoverStyle: React.CSSProperties = {
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
};

const buttonActiveStyle: React.CSSProperties = {
  transform: 'scale(0.98)',
  color: '#00E4F0'
};

const buttonDisabledStyle: React.CSSProperties = {
  opacity: 0.5,
  cursor: 'not-allowed',
};

export const GroupHeaderButton: React.FC<GroupButtonProps> = ({
  buttons,
  direction = 'horizontal',
  spacing = 0
}) => {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [activeButton, setActiveButton] = useState<string | null>(null);

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: direction === 'vertical' ? 'column' : 'row',
    gap: `${spacing}px`,
    alignItems: 'center',
  };

  return (
    <div style={containerStyle}>
      {buttons.map((button) => {
        const isHovered = hoveredButton === button.id;
        const isActive = activeButton === button.id;

        const combinedStyle: CSSProperties = {
          ...buttonStyle,
          ...(isHovered && !button.disabled && buttonHoverStyle),
          ...(isActive && buttonActiveStyle),
          ...(button.disabled && buttonDisabledStyle),
        };

        return (
          <button
            key={button.id}
            style={combinedStyle}
            onClick={button.disabled ? undefined : button.onClick}
            onMouseEnter={() => !button.disabled && setHoveredButton(button.id)}
            onMouseLeave={() => setHoveredButton(null)}
            onMouseDown={() => !button.disabled && setActiveButton(button.id)}
            onMouseUp={() => setActiveButton(null)}
            disabled={button.disabled}>
            {button.text}
          </button>
        )
      })}
    </div>
  )
}