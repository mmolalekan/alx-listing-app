// Card component props
export interface CardProps {
  title?: string;
  description?: string;
  imageUrl?: string;
}

// Button component props
export interface ButtonProps {
  label?: string;
  onClick?: () => void;
  disabled?: boolean;
}
