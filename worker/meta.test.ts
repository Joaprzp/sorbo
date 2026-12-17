import { test, expect } from "vitest";
import { metaDeRuta } from "./meta";

test("las piezas con vista previa propia no alteran la portada", () => {
  expect(metaDeRuta("/jujuy")?.image).toBe("https://sorbolabs.com/og-jujuy.jpg");
  expect(metaDeRuta("/jujuy/")?.url).toBe("https://sorbolabs.com/jujuy");
  expect(metaDeRuta("/jujuy/numeros")?.title).toBe("Sorbo — Qué cuesta abrir en Jujuy");
  expect(metaDeRuta("/nido/")?.url).toBe("https://sorbolabs.com/nido");
  expect(metaDeRuta("/")).toBeNull();
  expect(metaDeRuta("/jujuy/aporte")).toBeNull();
});

test("la descripción toma la meta del presupuesto", () => {
  expect(metaDeRuta("/jujuy")?.description).toMatch(/75\.000\.000/);
});
