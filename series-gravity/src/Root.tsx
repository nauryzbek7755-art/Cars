// Список композиций. Каждая новая серия добавляется одной строкой: {C("Имя1", X1.Comp, X1.total)}
import React from "react";
import { Composition } from "remotion";
import { G1, G2, G3 } from "./v4g";
const C = (id: string, component: React.FC, d: number) => <Composition id={id} component={component} durationInFrames={d} fps={30} width={1080} height={1920} />;
void C;
export const Root: React.FC = () => <>
  {C("Grav1", G1.Comp, G1.total)}
  {C("Grav2", G2.Comp, G2.total)}
  {C("Grav3", G3.Comp, G3.total)}
</>;
