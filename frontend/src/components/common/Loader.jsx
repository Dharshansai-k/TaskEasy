export default function Loader({ label = 'Loading TaskFlow...' }) {
  return (
    <div className="loader-wrap" role="status">
      <span className="spinner" />
      <span>{label}</span>
    </div>
  );
}
