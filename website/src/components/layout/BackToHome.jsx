import { Link } from "react-router-dom";
import Icon from "../common/Icon";

export default function BackToHome() {
  return (
    <Link className="back-to-home" to="/" aria-label="Back to the SVCN home page">
      <Icon name="arrow" />
      <span>Back to Home</span>
    </Link>
  );
}
