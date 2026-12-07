export default function Loader({ label = 'Finding the good stuff...' }) {
  return <div className="state-panel" role="status"><span className="spinner"/><p>{label}</p></div>;
}