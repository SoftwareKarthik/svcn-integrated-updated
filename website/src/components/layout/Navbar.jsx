import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { NAV_LINKS, PRIMARY_NAV_LINKS, UTILITY_NAV_LINKS, COLLEGE } from "../../data/content";
import { scrollToId } from "../../utils";
import Icon from "../common/Icon";
import Logo from "./Logo";

function NavigationAnchor({ item, onSelect, active, onTopLevelPointerEnter }) {
  const { pathname } = useLocation();
  const isActive = active === item.id || item.to === pathname;

  const handlePointerEnter = (event) => {
    if (onTopLevelPointerEnter && event.pointerType === "mouse" && window.matchMedia("(min-width: 1181px)").matches) {
      onTopLevelPointerEnter();
    }
  };

  const props = {
    className: isActive ? "active" : undefined,
    "aria-current": isActive ? "location" : undefined,
    onClick: (event) => onSelect(event, item),
    onPointerEnter: handlePointerEnter,
  };

  if (item.to) return <Link to={item.to} {...props}>{item.label}</Link>;
  return <a href={item.id ? `#${item.id}` : (item.href || "#home")} {...props}>{item.label}</a>;
}

function positionFlyout(event) {
  const branch = event.currentTarget;
  if (event.target !== branch || !branch.open || !window.matchMedia("(min-width: 1181px)").matches) return;

  const root = branch.closest(".nav-sub-root");
  if (branch === root) {
    const viewport = document.documentElement.clientWidth;
    const menu = root.closest(".nav-submenu");
    const rightRoom = viewport - menu.getBoundingClientRect().right;
    root.classList.toggle("nav-sub-left", rightRoom < 390);
  }

  const panel = branch.lastElementChild;
  panel.style.removeProperty("--flyout-shift");
  const overflow = Math.max(0, panel.getBoundingClientRect().bottom - window.innerHeight + 12);
  panel.style.setProperty("--flyout-shift", -overflow + "px");
}


function NavigationDropdown({
  item,
  dropdownKey,
  openDropdown,
  setOpenDropdown,
  onSelect,
  active,
}) {
  const isOpen = openDropdown === dropdownKey;
  const closeTimer = useRef(null);

  const closeDropdown = () => {
    setOpenDropdown((current) => (current === dropdownKey ? null : current));
  };

  const handlePointerEnter = (event) => {
    if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1181px)").matches) {
      clearTimeout(closeTimer.current);
      setOpenDropdown(dropdownKey);
    }
  };

  const handlePointerLeave = (event) => {
    if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1181px)").matches) {
      // Short delay so the mouse can cross the gap between the menu name and the panel.
      clearTimeout(closeTimer.current);
      closeTimer.current = setTimeout(closeDropdown, 300);
    }
  };

  const handleSummaryClick = (event) => {
    event.preventDefault();
    clearTimeout(closeTimer.current);
    // With a mouse, hover has already opened the menu, so a click must not close it.
    const mouseClick = event.detail > 0 && window.matchMedia("(hover: hover) and (min-width: 1181px)").matches;
    setOpenDropdown((current) => (!mouseClick && current === dropdownKey ? null : dropdownKey));
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      closeDropdown();
      event.currentTarget.querySelector("summary")?.focus();
    }
  };

  const handleLinkSelect = (event, link) => {
    setOpenDropdown(null);
    onSelect(event, link);
  };

  return (
    <details
      className="nav-dropdown"
      open={isOpen}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
    >
      <summary aria-expanded={isOpen} onClick={handleSummaryClick}>
        {item.label}
        <Icon name="up" className="nav-caret" />
      </summary>
      <ul className="nav-submenu">
        {item.children.map((link) => (
          <li key={link.label}>
            {link.children ? (
              <details className="nav-sub nav-sub-root" onToggle={positionFlyout}>
                <summary>{link.label}</summary>
                <div className="nav-flyout">
                  {link.children.map((group) => (
                    <details className="nav-sub" name={dropdownKey} key={group.label} onToggle={positionFlyout}>
                      <summary>{group.label === "UG" ? "Undergraduate" : "Postgraduate"}</summary>
                      <ul className="nav-flyout">{group.children.map((dept) => <li key={dept.to}><NavigationAnchor item={dept} onSelect={handleLinkSelect} active={active} /></li>)}</ul>
                    </details>
                  ))}
                </div>
              </details>
            ) : <NavigationAnchor item={link} onSelect={handleLinkSelect} active={active} />}
          </li>
        ))}
      </ul>
    </details>
  );
}

function NavigationItems({
  items,
  scope,
  openDropdown,
  setOpenDropdown,
  onSelect,
  active,
  className,
}) {
  return (
    <ul className={className}>
      {items.map((item) => {
        const dropdownKey = `${scope}:${item.label}`;
        return (
          <li className={item.children ? "has-dropdown" : ""} key={item.label}>
            {item.children ? (
              <NavigationDropdown
                item={item}
                dropdownKey={dropdownKey}
                openDropdown={openDropdown}
                setOpenDropdown={setOpenDropdown}
                onSelect={onSelect}
                active={active}
              />
            ) : (
              <NavigationAnchor
                item={item}
                onSelect={onSelect}
                active={active}
                onTopLevelPointerEnter={() => setOpenDropdown(null)}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [active, setActive] = useState("home");

  useEffect(() => {
    setOpenDropdown(null);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => root.style.setProperty("--nav-h", `${header.offsetHeight}px`));
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--nav-h");
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const probe = window.scrollY + 150;
      let current = "home";
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleSelect = (event, item) => {
    setOpenDropdown(null);
    setOpen(false);
    if (item.id) {
      event.preventDefault();
      // Section links must work from every internal content page, not only
      // when the visitor is already on the public homepage.
      if (pathname !== "/") {
        navigate(`/#${item.id}`);
      } else {
        scrollToId(item.id);
      }
    }
  };

  const goHome = (event) => {
    event.preventDefault();
    setOpenDropdown(null);
    setOpen(false);
    // The logo always returns to the public homepage from every route.
    if (pathname !== "/") {
      navigate("/");
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header ref={headerRef} className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nav-inner">
        <a href={pathname !== "/" ? "/" : "#home"} className="nav-logo" aria-label={`${COLLEGE.name} – home`} onClick={goHome}>
          <Logo />
        </a>

        <nav className={`nav-menu ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <NavigationItems
            items={PRIMARY_NAV_LINKS}
            scope="primary"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            onSelect={handleSelect}
            active={active}
            className="nav-primary"
          />
          <div className="mobile-utility">
            <span>SVCN links</span>
            <NavigationItems
              items={UTILITY_NAV_LINKS}
              scope="mobile-utility"
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              onSelect={handleSelect}
              active={active}
              className="utility-list"
            />
          </div>
        </nav>

        <div className="nav-actions">
          <button
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => {
              setOpenDropdown(null);
              setOpen((value) => !value);
            }}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && <div className="nav-overlay" onClick={() => { setOpenDropdown(null); setOpen(false); }} />}
    </header>
  );
}
