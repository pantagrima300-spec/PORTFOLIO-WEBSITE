/**
 * Featured projects. Every claim here comes from Agrima's CV or the public
 * GitHub repositories. To add a screenshot, drop the image in /public/projects
 * and add its path to `screenshots` — the gallery appears automatically.
 */
export type ProjectId = "kindle" | "evac" | "agri";

export interface Project {
  id: ProjectId;
  index: string;
  title: string;
  subtitle: string;
  year?: string;
  tags: string[];
  stack: string[];
  overview: string;
  problem: string;
  does: string;
  contribution: string[];
  features: string[];
  /** Simple left-to-right workflow shown as a diagram. */
  workflow: { label: string; detail: string }[];
  screenshots: { src: string; alt: string }[];
  repo?: { url: string; note?: string };
  demo?: string;
}

export const projects: Project[] = [
  {
    id: "kindle",
    index: "01",
    title: "Kindle Junior 5.0",
    subtitle: "Core platform development",
    tags: ["Go", "React", "TypeScript"],
    stack: ["Go", "React", "TypeScript"],
    overview:
      "A working event platform built by the Core Platform Development team for a student community of 500+ students at Graphic Era.",
    problem:
      "A community event for 500+ students needs a dependable web platform that participants and organisers can rely on from start to finish.",
    does:
      "Delivers the event's web platform: React and TypeScript interfaces for participants, backed by services written in Go.",
    contribution: [
      "Built backend services in Go (Golang).",
      "Built frontend interfaces with React and TypeScript.",
      "Contributed to the complete platform and its functionality as part of the core team.",
    ],
    features: [
      "Go backend services",
      "React + TypeScript frontend",
      "Serves a community of 500+ students",
      "Delivered and running as a working platform",
    ],
    workflow: [
      { label: "Participants", detail: "500+ students" },
      { label: "React + TypeScript", detail: "Frontend interfaces" },
      { label: "Go services", detail: "Backend logic" },
    ],
    screenshots: [],
    repo: {
      url: "https://github.com/pantagrima300-spec/Kindlejr.5",
      note: "Frontend repository (React, TypeScript, Vite).",
    },
  },
  {
    id: "evac",
    index: "02",
    title: "Adaptive Emergency Evacuation Route Optimization",
    subtitle: "Graph-based route planning on real road data",
    tags: ["C++17", "React", "TypeScript", "Leaflet"],
    stack: ["C++17", "React", "TypeScript", "Leaflet", "OpenStreetMap", "REST API"],
    overview:
      "A route optimization system that models Dehradun's road network as a weighted graph and recomputes evacuation routes as road conditions change.",
    problem:
      "During floods, fires or blockages a previously safe route can become unusable. Evacuation planning has to adapt to changing road conditions rather than rely on one fixed path.",
    does:
      "Builds a weighted road graph from OpenStreetMap data, applies Dijkstra's algorithm with weights that reflect road conditions and weather information, and presents routes on an interactive map dashboard.",
    contribution: [
      "Developed the API client connecting the interface to the routing backend.",
      "Built frontend dashboard components.",
      "Built the interactive mapping and route-planning interfaces.",
    ],
    features: [
      "Weighted road graph derived from OpenStreetMap data for Dehradun",
      "Dijkstra's algorithm with condition-aware edge weights",
      "Weather information integrated into routing",
      "Interactive Leaflet map and route-planning dashboard",
      "C++17 routing backend exposed through a REST API",
    ],
    workflow: [
      { label: "React dashboard", detail: "Leaflet map · route planner" },
      { label: "REST API", detail: "HTTP / JSON" },
      { label: "C++17 engine", detail: "Dijkstra on weighted graph" },
      { label: "Road graph", detail: "OpenStreetMap + weather" },
    ],
    screenshots: [],
    repo: {
      url: "https://github.com/pantagrima300-spec/Adaptive-Emergency-Evacuation-Route-Optimization",
      note: "Team project; this repository is a fork of the group repository.",
    },
  },
  {
    id: "agri",
    index: "03",
    title: "Agri Saathi",
    subtitle: "Full-stack application · TBI-GEU SIP",
    year: "2026",
    tags: ["Python", "FastAPI", "Supabase"],
    stack: ["Python", "FastAPI", "Supabase"],
    overview:
      "A full-stack agriculture-focused application built during the TBI-GEU Summer Internship Programme, where I worked on the backend.",
    problem:
      "Farmers need practical, accessible digital guidance, and an application like this needs a reliable backend and data layer behind it.",
    does:
      "Exposes backend functionality through a FastAPI service with Supabase integration, supporting the application's frontend.",
    contribution: [
      "Developed backend functionality using FastAPI.",
      "Worked on Supabase integration and backend API workflows.",
    ],
    features: [
      "FastAPI backend with REST endpoints",
      "Supabase database integration",
      "Built as part of the TBI-GEU Summer Internship Programme (SIP 2026)",
    ],
    workflow: [
      { label: "Frontend", detail: "Application client" },
      { label: "FastAPI", detail: "REST API workflows" },
      { label: "Supabase", detail: "Database layer" },
    ],
    screenshots: [],
    repo: {
      url: "https://github.com/pantagrima300-spec/AgriSathi-AI",
      note: "Related public repository: an earlier AI-assistant version of Agri Saathi.",
    },
  },
];
