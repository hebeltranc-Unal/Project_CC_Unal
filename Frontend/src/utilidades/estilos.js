const ETIQUETAS = {
  Matemáticas: "tag-primary",
  Ciencias: "tag-accent",
  Ingeniería: "tag-secondary",
  Humanidades: "tag-muted",
};

const AREAS = {
  Matemáticas: "area-math",
  Ciencias: "area-science",
  Ingeniería: "area-engineering",
  Humanidades: "area-humanities",
};

export function tagDeArea(area) {
  return ETIQUETAS[area] || "tag-primary";
}

export function claseDeArea(area) {
  return AREAS[area] || "area-math";
}
