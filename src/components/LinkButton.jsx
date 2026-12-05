// Render one external destination as a labelled, icon-supported link button.
function LinkButton({ link }) {
  const Icon = link.Icon;

  return (
    <a
      className="link-button"
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon className="link-button__icon" aria-hidden="true" focusable="false" />
      <span className="link-button__label">{link.label}</span>
    </a>
  );
}

export default LinkButton;
