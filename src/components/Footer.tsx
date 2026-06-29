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
    links: ["Order Status", "Returns", "Shipping & Delivery", "FAQs"],
  },
  {
    title: "Resources",
    links: ["Installation Services", "Project Calculators", "Gift Cards", "Credit Center"],
  },
  {
    title: "About Us",
    links: ["Careers", "Newsroom", "Investor Relations", "Corporate Info"],
  },
  {
    title: "Connect",
    links: ["Store Finder", "Pro Xtra", "Mobile App", "Subscriptions"],
  },
];

const LEGAL = ["Privacy", "Terms", "CA Privacy Rights"];

export function Footer() {
  return (
    <footer className="hd-footer">
      <div className="hd-footer__columns">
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
        <span>© 2026 The Home Depot. All Rights Reserved.</span>
        <span className="hd-footer__legal">
          {LEGAL.map((item) => (
            <a key={item} href="#">
              {item}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
