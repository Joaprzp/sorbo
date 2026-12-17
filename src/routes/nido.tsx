import { createFileRoute } from "@tanstack/react-router";
import { Nido } from "../components/nido";

export const Route = createFileRoute("/nido")({ component: Nido });
