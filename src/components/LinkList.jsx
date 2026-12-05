import links from "../data/links.js";
import LinkButton from "./LinkButton.jsx";

// Render the configured link buttons from the single links data file.
function LinkList() {
  // Keep each list item keyed by its stable data identifier.
  function renderLink(link) {
    return (
      <li className="link-list__item" key={link.id}>
        <LinkButton link={link} />
      </li>
    );
  }

  return (
    <nav aria-label="My links">
      <ul className="link-list">{links.map(renderLink)}</ul>
    </nav>
  );
}

export default LinkList;
