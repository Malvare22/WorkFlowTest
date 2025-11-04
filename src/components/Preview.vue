<script setup lang="ts">
import { ref } from "vue";
import { VueFlow, useVueFlow, type Connection } from "@vue-flow/core";
import SpecialNode from "./SpecialNode.vue";
import SpecialEdge from "./SpecialEdge.vue";
import { ExampleEdges, ExampleNodes } from "@/types/workflow";

const nodes = ref([...ExampleNodes]);
const edges = ref([...ExampleEdges]);

// VueFlow instance (para añadir edges programáticamente)
const { addEdges } = useVueFlow();

// Estado del formulario de nodo
const newNode = ref({
  id: "",
  label: "",
});

// Estado para nuevas conexiones
const newConnection = ref({
  source: "",
  target: "",
});

const { addNodes, removeNodes } = useVueFlow();

// CRUD de nodos ------------------------------------------
function addNode() {
  if (!newNode.value.id || !newNode.value.label) return;

  addNodes([
    {
      id: newNode.value.id,
      position: { x: 100, y: 100 },
      data: { label: newNode.value.label },
    },
  ]);

  newNode.value = { id: "", label: "" };
}

function deleteNode(id: string) {
  removeNodes([id]);
}

// Conexiones ---------------------------------------------
function addConnection() {
  if (!newConnection.value.source || !newConnection.value.target) return;

  addEdges([
    {
      id: `${newConnection.value.source}-${newConnection.value.target}`,
      source: newConnection.value.source,
      target: newConnection.value.target,
    },
  ]);

  newConnection.value = { source: "", target: "" };
}

const onConnect = (params: Connection) => {
  addEdges([params]);
};
</script>

<template>
  <div style="display: flex; height: 100%">
    <!-- ✅ Tabla CRUD -->
    <div style="width: 30%; padding: 10px; overflow-y: auto">
      <h3>Nodos</h3>
      <table class="table" border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Label</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="node in nodes" :key="node.id">
            <td>{{ node.id }}</td>
            <td>{{ node.data.label }}</td>
            <td>
              <button @click="deleteNode(node.id)" class="bg-danger text-white">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Form para agregar nodo -->
      <div class="d-flex flex-column gap-3">
        <h4>Agregar Nodo</h4>
        <input class="input" v-model="newNode.id" placeholder="ID" />
        <input class="input" v-model="newNode.label" placeholder="Label" />
        <button class="btn btn-primary" @click="addNode">Agregar</button>
      </div>

      <!-- Form para agregar conexión -->
      <h4>Crear Conexión</h4>
      <div>
        <select class="select" v-model="newConnection.source">
          <option disabled value="">Desde...</option>
          <option v-for="node in nodes" :value="node.id">{{ node.id }}</option>
        </select>

        <select v-model="newConnection.target">
          <option disabled value="">Hasta...</option>
          <option v-for="node in nodes" :value="node.id">{{ node.id }}</option>
        </select>

        <button @click="addConnection">Conectar</button>
      </div>
    </div>

    <!-- ✅ Flow Canvas -->
    <div style="flex: 1; height: 100%">
      <VueFlow
        v-model:nodes="nodes"
        v-model:edges="edges"
        @connect="onConnect"
        :default-edge-options="{ animated: true }"
      >
        <template #node-special="specialNodeProps">
          <SpecialNode v-bind="specialNodeProps" />
        </template>

        <template #edge-special="specialEdgeProps">
          <SpecialEdge v-bind="specialEdgeProps" />
        </template>
      </VueFlow>
    </div>
  </div>
</template>

<style>
@import "@vue-flow/core/dist/style.css";
@import "@vue-flow/core/dist/theme-default.css";
</style>
