import * as React from "react";
import { Link } from "gatsby";
import { BrandLogo, ThemeToggle } from "../../../site/components";
import { WMenuIcon as MenuIcon, WCloseIcon as CloseIcon, WArrowRightIcon as ArrowRightIcon } from "../../../features/workshop/icons";

type NavItem = { title: string; slug: string };
type VerticalNavProps = { nav: NavItem[] };

const secondaryLinks: NavItem[] = [
  { title: "Website demos", slug: "/demos/" },
  { title: "Service areas", slug: "/service-areas/" },
  { title: "Service packages", slug: "/services/" },
  { title: "Work", slug: "/work/" },
  { title: "Pricing", slug: "/pricing/" },

  { title: "Store", slug: "/store/" },
  { title: "Support", slug: "/support/" },
];

const VerticalNav = ({ nav }: VerticalNavProps) => {
  const [open, setOpen] = React.useState(false);
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const primaryLinks = ["/projects", "/about", "/blog"].map((slug) =>
    nav.find((item) => item.slug.replace(/\/$/, "") === slug) || { title: slug[1].toUpperCase() + slug.slice(2), slug: slug + "/" }
  );
  const links = [...primaryLinks, { title: "Recruiter hub", slug: "/recruiter/" }, { title: "For business", slug: "/for-business/" }];

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = original; };
  }, [open]);

  React.useEffect(() => {
    const media = window.matchMedia("(min-width: 1100px)");
    const closeOnDesktop = () => { if (media.matches) setOpen(false); };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-brand" aria-label="Bradley Matera — Home">
          <BrandLogo variant="mark" alt="" />
          <span>Bradley Matera<small>Technology portfolio</small></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {links.map((item) => (
            <Link key={item.slug} to={item.slug} activeClassName="is-current" partiallyActive>
              {item.title}
            </Link>
          ))}
        </nav>
        <div className="site-header__actions">
          <ThemeToggle />
          <Link className="site-header__contact" to="/contact/">Contact <ArrowRightIcon size={18} /></Link>
          <button ref={triggerRef} className="site-menu-toggle" type="button" aria-label="Open menu" aria-expanded={open} aria-controls="site-mobile-menu" onClick={() => setOpen(true)}>
            <MenuIcon size={24} />
          </button>
        </div>
      </div>
      <dialog ref={dialogRef} id="site-mobile-menu" className="site-menu" aria-labelledby="site-menu-title" onCancel={close} onClose={() => { setOpen(false); triggerRef.current?.focus(); }}>
        <div className="site-menu__top">
          <h2 id="site-menu-title">Explore the portfolio</h2>
          <button type="button" onClick={close} aria-label="Close menu"><CloseIcon size={24} /></button>
        </div>
        <nav aria-label="Mobile navigation" className="site-menu__primary">
          {[...links, { title: "Contact", slug: "/contact/" }].map((item) => (
            <Link key={item.slug} to={item.slug} activeClassName="is-current" partiallyActive onClick={close}>{item.title}<ArrowRightIcon size={22} /></Link>
          ))}
        </nav>
        <nav className="site-menu__secondary" aria-label="More pages">
          {secondaryLinks.map((item) => <Link key={item.slug} to={item.slug} onClick={close}>{item.title}</Link>)}
        </nav>
        <div className="site-menu__contact">
          <a href="/contact/">Contact form</a>
        </div>
      </dialog>
    </header>
  );
};

export default VerticalNav;
