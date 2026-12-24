
type Variant = "primary" | "secondary";

const variantClasses = {
  primary: "px-md py-sm bg-accent hover:bg-accent-hover text-background cursor-pointer rounded-full uppercase duration-500 focus:outline-none",
  secondary: "px-md py-sm bg-background text-foreground hover:text-background cursor-pointer border border-border hover:bg-foreground rounded-full uppercase duration-500 focus:outline-none",
};


type ButtonProps = {
    type: "button" | "submit";
    variant: Variant;
    disabled?: boolean
    loading?: boolean;
    children: React.ReactNode | string;
    className?: string
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const Button = ({type, variant, disabled, loading, className, onClick, children}: ButtonProps) => {
  return (
    <button onClick={onClick} className={`${variantClasses[variant]} ${className ?? ""}`} type={type} disabled={loading || disabled}>
      {children}
    </button>
  )
}