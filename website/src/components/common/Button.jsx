import { Link } from "react-router-dom";
import Icon from "./Icon";

/** variant: primary | outline | light ; use `to` for routes, `href` for links, otherwise a <button>. */
export default function Button({ variant = "primary", to, href, icon, children, className = "", ...rest }) {
  const cls = `btn btn-${variant} ${className}`;
  const content = (<>{children}{icon && <Icon name={icon} className="btn-ico" />}</>);
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>;
  return <button type="button" className={cls} {...rest}>{content}</button>;
}
