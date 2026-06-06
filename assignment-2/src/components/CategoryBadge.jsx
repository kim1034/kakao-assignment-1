// src/components/CategoryBadge.jsx

const LABELS = {
  personal: "개인",
  study: "공부",
  etc: "기타",
};

const COLORS = {
  personal: "bg-blue-100 text-blue-700",
  study: "bg-green-100 text-green-700",
  etc: "bg-gray-100 text-gray-700",
};

export default function CategoryBadge({ category }) {
  return (
    <span
      className={`text-xs px-2 py-0.5 rounded-full font-medium ${COLORS[category] ?? COLORS.etc}`}
    >
      {LABELS[category] ?? "기타"}
    </span>
  );
}
