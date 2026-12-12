import type { ProjectId } from "../content/projects";

/** Generated cover art per project (used until real screenshots are added). */
export default function Cover({ id, className }: { id: ProjectId; className?: string }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={`${id} project cover art`}>
      {id === "kindle" && <Kindle />}
      {id === "evac" && <Evac />}
      {id === "agri" && <Agri />}
    </svg>
  );
}

function Kindle() {
  return (
    <g>
      <rect width="400" height="300" fill="#3d2b4b" />
      <rect x="40" y="50" width="220" height="150" rx="18" fill="#b59dc4" />
      <rect x="90" y="90" width="220" height="150" rx="18" fill="#dccfe6" />
      <rect x="140" y="130" width="220" height="130" rx="18" fill="#b2432b" />
      <circle cx="320" cy="60" r="26" fill="#f3eae0" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x="166" y={156 + i * 26} width={120 - i * 24} height="8" rx="4" fill="#f3eae0" opacity={0.85} />
      ))}
    </g>
  );
}

function Evac() {
  const nodes: [number, number][] = [[50, 220], [120, 150], [90, 70], [200, 190], [210, 100], [290, 150], [340, 70], [350, 230], [270, 250]];
  const edges = [[0, 1], [1, 2], [1, 3], [1, 4], [3, 5], [4, 5], [4, 6], [5, 6], [5, 7], [3, 8], [8, 7]];
  const path = [0, 1, 4, 5, 6];
  const onPath = (a: number, b: number) => path.some((p, i) => i < path.length - 1 && ((p === a && path[i + 1] === b) || (p === b && path[i + 1] === a)));
  return (
    <g>
      <rect width="400" height="300" fill="#1e1620" />
      <circle cx="320" cy="60" r="110" fill="#3d2b4b" opacity="0.6" />
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={onPath(a, b) ? "#e0603f" : "#b59dc4"} strokeWidth={onPath(a, b) ? 5 : 1.5} opacity={onPath(a, b) ? 1 : 0.5} strokeLinecap="round" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={path.includes(i) ? 9 : 5} fill={path.includes(i) ? "#f3eae0" : "#dccfe6"} />
      ))}
    </g>
  );
}

function Agri() {
  return (
    <g>
      <rect width="400" height="300" fill="#dccfe6" />
      {[150, 115, 80, 45].map((r, i) => (
        <circle key={r} cx="130" cy="260" r={r * 1.6} fill="none" stroke={i % 2 ? "#b2432b" : "#3d2b4b"} strokeWidth="2" opacity={0.7 - i * 0.1} />
      ))}
      <path d="M250 250 C 250 160, 300 110, 350 80 C 350 150, 310 220, 250 250Z" fill="#3d2b4b" />
      <path d="M250 250 C 280 190, 310 150, 350 80" stroke="#dccfe6" strokeWidth="3" fill="none" />
      <circle cx="90" cy="70" r="30" fill="#b2432b" />
    </g>
  );
}
