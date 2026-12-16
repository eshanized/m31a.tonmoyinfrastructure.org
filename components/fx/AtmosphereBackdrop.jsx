export default function AtmosphereBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <span className="ambient-backdrop__orb ambient-backdrop__orb--violet" />
      <span className="ambient-backdrop__orb ambient-backdrop__orb--blue" />
      <span className="ambient-backdrop__orb ambient-backdrop__orb--lime" />
      <span className="ambient-backdrop__grain" />
    </div>
  );
}
