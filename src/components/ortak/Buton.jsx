// Ortak buton. variant: "birincil" | "ikincil" | "tehlike"
export default function Buton({ children, onClick, variant = "birincil", disabled = false }) {
  return (
    <button className={`buton buton-${variant}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
