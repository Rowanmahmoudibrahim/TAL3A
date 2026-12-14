
import Link from "next/link";
import "./LoginButton.css";

export default function LoginButton() {
  return (
    <Link href="/login" className="uiverse-button">
      <span className="button-content">Login</span>
    </Link>
  );
}
