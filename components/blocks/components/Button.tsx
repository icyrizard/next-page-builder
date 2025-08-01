import React from "react";
import { FaSpinner } from "react-icons/fa";
import classNames from "classnames";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingText?: React.ReactNode;
  colorPalette?: "primary" | "secondary" | "danger" | "success"; // Add more if needed
}

const colorClasses = {
  primary: "bg-primary hover:bg-primary-hover-dark text-white",
  secondary: "bg-secondary hover:bg-secondary-hover-dark text-white",
  tertiary: "bg-tertiary hover:bg-tertiary-hover-dark text-white",
  danger: "bg-red-600 hover:bg-red-700 text-white",
  success: "bg-green-600 hover:bg-green-700 text-white",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      loading,
      loadingText,
      children,
      disabled,
      colorPalette = "primary",
      className,
      ...rest
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        disabled={loading || disabled}
        className={classNames(
          "px-4 py-2 cursor-pointer rounded-md flex items-center justify-center font-medium transition duration-150" +
            " ease-in-out",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          colorClasses[colorPalette],
          className,
        )}
        {...rest}
      >
        {loading ? (
          <>
            <FaSpinner className="animate-spin mr-2" />
            {loadingText ? (
              loadingText
            ) : (
              <span className="opacity-0">{children}</span>
            )}
          </>
        ) : (
          children
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
