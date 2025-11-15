import villa from "../assets/villa-1.jpg";
import apartment from "../assets/apartment-1.jpg";
import plot from "../assets/plot-1.jpg";
import commercial from "../assets/commercial-1.jpg";
import farmhouse from "../assets/farmhouse-1.jpg";

export const resolveImage = (title: string, type?: string): string => {
  const t = title.toLowerCase();
  const ty = (type || "").toLowerCase();
  if (t.includes("farmhouse")) return farmhouse;
  if (t.includes("apartment")) return apartment;
  if (t.includes("villa") || t.includes("builder floor") || ty === "house") return villa;
  if (t.includes("plot") || ty === "plot") return plot;
  if (t.includes("commercial") || ty === "commercial") return commercial;
  return villa;
};