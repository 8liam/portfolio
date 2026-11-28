import type { ComponentProps } from "react";
import type { Mesh } from "three";
import type { GLTF } from "three-stdlib";

export type GridModelProps = ComponentProps<"group">;

export type GridModelGltf = GLTF & {
  nodes: { Empty_Mesh_gr1_0: Mesh };
  materials: { material: Mesh["material"] };
};
