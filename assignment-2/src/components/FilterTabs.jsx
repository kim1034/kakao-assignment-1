// src/components/FilterTabs.jsx

const TABS = [
  { key: 'all', label: '전체' },
  { key: 'active', label: '진행중' },
  { key: 'completed', label: '완료' },
]

export default function FilterTabs({ filter, onChange }) {
  return (
    <div className="flex gap-2 justify-center">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`px-4 py-1 rounded-full text-sm font-medium transition
            ${
              filter === tab.key
                ? 'bg-yellow-500 text-white'      // 선택된 탭
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200' // 나머지
            }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
