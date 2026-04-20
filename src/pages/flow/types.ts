import { Node, Edge } from '@xyflow/react';

export interface FlowNode extends Node {
  type: NodeType;
  data: NodeData;
}

export type NodeType =
  | 'start'
  | 'end'
  | 'llm'
  | 'prompt'
  | 'knowledge'
  | 'condition'
  | 'loop'
  | 'http'
  | 'code'
  | 'variable';

export interface NodeData {
  label: string;
  config?: Record<string, any>;
  errors?: Record<string, string>;
}

export interface FlowEdge extends Edge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export interface FlowTemplate {
  id: string;
  name: string;
  description: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
  thumbnail?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FlowContext {
  nodes: FlowNode[];
  edges: FlowEdge[];
  onNodesChange: (changes: any) => void;
  onEdgesChange: (changes: any) => void;
  onConnect: (connection: any) => void;
  addNode: (node: FlowNode) => void;
  updateNode: (id: string, data: Partial<NodeData>) => void;
  deleteNode: (id: string) => void;
  selectedNodes: FlowNode[];
  setSelectedNodes: (nodes: FlowNode[]) => void;
}
