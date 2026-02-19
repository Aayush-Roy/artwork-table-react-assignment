import React, { useState } from "react";
import { OverlayPanel } from "primereact/overlaypanel";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { ChevronDown } from "lucide-react";

interface SelectionOverlayProps {
  onSelectN: (n: number) => void;
}

const SelectionOverlay: React.FC<SelectionOverlayProps> = ({ onSelectN }) => {
  const [value, setValue] = useState<number | null>(null);
  const op = React.useRef<OverlayPanel>(null);

  const handleSubmit = () => {
    if (value !== null && value > 0) {
      onSelectN(value);
      op.current?.hide();
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        icon={<ChevronDown className="w-4 h-4 mr-2" />}
        label="Select Rows"
        onClick={(e) => op.current?.toggle(e)}
        className="p-button-text p-button-sm"
      />
      <OverlayPanel ref={op} showCloseIcon>
        <div className="flex flex-col gap-3 p-2">
          <span className="text-sm font-medium text-gray-700">Select first N rows</span>
          <div className="flex gap-2">
            <InputNumber
              value={value}
              onValueChange={(e) => setValue(e.value)}
              placeholder="Enter number..."
              min={1}
              className="p-inputtext-sm"
            />
            <Button
              label="Apply"
              onClick={handleSubmit}
              className="p-button-sm"
            />
          </div>
        </div>
      </OverlayPanel>
    </div>
  );
};

export default SelectionOverlay;