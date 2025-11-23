'use client'

interface CanvasPreviewProps {
  width?: number
  height?: number
  scale?: number
}

export function CanvasPreview({ width = 600, height = 800, scale = 1 }: CanvasPreviewProps) {
  return (
    <div
      className="bg-white rounded-lg shadow-xl border-2 border-border"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
      }}
    >
      <div className="p-8 h-full flex flex-col">
        <h1 className="text-2xl font-bold text-center mb-2">Size Guide</h1>
        
        <table className="w-full text-sm border-collapse mt-4 flex-1">
          <thead>
            <tr className="border-b-2 border-gray-300">
              <th className="p-2 text-left font-semibold">Size</th>
              <th className="p-2 text-left font-semibold">Chest (cm)</th>
              <th className="p-2 text-left font-semibold">Length (cm)</th>
              <th className="p-2 text-left font-semibold">Sleeve (cm)</th>
            </tr>
          </thead>
          <tbody>
            {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <tr key={size} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="p-2 font-semibold">{size}</td>
                <td className="p-2">32</td>
                <td className="p-2">68</td>
                <td className="p-2">18</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-auto text-xs text-gray-400">
          Powered by TrueFit
        </div>
      </div>
    </div>
  )
}
