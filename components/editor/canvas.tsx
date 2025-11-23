'use client'

interface EditorCanvasProps {
  zoom: number
  selectedElement: { id: string; type: string } | null
  onElementSelect: (element: { id: string; type: string } | null) => void
}

export function EditorCanvas({ zoom, selectedElement, onElementSelect }: EditorCanvasProps) {
  return (
    <div className="flex-1 overflow-auto bg-muted/30 p-8">
      <div className="flex justify-center">
        {/* Canvas Area */}
        <div
          className="bg-white rounded-lg shadow-xl border-2 border-border"
          style={{
            width: '600px',
            height: '800px',
            transform: `scale(${zoom / 100})`,
            transformOrigin: 'top center',
          }}
        >
          {/* Sample Size Chart */}
          <div className="p-8 h-full flex flex-col">
            <h1 className="text-2xl font-bold text-center mb-2 cursor-text" onClick={() => onElementSelect({ id: 'title', type: 'text' })}>
              Size Guide
            </h1>
            
            <table className="w-full text-sm border-collapse mt-4 flex-1 cursor-pointer" onClick={() => onElementSelect({ id: 'table', type: 'table' })}>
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
      </div>

      {selectedElement && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-foreground text-background px-4 py-2 rounded-lg text-sm">
          Selected: {selectedElement.type}
        </div>
      )}
    </div>
  )
}
