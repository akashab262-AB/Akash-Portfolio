/**
 * Theme-aware schematic visuals for each featured project.
 * Automatically adapts between Dark Midnight and Light modes via CSS variables.
 */
export default function ProjectVisual({ type }) {
  if (type === 'dashboard') {
    return (
      <svg viewBox="0 0 420 180" className="project-visual__svg" aria-hidden="true">
        <rect x="0" y="0" width="420" height="180" fill="var(--viz-bg)" />
        {/* Window chrome */}
        <rect x="24" y="18" width="372" height="144" rx="7" fill="var(--viz-surface)" stroke="var(--viz-border)" strokeWidth="1" />
        <line x1="24" y1="38" x2="396" y2="38" stroke="var(--viz-border)" strokeWidth="1" />
        <circle cx="38" cy="28" r="2.8" fill="var(--viz-bar-3)" />
        <circle cx="48" cy="28" r="2.8" fill="var(--viz-bar-1)" />
        <circle cx="58" cy="28" r="2.8" fill="var(--viz-bar-2)" />
        <rect x="316" y="25" width="64" height="6" rx="3" fill="var(--viz-bar-soft)" />

        {/* 3 KPI tiles */}
        <rect x="38" y="48" width="106" height="32" rx="4" fill="var(--viz-surface-2)" stroke="var(--viz-border)" />
        <rect x="46" y="56" width="34" height="4" rx="2" fill="var(--viz-muted)" opacity="0.5" />
        <rect x="46" y="65" width="54" height="8" rx="2" fill="var(--viz-bar-2)" />

        <rect x="156" y="48" width="106" height="32" rx="4" fill="var(--viz-surface-2)" stroke="var(--viz-border)" />
        <rect x="164" y="56" width="42" height="4" rx="2" fill="var(--viz-muted)" opacity="0.5" />
        <rect x="164" y="65" width="46" height="8" rx="2" fill="var(--viz-bar-1)" />

        <rect x="274" y="48" width="106" height="32" rx="4" fill="var(--viz-surface-2)" stroke="var(--viz-border)" />
        <rect x="282" y="56" width="38" height="4" rx="2" fill="var(--viz-muted)" opacity="0.5" />
        <rect x="282" y="65" width="58" height="8" rx="2" fill="var(--viz-bar-3)" />

        {/* Bar chart panel */}
        <rect x="38" y="90" width="212" height="60" rx="4" fill="var(--viz-surface-2)" stroke="var(--viz-border)" />
        <line x1="52" y1="138" x2="236" y2="138" stroke="var(--viz-border)" strokeWidth="1" />
        <rect x="60" y="118" width="16" height="20" rx="2" fill="var(--viz-bar-soft)" />
        <rect x="86" y="106" width="16" height="32" rx="2" fill="var(--viz-bar-1)" />
        <rect x="112" y="113" width="16" height="25" rx="2" fill="var(--viz-bar-soft)" />
        <rect x="138" y="98" width="16" height="40" rx="2" fill="var(--viz-bar-2)" />
        <rect x="164" y="109" width="16" height="29" rx="2" fill="var(--viz-bar-3)" />
        <rect x="190" y="102" width="16" height="36" rx="2" fill="var(--viz-bar-1)" />
        <rect x="216" y="115" width="14" height="23" rx="2" fill="var(--viz-bar-soft)" />

        {/* Trend line panel */}
        <rect x="262" y="90" width="118" height="60" rx="4" fill="var(--viz-surface-2)" stroke="var(--viz-border)" />
        <path
          d="M276 134 L296 125 L314 129 L336 112 L354 116 L368 103"
          fill="none"
          stroke="var(--viz-bar-2)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="296" cy="125" r="2.6" fill="var(--viz-surface)" stroke="var(--viz-bar-2)" strokeWidth="1.6" />
        <circle cx="336" cy="112" r="2.6" fill="var(--viz-surface)" stroke="var(--viz-bar-2)" strokeWidth="1.6" />
        <circle cx="368" cy="103" r="3" fill="var(--viz-bar-2)" />
      </svg>
    );
  }

  if (type === 'rag') {
    return (
      <svg viewBox="0 0 420 180" className="project-visual__svg" aria-hidden="true">
        <rect x="0" y="0" width="420" height="180" fill="var(--viz-bg)" />
        <defs>
          <pattern id="rag-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.8" fill="var(--viz-border)" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="180" fill="url(#rag-dots)" />

        {/* Stage 1: Docs */}
        <rect x="28" y="54" width="76" height="72" rx="6" fill="var(--viz-surface)" stroke="var(--viz-border)" strokeWidth="1" />
        <rect x="40" y="68" width="52" height="5" rx="2" fill="var(--viz-bar-3)" />
        <rect x="40" y="80" width="44" height="4" rx="2" fill="var(--viz-bar-soft)" />
        <rect x="40" y="90" width="48" height="4" rx="2" fill="var(--viz-bar-soft)" />
        <rect x="40" y="100" width="36" height="4" rx="2" fill="var(--viz-bar-soft)" />
        <text x="66" y="144" textAnchor="middle" fill="var(--viz-muted)" fontSize="9.5" fontFamily="monospace">
          DOCUMENTS
        </text>

        {/* Arrow 1 */}
        <line x1="108" y1="90" x2="146" y2="90" stroke="var(--viz-bar-2)" strokeWidth="1.4" />
        <polygon points="146,86 154,90 146,94" fill="var(--viz-bar-2)" />

        {/* Stage 2: ChromaDB */}
        <rect x="158" y="42" width="104" height="96" rx="7" fill="var(--viz-surface)" stroke="var(--viz-bar-3)" strokeWidth="1.2" />
        <rect x="158" y="42" width="104" height="22" rx="6" fill="var(--viz-bar-3)" />
        <text x="210" y="56.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="monospace">
          CHROMADB
        </text>
        <circle cx="182" cy="84" r="4" fill="var(--viz-bar-1)" />
        <circle cx="204" cy="96" r="4" fill="var(--viz-bar-2)" />
        <circle cx="232" cy="82" r="4" fill="var(--viz-bar-3)" />
        <circle cx="190" cy="116" r="4" fill="var(--viz-bar-3)" />
        <circle cx="226" cy="112" r="4" fill="var(--viz-bar-1)" />
        <line x1="182" y1="84" x2="204" y2="96" stroke="var(--viz-border)" strokeWidth="1" />
        <line x1="204" y1="96" x2="232" y2="82" stroke="var(--viz-border)" strokeWidth="1" />
        <line x1="204" y1="96" x2="226" y2="112" stroke="var(--viz-border)" strokeWidth="1" />
        <text x="210" y="156" textAnchor="middle" fill="var(--viz-muted)" fontSize="9.5" fontFamily="monospace">
          RETRIEVAL
        </text>

        {/* Arrow 2 */}
        <line x1="266" y1="90" x2="304" y2="90" stroke="var(--viz-bar-2)" strokeWidth="1.4" />
        <polygon points="304,86 312,90 304,94" fill="var(--viz-bar-2)" />

        {/* Stage 3: LLM */}
        <rect x="316" y="54" width="76" height="72" rx="6" fill="var(--viz-surface)" stroke="var(--viz-border)" strokeWidth="1" />
        <rect x="328" y="68" width="32" height="14" rx="3" fill="var(--viz-surface-2)" stroke="var(--viz-bar-2)" strokeWidth="0.9" />
        <text x="344" y="78" textAnchor="middle" fill="var(--viz-bar-2)" fontSize="7.5" fontFamily="monospace">
          LLM
        </text>
        <rect x="328" y="90" width="52" height="4" rx="2" fill="var(--viz-bar-1)" />
        <rect x="328" y="100" width="46" height="4" rx="2" fill="var(--viz-bar-soft)" />
        <rect x="328" y="110" width="38" height="4" rx="2" fill="var(--viz-bar-soft)" />
        <text x="354" y="144" textAnchor="middle" fill="var(--viz-muted)" fontSize="9.5" fontFamily="monospace">
          RESPONSE
        </text>
      </svg>
    );
  }

  if (type === 'classification') {
    return (
      <svg viewBox="0 0 420 180" className="project-visual__svg" aria-hidden="true">
        <rect x="0" y="0" width="420" height="180" fill="var(--viz-bg)" />
        <rect x="38" y="34" width="112" height="112" rx="6" fill="var(--viz-surface)" stroke="var(--viz-border)" strokeWidth="1.1" />
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const opacities = [
              [0.14, 0.28, 0.2, 0.12],
              [0.24, 0.65, 0.85, 0.22],
              [0.18, 0.92, 0.72, 0.18],
              [0.12, 0.34, 0.22, 0.1],
            ];
            return (
              <rect
                key={`${row}-${col}`}
                x={50 + col * 22}
                y={46 + row * 22}
                width="19"
                height="19"
                rx="2"
                fill={row === 1 || row === 2 ? 'var(--viz-bar-2)' : 'var(--viz-bar-3)'}
                fillOpacity={opacities[row][col]}
              />
            );
          })
        )}

        <path d="M158 60 L226 60" stroke="var(--viz-muted)" strokeWidth="1.1" strokeDasharray="3 3" />
        <path d="M158 90 L226 90" stroke="var(--viz-bar-2)" strokeWidth="1.4" />
        <path d="M158 120 L226 120" stroke="var(--viz-muted)" strokeWidth="1.1" strokeDasharray="3 3" />

        <rect x="174" y="68" width="38" height="44" rx="6" fill="var(--viz-bar-3)" />
        <circle cx="187" cy="82" r="2.2" fill="#FFFFFF" />
        <circle cx="187" cy="90" r="2.2" fill="#FFFFFF" />
        <circle cx="187" cy="98" r="2.2" fill="#FFFFFF" />
        <circle cx="199" cy="86" r="2.2" fill="var(--viz-bar-2)" />
        <circle cx="199" cy="94" r="2.2" fill="var(--viz-bar-2)" />

        <rect x="234" y="34" width="148" height="112" rx="6" fill="var(--viz-surface)" stroke="var(--viz-border)" strokeWidth="1.1" />
        <text x="248" y="54" fill="var(--viz-muted)" fontSize="8.5" fontFamily="monospace">
          PREDICTED CLASSES
        </text>

        <text x="248" y="75" fill="var(--viz-ink)" fontSize="9.5" fontFamily="sans-serif" fontWeight="600">
          Class A
        </text>
        <rect x="248" y="80" width="118" height="7" rx="2" fill="var(--viz-bar-soft)" opacity="0.45" />
        <rect x="248" y="80" width="96" height="7" rx="2" fill="var(--viz-bar-2)" />

        <text x="248" y="102" fill="var(--viz-muted)" fontSize="9.5" fontFamily="sans-serif">
          Class B
        </text>
        <rect x="248" y="107" width="118" height="7" rx="2" fill="var(--viz-bar-soft)" opacity="0.45" />
        <rect x="248" y="107" width="38" height="7" rx="2" fill="var(--viz-bar-3)" />

        <text x="248" y="129" fill="var(--viz-muted)" fontSize="9.5" fontFamily="sans-serif">
          Class C
        </text>
        <rect x="248" y="134" width="118" height="7" rx="2" fill="var(--viz-bar-soft)" opacity="0.45" />
        <rect x="248" y="134" width="20" height="7" rx="2" fill="var(--viz-bar-1)" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 180" className="project-visual__svg" aria-hidden="true">
      <rect x="0" y="0" width="420" height="180" fill="var(--viz-bg)" />

      {/* Parent Base Class */}
      <rect x="138" y="22" width="144" height="44" rx="6" fill="var(--viz-surface)" stroke="var(--domain-engineering)" strokeWidth="1.2" />
      <rect x="138" y="22" width="144" height="18" rx="5" fill="var(--domain-engineering)" />
      <text x="210" y="34" textAnchor="middle" fill="#070B14" fontSize="8.5" fontFamily="monospace" fontWeight="600">
        abstract Package
      </text>
      <text x="210" y="54" textAnchor="middle" fill="var(--viz-ink)" fontSize="8.5" fontFamily="monospace">
        + getDetails()
      </text>

      <line x1="210" y1="66" x2="210" y2="88" stroke="var(--viz-muted)" strokeWidth="1.2" />
      <line x1="78" y1="88" x2="342" y2="88" stroke="var(--viz-muted)" strokeWidth="1.2" />
      <line x1="78" y1="88" x2="78" y2="104" stroke="var(--viz-muted)" strokeWidth="1.2" />
      <line x1="210" y1="88" x2="210" y2="104" stroke="var(--viz-muted)" strokeWidth="1.2" />
      <line x1="342" y1="88" x2="342" y2="104" stroke="var(--viz-muted)" strokeWidth="1.2" />

      {/* Child 1 */}
      <rect x="26" y="104" width="104" height="48" rx="6" fill="var(--viz-surface)" stroke="var(--viz-border)" strokeWidth="1.1" />
      <rect x="26" y="104" width="104" height="17" rx="5" fill="var(--viz-surface-2)" />
      <text x="78" y="115.5" textAnchor="middle" fill="var(--domain-engineering)" fontSize="8" fontFamily="monospace">
        TourPackage
      </text>
      <text x="78" y="138" textAnchor="middle" fill="var(--viz-muted)" fontSize="7.5" fontFamily="monospace">
        @Override
      </text>

      {/* Child 2 */}
      <rect x="158" y="104" width="104" height="48" rx="6" fill="var(--viz-surface)" stroke="var(--viz-border)" strokeWidth="1.1" />
      <rect x="158" y="104" width="104" height="17" rx="5" fill="var(--viz-surface-2)" />
      <text x="210" y="115.5" textAnchor="middle" fill="var(--domain-engineering)" fontSize="8" fontFamily="monospace">
        Booking
      </text>
      <text x="210" y="138" textAnchor="middle" fill="var(--viz-muted)" fontSize="7.5" fontFamily="monospace">
        encapsulated
      </text>

      {/* Child 3 */}
      <rect x="290" y="104" width="104" height="48" rx="6" fill="var(--viz-surface)" stroke="var(--viz-border)" strokeWidth="1.1" />
      <rect x="290" y="104" width="104" height="17" rx="5" fill="var(--viz-surface-2)" />
      <text x="342" y="115.5" textAnchor="middle" fill="var(--domain-engineering)" fontSize="8" fontFamily="monospace">
        SQL Records
      </text>
      <text x="342" y="138" textAnchor="middle" fill="var(--viz-muted)" fontSize="7.5" fontFamily="monospace">
        persistence
      </text>
    </svg>
  );
}
