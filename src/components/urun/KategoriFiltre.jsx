// Props: secili = "kirtasiye" | "" , onSec = fonksiyon
const KATEGORILER = [
  { slug: "", ad: "Tümü" },
  { slug: "kirtasiye", ad: "Kırtasiye" },
  { slug: "elektronik", ad: "Elektronik" },
  { slug: "ev", ad: "Ev" },
];

export default function KategoriFiltre({ secili, onSec }) {
  return (
    <div className="kategori-filtre">
      {KATEGORILER.map((kategori) => (
        <button
          key={kategori.slug}
          className={secili === kategori.slug ? "aktif" : ""}
          onClick={() => onSec(kategori.slug)}
        >
          {kategori.ad}
        </button>
      ))}
    </div>
  );
}
