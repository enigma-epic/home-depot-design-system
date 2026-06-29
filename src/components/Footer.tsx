/**
 * Footer — four link columns above an orange brand bar.
 */
import "./Footer.css";

interface FooterColumn {
  title: string;
  links: string[];
}

const COLUMNS: FooterColumn[] = [
  {
    title: "Customer Service",
    links: ["Contact Us", "Order Status", "Returns & Exchanges", "Shipping & Delivery"],
  },
  {
    title: "Stores",
    links: ["Find a Store", "Tool & Truck Rental", "Garden Center", "Pro Desk"],
  },
  {
    title: "DIY & Workshops",
    links: ["Workshops & Events", "Project Guides", "How-To Videos", "Buying Guides"],
  },
  {
    title: "About Us",
    links: ["Careers", "Corporate Information", "Newsroom", "Sustainability"],
  },
];

export function Footer() {
  return (
    <footer className="hd-footer">
      <div className="container hd-footer__inner">
        {COLUMNS.map((column) => (
          <nav className="hd-footer__col" key={column.title} aria-label={column.title}>
            <h2 className="hd-footer__heading">{column.title}</h2>
            <ul className="hd-footer__links">
              {column.links.map((link) => (
                <li key={link}>
                  <a className="hd-footer__link" href="#">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="hd-footer__bar">
        <div className="container hd-footer__bar-inner">
          <span>© 2026 The Home Depot. All Rights Reserved.</span>
          <span className="hd-footer__bar-links">
            <a href="#">Privacy &amp; Security</a>
            <a href="#">Terms</a>
            <a href="#">Accessibility</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
