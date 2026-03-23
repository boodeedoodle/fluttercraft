import { WIDGET_DEFINITIONS } from "../../core/schema/widget-definitions";

export function PalettePanel() {
  return (
    <section className="panel-section">
      <div className="panel-section__header">Palette</div>
      <div className="palette-list">
        {WIDGET_DEFINITIONS.map((widget) => (
          <button className="palette-item" key={widget.type} type="button">
            <span>{widget.label}</span>
            <small>{widget.type}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
