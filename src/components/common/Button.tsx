import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: "primary" | "outline" | "light";
  icon?: boolean;
  className?: string;
  onClick?: () => void;
}

function Button({
  children,
  to,
  href,
  variant = "primary",
  icon = true,
  className = "",
  onClick
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {icon && <ArrowUpRight size={18} />}
    </>
  );

  const classes = `custom-button button-${variant} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <button className={classes} onClick={onClick}>
      {content}
    </button>
  );
}

export default Button;