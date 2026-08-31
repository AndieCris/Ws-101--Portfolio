import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "dark" | "outline";
};

export function Button({ children, href, variant = "dark" }: ButtonProps) {
  return <Link className={`button button-${variant}`} href={href}>{children}<span className="button-arrow">↗</span></Link>;
}