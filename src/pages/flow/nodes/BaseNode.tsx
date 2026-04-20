import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import './BaseNode.css';

export const BaseNode = ({ data, selected }: NodeProps) => {
  return (
    <div className={`custom-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} />

      <div className="node-header">
        <span className="node-icon">{data.icon}</span>
        <span>{data.label}</span>
      </div>

      {data.description && (
        <div className="node-content">{data.description}</div>
      )}

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};
