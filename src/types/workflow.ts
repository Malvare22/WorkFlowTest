import type { Edge, Node } from "@vue-flow/core";

export enum NodeState {
  initial = '1',
  middle = '2',
  end = '3'
}

export interface ExtendNodes extends Node {
  State?: NodeState,
}

export const ExampleNodes: ExtendNodes[] = [{
  id: "1",
  position: { x: 200, y: 50 },
  data: { label: "Recepción de Documento" },
},
{
  id: "2",
  position: { x: 200, y: 160 },
  data: { label: "Revisión en Mesa de Partes" },
},
{
  id: "3",
  position: { x: 200, y: 270 },
  data: { label: "Asignación a Oficina Responsable" },
},
{
  id: "4",
  position: { x: 200, y: 380 },
  data: { label: "Evaluación del Documento" },
},
{
  id: "5",
  position: { x: 200, y: 500 },
  data: {
    label: "Firma y Aprobación",
    nivel_autoridad: "Director(a)"
  },
},
{
  id: "6",
  type: "output",
  position: { x: 200, y: 620 },
  data: { label: "Notificación y Archivo" },
}] as const;

export const ExampleEdges: Edge[] = [{
  id: "e1-2",
  source: "1",
  target: "2",
  animated: true,
  label: "Hola mundo"
},
{
  id: "e2-3",
  source: "2",
  target: "3",
  animated: true
},
{
  id: "e3-4",
  source: "3",
  target: "4",
  animated: true
},
{
  id: "e4-5",
  source: "4",
  target: "5",
  animated: true
},
{
  id: "e5-6",
  source: "5",
  target: "6",
  animated: true,
  data: { prioridad: "Alta" }
}]
