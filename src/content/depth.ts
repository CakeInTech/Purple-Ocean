// The page is a descent. Each section sits at a real ocean zone boundary.
export const zones = [
  { id: "top", label: "Who we are", zone: "Surface", depth: "0 m", color: "#f1e9f7", ink: "#2a0f33" },
  { id: "build", label: "What we build", zone: "Sunlight zone", depth: "200 m", color: "#dcc6ea", ink: "#2a0f33" },
  { id: "edqio", label: "Edqio", zone: "Twilight zone", depth: "1,000 m", color: "#5b1f6b", ink: "#f6eefb" },
  { id: "network", label: "Network", zone: "Midnight zone", depth: "4,000 m", color: "#2c0c36", ink: "#f6eefb" },
  { id: "contact", label: "Contact", zone: "Abyss", depth: "6,000 m", color: "#13051a", ink: "#f6eefb" },
] as const;
