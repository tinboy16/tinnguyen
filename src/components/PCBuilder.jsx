
import React, { useState } from 'react';
import GPUTierList from './GPUTierList';

export default function PCBuilder() {
  const [selectedGPU, setSelectedGPU] = useState(null);

  return (
    <div>
      <h2>Chọn card đồ họa</h2>

      <GPUTierList onSelectGPU={setSelectedGPU} />

      {selectedGPU && (
        <div>
          <h3>GPU đã chọn</h3>
          <p>Model: {selectedGPU.name}</p>
          <p>Hãng: {selectedGPU.manufacturer}</p>
          <p>Tier: {selectedGPU.tier}</p>
          <p>VRAM: {selectedGPU.vram} GB</p>
          <p>Kiến trúc: {selectedGPU.architecture}</p>
          <p>Công suất tham chiếu: {selectedGPU.powerWatts}W</p>
        </div>
      )}
    </div>
  );
}
