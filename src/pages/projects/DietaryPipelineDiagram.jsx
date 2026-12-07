export default function DietaryPipelineDiagram() {
  return (
    <svg
      viewBox="0 0 680 536"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Pipeline: the same patient and verified food label feed three independent pipelines, each producing its own recommendation, then compared"
      style={{ width: "100%", maxWidth: "640px", display: "block", margin: "0 auto" }}
    >
      <defs>
        <marker id="pdarrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="var(--ink-soft)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* Shared steps: input and food identification */}
      <rect x="220" y="20" width="240" height="56" rx="10" fill="var(--bg-panel)" stroke="var(--line)" />
      <text x="340" y="44" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600" fill="var(--ink)">Input</text>
      <text x="340" y="62" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="var(--ink-soft)">Food + patient clinical profile (NHANES)</text>

      <line x1="340" y1="76" x2="340" y2="108" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />

      <rect x="170" y="108" width="340" height="60" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="340" y="133" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600" fill="var(--ink)">Verified food label</text>
      <text x="340" y="152" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="var(--ink-soft)">Fixed for all pipelines, so recognition errors can't skew results</text>

      {/* Fork: the same structured output feeds all three pipelines */}
      <line x1="340" y1="168" x2="340" y2="190" stroke="var(--ink-soft)" strokeWidth="1.2" />
      <line x1="120" y1="190" x2="560" y2="190" stroke="var(--ink-soft)" strokeWidth="1.2" />
      <line x1="120" y1="190" x2="120" y2="212" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />
      <line x1="340" y1="190" x2="340" y2="212" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />
      <line x1="560" y1="190" x2="560" y2="212" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />

      {/* P1: LLM only */}
      <rect x="20" y="212" width="200" height="52" rx="8" fill="var(--bg-panel)" stroke="var(--line)" />
      <text x="120" y="234" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="var(--ink)">P1: LLM only</text>
      <text x="120" y="252" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-soft)">Llama 3.3 70B alone</text>

      {/* P2: LLM + GraphRAG */}
      <rect x="240" y="212" width="200" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="340" y="234" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="var(--ink)">GraphRAG retrieval</text>
      <text x="340" y="252" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-soft)">Matches FNDDS foods</text>

      <line x1="340" y1="264" x2="340" y2="288" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />

      <rect x="240" y="288" width="200" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="340" y="310" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="var(--ink)">P2: LLM + RAG</text>
      <text x="340" y="328" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-soft)">Recommends from matches</text>

      {/* P3: LLM + GraphRAG + rule engine */}
      <rect x="460" y="212" width="200" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="560" y="234" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="var(--ink)">GraphRAG retrieval</text>
      <text x="560" y="252" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-soft)">Matches FNDDS foods</text>

      <line x1="560" y1="264" x2="560" y2="288" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />

      <rect x="460" y="288" width="200" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="560" y="310" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="var(--ink)">Rule engine</text>
      <text x="560" y="328" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-soft)">Filters unsafe options</text>

      <line x1="560" y1="340" x2="560" y2="364" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />

      <rect x="460" y="364" width="200" height="52" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
      <text x="560" y="386" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="var(--ink)">P3: LLM + RAG + rules</text>
      <text x="560" y="404" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-soft)">Recommends from safe list</text>

      {/* Convergence: each pipeline's own recommendation feeds the comparison */}
      <line x1="120" y1="264" x2="120" y2="456" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />
      <line x1="340" y1="340" x2="340" y2="456" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />
      <line x1="560" y1="416" x2="560" y2="456" stroke="var(--ink-soft)" strokeWidth="1.2" markerEnd="url(#pdarrow)" />

      <rect x="20" y="456" width="640" height="60" rx="12" fill="var(--bg-panel)" stroke="var(--line)" />
      <text x="340" y="481" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600" fill="var(--ink)">Evaluate & compare</text>
      <text x="340" y="500" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fill="var(--ink-soft)">Avoid-recall: does each pipeline correctly flag risky food?</text>
    </svg>
  );
}
