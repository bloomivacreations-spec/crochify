import React from 'react';
import { StepDiagramId } from '../../types';

interface StepDiagramProps {
  diagramId: StepDiagramId;
  caption?: string;
}

export const StepDiagram: React.FC<StepDiagramProps> = ({ diagramId, caption }) => {
  const renderArtwork = () => {
    switch (diagramId) {
      case 'magic-ring-pull-loop':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Hook pulling yarn loop through X wrap'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            {/* Subtle craft grid */}
            <g stroke="#E8BFC5" strokeOpacity="0.28" strokeWidth="1">
              {[60, 120, 180, 240].map((y) => (
                <line key={y} x1="24" y1={y} x2="376" y2={y} />
              ))}
              {[80, 160, 240, 320].map((x) => (
                <line key={x} x1={x} y1="24" x2={x} y2="276" />
              ))}
            </g>
            {/* Ring circle */}
            <ellipse cx="170" cy="155" rx="74" ry="56" fill="none" stroke="#C98796" strokeWidth="6" strokeDasharray="0" />
            {/* Crossed X top strands */}
            <path d="M 108 122 C 145 110, 198 110, 232 132" fill="none" stroke="#49343B" strokeWidth="7" strokeLinecap="round" />
            <path d="M 116 146 C 156 128, 196 105, 244 92" fill="none" stroke="#A65F73" strokeWidth="7" strokeLinecap="round" />
            {/* Yarn tail */}
            <path d="M 112 192 C 92 218, 86 244, 96 266" fill="none" stroke="#C98796" strokeWidth="5.5" strokeLinecap="round" strokeDasharray="6 4" />
            {/* Crochet hook sliding under front strand to catch back strand */}
            <g>
              <path d="M 332 162 L 182 118" stroke="#587261" strokeWidth="11" strokeLinecap="round" />
              <path d="M 182 118 C 166 112, 164 127, 175 130" fill="none" stroke="#587261" strokeWidth="7" strokeLinecap="round" />
            </g>
            {/* Curved pull-through arrow */}
            <path d="M 186 88 C 216 74, 246 84, 258 110" fill="none" stroke="#A65F73" strokeWidth="2.5" strokeDasharray="4 3" />
            <polygon points="262,118 251,109 262,104" fill="#A65F73" />
            {/* Clean labels */}
            <text x="36" y="48" fill="#49343B" fontSize="13" fontWeight="600" fontFamily="serif">Hook Under Front · Catch Back Strand</text>
            <text x="248" y="85" fill="#A65F73" fontSize="11" fontWeight="600">Pull forward &amp; twist</text>
            <text x="38" y="256" fill="#6E535C" fontSize="11">10 cm tail (hold steady)</text>
            <text x="278" y="186" fill="#587261" fontSize="11" fontWeight="600">Hook tip</text>
          </svg>
        );

      case 'magic-ring-lock-chain':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Locking chain 1 anchor on magic ring'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            {/* Ring circle */}
            <circle cx="175" cy="175" r="64" fill="none" stroke="#C98796" strokeWidth="6.5" />
            {/* Active loop rising at top */}
            <path d="M 168 112 C 160 80, 194 80, 186 112" fill="none" stroke="#A65F73" strokeWidth="6" strokeLinecap="round" />
            {/* Working yarn over hook */}
            <path d="M 295 82 C 254 84, 212 96, 178 96" fill="none" stroke="#49343B" strokeWidth="5.5" strokeLinecap="round" />
            {/* Hook */}
            <path d="M 326 124 L 160 92" stroke="#587261" strokeWidth="10" strokeLinecap="round" />
            {/* Chain 1 highlight dot */}
            <circle cx="177" cy="111" r="13" fill="#F8E7E9" stroke="#A65F73" strokeWidth="2.5" strokeDasharray="3 2" />
            <text x="177" y="115" textAnchor="middle" fill="#A65F73" fontSize="11" fontWeight="700">ch 1</text>
            {/* Arrow showing draw through */}
            <path d="M 225 66 C 204 58, 185 65, 178 78" fill="none" stroke="#A65F73" strokeWidth="2.2" />
            <polygon points="175,85 174,73 184,77" fill="#A65F73" />
            {/* Double strand tail indicator */}
            <path d="M 118 205 C 102 232, 108 254, 126 266" fill="none" stroke="#C98796" strokeWidth="5" strokeDasharray="6 4" />
            <text x="34" y="44" fill="#49343B" fontSize="13" fontWeight="600" fontFamily="serif">Yarn Over &amp; Draw Through (Anchor Chain)</text>
            <text x="234" y="68" fill="#A65F73" fontSize="11" fontWeight="600">Yarn over</text>
            <text x="255" y="178" fill="#6E535C" fontSize="11">Slide ring gently off</text>
            <text x="255" y="194" fill="#6E535C" fontSize="11">fingers once locked</text>
          </svg>
        );

      case 'magic-ring-cinch':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Cinching magic ring closed and placing stitch marker'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            {/* 6 stitch petals around closed center */}
            <g transform="translate(175,155)">
              {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
                <g key={deg} transform={`rotate(${deg})`}>
                  <ellipse
                    cx="0"
                    cy="-42"
                    rx="18"
                    ry="24"
                    fill={idx === 5 ? '#F8E7E9' : '#FFFFFF'}
                    stroke={idx === 5 ? '#A65F73' : '#C98796'}
                    strokeWidth={idx === 5 ? '3' : '2.5'}
                  />
                  <text
                    x="0"
                    y="-38"
                    textAnchor="middle"
                    fill="#49343B"
                    fontSize="11"
                    fontWeight="700"
                    transform={`rotate(${-deg}, 0, -42)`}
                  >
                    {idx + 1}
                  </text>
                </g>
              ))}
              <circle cx="0" cy="0" r="10" fill="#A65F73" />
              <circle cx="0" cy="0" r="4" fill="#FAF7F2" />
            </g>
            {/* Tail pull arrow */}
            <path d="M 185 160 C 235 170, 275 175, 326 175" fill="none" stroke="#A65F73" strokeWidth="5" strokeLinecap="round" />
            <polygon points="342,175 322,166 322,184" fill="#A65F73" />
            {/* Stitch marker icon on stitch 6 */}
            <path d="M 122 108 C 102 88, 118 68, 134 86 L 142 102" fill="none" stroke="#587261" strokeWidth="3.5" strokeLinecap="round" />
            <text x="34" y="42" fill="#49343B" fontSize="13" fontWeight="600" fontFamily="serif">Count 6 Stitches · Pull Tail to Close Center</text>
            <text x="42" y="88" fill="#587261" fontSize="11" fontWeight="600">Locking marker</text>
            <text x="42" y="102" fill="#6E535C" fontSize="10.5">in 6th stitch</text>
            <text x="260" y="158" fill="#A65F73" fontSize="11" fontWeight="600">Pull yarn tail gently</text>
            <text x="260" y="200" fill="#6E535C" fontSize="10.5">Zero gap in center</text>
          </svg>
        );

      case 'inv-dec-front-loops':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Front loop vs back loop stitch anatomy'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="32" y="42" fill="#49343B" fontSize="13" fontWeight="600" fontFamily="serif">Top-Down Stitch Anatomy: Front Loop (FLO) vs. Back Loop (BLO)</text>
            {/* Three stitch V shapes */}
            {[105, 200, 295].map((cx, i) => (
              <g key={cx} transform={`translate(${cx}, 155)`}>
                {/* Back loop */}
                <path
                  d="M -34 -18 C -14 -42, 14 -42, 34 -18"
                  fill="none"
                  stroke="#857279"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="6 4"
                />
                {/* Front loop */}
                <path
                  d="M -34 10 C -14 34, 14 34, 34 10"
                  fill="none"
                  stroke={i < 2 ? '#A65F73' : '#C98796'}
                  strokeWidth={i < 2 ? '8' : '6'}
                  strokeLinecap="round"
                />
                <text x="0" y="4" textAnchor="middle" fill="#49343B" fontSize="11" fontWeight="600">
                  St {i + 1}
                </text>
              </g>
            ))}
            {/* Callout lines */}
            <line x1="200" y1="112" x2="200" y2="78" stroke="#857279" strokeWidth="1.5" />
            <text x="200" y="70" textAnchor="middle" fill="#6E535C" fontSize="11.5" fontWeight="600">Back Loop (Leave Unworked)</text>

            <line x1="152" y1="194" x2="152" y2="232" stroke="#A65F73" strokeWidth="2" />
            <rect x="76" y="234" width="154" height="30" rx="8" fill="#F8E7E9" stroke="#A65F73" strokeWidth="1.5" />
            <text x="153" y="253" textAnchor="middle" fill="#A65F73" fontSize="11.5" fontWeight="700">Front Loops Only (FLO)</text>

            <text x="285" y="248" fill="#587261" fontSize="11" fontWeight="600">Closest to you</text>
          </svg>
        );

      case 'inv-dec-draw-through':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || '3 loops on hook drawn through 2 front loops'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="32" y="42" fill="#49343B" fontSize="13" fontWeight="600" fontFamily="serif">3 Loops on Hook → Yarn Over → Draw Through First 2 Loops</text>
            {/* Crochet hook horizontal */}
            <path d="M 356 150 L 92 150" stroke="#587261" strokeWidth="12" strokeLinecap="round" />
            <path d="M 92 150 C 78 150, 78 134, 94 134" fill="none" stroke="#587261" strokeWidth="8" strokeLinecap="round" />
            {/* 3 loops on hook */}
            {[
              { x: 145, label: 'FLO 2', color: '#A65F73' },
              { x: 195, label: 'FLO 1', color: '#A65F73' },
              { x: 255, label: 'Working', color: '#49343B' },
            ].map((loop) => (
              <g key={loop.label}>
                <ellipse cx={loop.x} cy="150" rx="14" ry="34" fill="none" stroke={loop.color} strokeWidth="6" />
                <text x={loop.x} y="206" textAnchor="middle" fill={loop.color} fontSize="11" fontWeight="700">
                  {loop.label}
                </text>
              </g>
            ))}
            {/* Yarn over loop entering from left */}
            <path d="M 62 112 C 110 88, 175 88, 222 114" fill="none" stroke="#A65F73" strokeWidth="2.5" strokeDasharray="5 3" />
            <polygon points="228,118 216,117 222,108" fill="#A65F73" />
            <text x="145" y="84" textAnchor="middle" fill="#A65F73" fontSize="11.5" fontWeight="700">Draw through FLO 2 + FLO 1</text>
            {/* Result bar */}
            <rect x="64" y="234" width="272" height="32" rx="8" fill="#EFF4F0" stroke="#CCD8CF" />
            <text x="200" y="254" textAnchor="middle" fill="#3E2F35" fontSize="11.5" fontWeight="600">
              Result: 2 loops remain → Final YO &amp; pull through both
            </text>
          </svg>
        );

      case 'us-uk-stitch-chart':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'US versus UK crochet terminology conversion chart'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="38" fill="#49343B" fontSize="13.5" fontWeight="600" fontFamily="serif">US vs. UK Crochet Stitch Height &amp; Terms</text>
            {[
              { us: 'US sc', uk: 'UK dc', height: 52, loops: '1×', x: 64 },
              { us: 'US hdc', uk: 'UK htr', height: 84, loops: '1.5×', x: 152 },
              { us: 'US dc', uk: 'UK tr', height: 118, loops: '2×', x: 240 },
              { us: 'US tr', uk: 'UK dtr', height: 152, loops: '3×', x: 328 },
            ].map((col) => (
              <g key={col.us}>
                <rect
                  x={col.x - 28}
                  y={216 - col.height}
                  width="56"
                  height={col.height}
                  rx="8"
                  fill="#F8E7E9"
                  stroke="#A65F73"
                  strokeWidth="1.8"
                />
                <text x={col.x} y={208 - col.height} textAnchor="middle" fill="#587261" fontSize="10.5" fontWeight="700">
                  {col.loops}
                </text>
                <text x={col.x} y="238" textAnchor="middle" fill="#49343B" fontSize="12" fontWeight="700">
                  {col.us}
                </text>
                <text x={col.x} y="256" textAnchor="middle" fill="#A65F73" fontSize="11.5" fontWeight="600">
                  = {col.uk}
                </text>
              </g>
            ))}
            <line x1="28" y1="216" x2="372" y2="216" stroke="#C98796" strokeWidth="1.5" />
          </svg>
        );

      case 'pattern-repeat-anatomy':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'How to decode crochet brackets and repeat counts'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="42" fill="#49343B" fontSize="13.5" fontWeight="600" fontFamily="serif">Anatomy of a Crochet Pattern Round</text>
            {/* Formula blocks */}
            <rect x="34" y="106" width="144" height="52" rx="10" fill="#F8E7E9" stroke="#A65F73" strokeWidth="2" />
            <text x="106" y="138" textAnchor="middle" fill="#49343B" fontSize="20" fontWeight="700" fontFamily="monospace">[2 sc, inc]</text>

            <rect x="192" y="106" width="68" height="52" rx="10" fill="#EFF4F0" stroke="#587261" strokeWidth="2" />
            <text x="226" y="138" textAnchor="middle" fill="#587261" fontSize="20" fontWeight="700" fontFamily="monospace">× 6</text>

            <rect x="274" y="106" width="92" height="52" rx="10" fill="#FFFFFF" stroke="#C98796" strokeWidth="2" />
            <text x="320" y="138" textAnchor="middle" fill="#A65F73" fontSize="20" fontWeight="700" fontFamily="monospace">[24]</text>

            {/* Callouts */}
            <line x1="106" y1="158" x2="106" y2="205" stroke="#A65F73" strokeWidth="1.8" />
            <text x="106" y="222" textAnchor="middle" fill="#49343B" fontSize="11.5" fontWeight="700">Repeat Sequence</text>
            <text x="106" y="238" textAnchor="middle" fill="#6E535C" fontSize="10.5">4 stitches per group</text>

            <line x1="226" y1="106" x2="226" y2="74" stroke="#587261" strokeWidth="1.8" />
            <text x="226" y="66" textAnchor="middle" fill="#587261" fontSize="11.5" fontWeight="700">Repeat 6 Times</text>

            <line x1="320" y1="158" x2="320" y2="205" stroke="#C98796" strokeWidth="1.8" />
            <text x="320" y="222" textAnchor="middle" fill="#A65F73" fontSize="11.5" fontWeight="700">Target Count</text>
            <text x="320" y="238" textAnchor="middle" fill="#6E535C" fontSize="10.5">4 × 6 = 24 sts total</text>
          </svg>
        );

      case 'blocking-bath-soak':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Lukewarm wool wash soaking bath diagram'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="40" fill="#49343B" fontSize="13.5" fontWeight="600" fontFamily="serif">Step 1 · Gentle 15–20 Minute Lukewarm Soak</text>
            {/* Basin outline */}
            <path d="M 76 118 L 96 220 C 100 236, 300 236, 304 220 L 324 118 Z" fill="#EFF4F0" stroke="#587261" strokeWidth="3" />
            {/* Water waves */}
            <path d="M 86 146 Q 124 134, 162 146 T 238 146 T 314 146" fill="none" stroke="#587261" strokeWidth="2.5" />
            {/* Folded crochet fabric submerged */}
            <rect x="132" y="160" width="136" height="44" rx="12" fill="#F8E7E9" stroke="#A65F73" strokeWidth="2.5" strokeDasharray="5 3" />
            <text x="200" y="186" textAnchor="middle" fill="#49343B" fontSize="11.5" fontWeight="600">Submerged Crochet Piece</text>
            {/* Info badges (clean unboxed text) */}
            <text x="95" y="92" textAnchor="middle" fill="#587261" fontSize="12" fontWeight="700">30°C Lukewarm</text>
            <text x="200" y="92" textAnchor="middle" fill="#A65F73" fontSize="12" fontWeight="700">1 Cap Wool Wash</text>
            <text x="308" y="92" textAnchor="middle" fill="#49343B" fontSize="12" fontWeight="700">15–20 Mins</text>
            <text x="200" y="264" textAnchor="middle" fill="#6E535C" fontSize="11">Press gently between palms — never wring or twist fibers</text>
          </svg>
        );

      case 'blocking-towel-roll':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Towel roll moisture extraction method'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="40" fill="#49343B" fontSize="13.5" fontWeight="600" fontFamily="serif">The Towel Roll Method (Removes ~80% Moisture Safely)</text>
            {/* Stage 1: Flat */}
            <g transform="translate(36, 94)">
              <rect x="0" y="0" width="94" height="106" rx="8" fill="#FFFFFF" stroke="#CCD8CF" strokeWidth="2" />
              <rect x="16" y="18" width="62" height="70" rx="6" fill="#F8E7E9" stroke="#A65F73" strokeWidth="1.8" />
              <text x="47" y="128" textAnchor="middle" fill="#49343B" fontSize="11" fontWeight="700">1. Lay Flat</text>
            </g>
            {/* Arrow */}
            <path d="M 138 148 L 156 148" stroke="#A65F73" strokeWidth="2.5" />
            <polygon points="162,148 153,143 153,153" fill="#A65F73" />
            {/* Stage 2: Roll */}
            <g transform="translate(170, 94)">
              <rect x="0" y="28" width="84" height="50" rx="14" fill="#FFFFFF" stroke="#CCD8CF" strokeWidth="2" />
              <circle cx="84" cy="53" r="24" fill="#EFF4F0" stroke="#587261" strokeWidth="2" />
              <path d="M 84 53 m -12 0 a 12 12 0 1 0 24 0 a 8 8 0 1 0 -16 0" fill="none" stroke="#A65F73" strokeWidth="2.5" />
              <text x="46" y="128" textAnchor="middle" fill="#49343B" fontSize="11" fontWeight="700">2. Roll Gently</text>
            </g>
            {/* Arrow */}
            <path d="M 284 148 L 302 148" stroke="#A65F73" strokeWidth="2.5" />
            <polygon points="308,148 299,143 299,153" fill="#A65F73" />
            {/* Stage 3: Press */}
            <g transform="translate(314, 94)">
              <rect x="0" y="42" width="62" height="36" rx="14" fill="#EFF4F0" stroke="#587261" strokeWidth="2" />
              <path d="M 31 6 L 31 32" stroke="#A65F73" strokeWidth="3" />
              <polygon points="31,38 25,28 37,28" fill="#A65F73" />
              <text x="31" y="128" textAnchor="middle" fill="#49343B" fontSize="11" fontWeight="700">3. Press Down</text>
            </g>
            <text x="200" y="264" textAnchor="middle" fill="#6E535C" fontSize="11">Protects delicate lace &amp; scallops from stretching while damp</text>
          </svg>
        );

      case 'yarn-carry-edge':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Carrying yarn colors cleanly up the selvedge edge'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="38" fill="#49343B" fontSize="13.5" fontWeight="600" fontFamily="serif">Carrying Colors Every 2 Rows Along the Selvedge</text>
            {/* 4 horizontal stripe blocks */}
            {[
              { y: 66, fill: '#E8D8CE', label: 'Rows 7–8 · Linen' },
              { y: 108, fill: '#F3D1DC', label: 'Rows 5–6 · Orchid Pink' },
              { y: 150, fill: '#FFFFFF', label: 'Rows 3–4 · White' },
              { y: 192, fill: '#F8E7E9', label: 'Rows 1–2 · Pale Pink' },
            ].map((row) => (
              <g key={row.label}>
                <rect x="44" y={row.y} width="224" height="36" rx="4" fill={row.fill} stroke="#C98796" strokeWidth="1.5" />
                <text x="60" y={row.y + 22} fill="#49343B" fontSize="11" fontWeight="600">{row.label}</text>
              </g>
            ))}
            {/* Carried float arcs on right edge */}
            <path d="M 268 210 C 296 196, 296 144, 268 126" fill="none" stroke="#A65F73" strokeWidth="3.5" />
            <path d="M 268 168 C 312 150, 312 96, 268 84" fill="none" stroke="#587261" strokeWidth="3.5" strokeDasharray="5 3" />
            {/* Border enclosure highlight */}
            <rect x="262" y="58" width="52" height="180" rx="10" fill="none" stroke="#587261" strokeWidth="2" strokeDasharray="4 4" />
            <text x="342" y="138" textAnchor="middle" fill="#587261" fontSize="11" fontWeight="700">Border</text>
            <text x="342" y="154" textAnchor="middle" fill="#6E535C" fontSize="10.5">encases</text>
            <text x="342" y="168" textAnchor="middle" fill="#6E535C" fontSize="10.5">all floats</text>
            <text x="200" y="266" textAnchor="middle" fill="#6E535C" fontSize="11">Leave slight slack on carried strands so side edges lie flat</text>
          </svg>
        );

      case 'v-stitch-shell-chart':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'V-stitch to shell crochet symbol chart'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="38" fill="#49343B" fontSize="13.5" fontWeight="600" fontFamily="serif">Rows 6–9 Symbol Chart · V-Stitches Blooming Into Shells</text>
            {/* Row 6: V-stitches */}
            {[100, 200, 300].map((cx) => (
              <g key={`v-${cx}`}>
                {/* Row 6 V-st */}
                <line x1={cx} y1="228" x2={cx - 18} y2="188" stroke="#587261" strokeWidth="3" strokeLinecap="round" />
                <line x1={cx} y1="228" x2={cx + 18} y2="188" stroke="#587261" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx={cx} cy="186" rx="6" ry="3.5" fill="none" stroke="#587261" strokeWidth="2" />
                {/* Row 9 Shell fanning out above */}
                <line x1={cx} y1="168" x2={cx - 34} y2="112" stroke="#A65F73" strokeWidth="3" strokeLinecap="round" />
                <line x1={cx} y1="168" x2={cx - 15} y2="106" stroke="#A65F73" strokeWidth="3" strokeLinecap="round" />
                <line x1={cx} y1="168" x2={cx + 15} y2="106" stroke="#A65F73" strokeWidth="3" strokeLinecap="round" />
                <line x1={cx} y1="168" x2={cx + 34} y2="112" stroke="#A65F73" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx={cx - 5} cy="100" rx="5" ry="3" fill="none" stroke="#A65F73" strokeWidth="2" />
                <ellipse cx={cx + 5} cy="100" rx="5" ry="3" fill="none" stroke="#A65F73" strokeWidth="2" />
              </g>
            ))}
            <text x="28" y="212" fill="#587261" fontSize="11" fontWeight="700">Row 6</text>
            <text x="28" y="138" fill="#A65F73" fontSize="11" fontWeight="700">Row 9</text>
            <text x="200" y="264" textAnchor="middle" fill="#6E535C" fontSize="11">V-stitch (dc, ch 1, dc) anchors 4-dc Shells (2 dc, ch 2, 2 dc)</text>
          </svg>
        );

      case 'circle-increase-math':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Flat circle increase math from 10 to 40 stitches'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="38" fill="#49343B" fontSize="13.5" fontWeight="600" fontFamily="serif">Flat Circle Formula: +10 Stitches Per Round</text>
            <g transform="translate(150, 165)">
              <circle r="92" fill="#F8E7E9" stroke="#C98796" strokeWidth="2" />
              <circle r="69" fill="#FFFFFF" stroke="#A65F73" strokeWidth="2" />
              <circle r="46" fill="#EFF4F0" stroke="#587261" strokeWidth="2" />
              <circle r="24" fill="#F8E7E9" stroke="#A65F73" strokeWidth="2.5" />
              <text x="0" y="4" textAnchor="middle" fill="#49343B" fontSize="11" fontWeight="700">R1: 10</text>
            </g>
            {/* Legend on right */}
            {[
              { y: 92, r: 'Round 1', count: '10 sc', note: 'into ch-4 ring' },
              { y: 132, r: 'Round 2', count: '20 sc', note: 'inc every stitch' },
              { y: 172, r: 'Round 3', count: '30 sc', note: 'inc every 2nd st' },
              { y: 212, r: 'Round 4', count: '40 sc', note: 'inc every 3rd st' },
            ].map((item) => (
              <g key={item.r}>
                <text x="268" y={item.y} fill="#A65F73" fontSize="12" fontWeight="700">{item.r} · {item.count}</text>
                <text x="268" y={item.y + 15} fill="#6E535C" fontSize="10.5">{item.note}</text>
              </g>
            ))}
          </svg>
        );

      case 'square-the-circle':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Squaring a circle using graduated stitch heights'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="38" fill="#49343B" fontSize="13.5" fontWeight="600" fontFamily="serif">Round 6 Geometry · Squaring the Circle (3¾&quot; Motif)</text>
            {/* Outer crisp white square */}
            <rect x="115" y="70" width="170" height="170" rx="8" fill="#FFFFFF" stroke="#49343B" strokeWidth="2.5" />
            {/* Inner pastel circle */}
            <circle cx="200" cy="155" r="64" fill="#F8E7E9" stroke="#A65F73" strokeWidth="2.5" />
            <text x="200" y="159" textAnchor="middle" fill="#49343B" fontSize="12" fontWeight="700">Pastel Dot</text>
            {/* Corner highlights */}
            {[
              [115, 70],
              [285, 70],
              [115, 240],
              [285, 240],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="7" fill="#A65F73" />
            ))}
            {/* Labels */}
            <text x="200" y="62" textAnchor="middle" fill="#587261" fontSize="11" fontWeight="700">3 hdc · 3 sc · 3 hdc (flat edge)</text>
            <text x="342" y="78" textAnchor="middle" fill="#A65F73" fontSize="11" fontWeight="700">Corner:</text>
            <text x="342" y="93" textAnchor="middle" fill="#6E535C" fontSize="10.5">(hdc, ch 2, hdc)</text>
            <text x="200" y="268" textAnchor="middle" fill="#6E535C" fontSize="11">Short sc in center + tall corners turn a round disc into 90° corners</text>
          </svg>
        );

      case 'gingham-3-value':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || 'Three-value gingham yarn breakdown'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="40" fill="#49343B" fontSize="13.5" fontWeight="600" fontFamily="serif">Optical Plaid Secret · 49 Motifs in 3 Contrast Values</text>
            {[
              { x: 46, color: '#2F5278', textCol: '#FFFFFF', code: 'Color A', name: 'Dark Blue', qty: '16 Squares', role: 'Deep anchor' },
              { x: 158, color: '#9FC5E8', textCol: '#1E3A5F', code: 'Color B', name: 'Light Blue', qty: '24 Squares', role: 'Optical blend' },
              { x: 270, color: '#FFFFFF', textCol: '#49343B', code: 'Color C', name: 'Crisp White', qty: '9 Squares', role: 'Bright highlight' },
            ].map((swatch) => (
              <g key={swatch.code} transform={`translate(${swatch.x}, 76)`}>
                <rect width="92" height="92" rx="12" fill={swatch.color} stroke="#B8C7D6" strokeWidth="2" />
                <text x="46" y="44" textAnchor="middle" fill={swatch.textCol} fontSize="12" fontWeight="700">{swatch.code}</text>
                <text x="46" y="64" textAnchor="middle" fill={swatch.textCol} fontSize="13" fontWeight="700">{swatch.qty}</text>
                <text x="46" y="114" textAnchor="middle" fill="#49343B" fontSize="12" fontWeight="700">{swatch.name}</text>
                <text x="46" y="130" textAnchor="middle" fill="#6E535C" fontSize="10.5">{swatch.role}</text>
              </g>
            ))}
            <text x="200" y="254" textAnchor="middle" fill="#587261" fontSize="11.5" fontWeight="600">
              16 + 24 + 9 = 49 Motifs · Seam all rows with Color B (Light Blue)
            </text>
          </svg>
        );

      case 'gingham-7x7-matrix': {
        const colors: Record<string, { fill: string; text: string }> = {
          A: { fill: '#2F5278', text: '#FFFFFF' },
          B: { fill: '#9FC5E8', text: '#1E3A5F' },
          C: { fill: '#FFFFFF', text: '#49343B' },
        };
        const oddRow = ['A', 'B', 'A', 'B', 'A', 'B', 'A'];
        const evenRow = ['B', 'C', 'B', 'C', 'B', 'C', 'B'];
        const rows = [oddRow, evenRow, oddRow, evenRow, oddRow, evenRow, oddRow];
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full" role="img" aria-label={caption || '7 by 7 gingham plaid assembly layout matrix'}>
            <rect width="400" height="300" fill="#FAF7F2" />
            <text x="28" y="34" fill="#49343B" fontSize="13" fontWeight="600" fontFamily="serif">7 × 7 Gingham Matrix Layout Map</text>
            <g transform="translate(52, 50)">
              {rows.map((row, rIdx) =>
                row.map((cell, cIdx) => (
                  <g key={`${rIdx}-${cIdx}`} transform={`translate(${cIdx * 32}, ${rIdx * 32})`}>
                    <rect
                      width="29"
                      height="29"
                      rx="4"
                      fill={colors[cell].fill}
                      stroke="#C5D4E2"
                      strokeWidth="1"
                    />
                    <text x="14.5" y="18.5" textAnchor="middle" fill={colors[cell].text} fontSize="11" fontWeight="700">
                      {cell}
                    </text>
                  </g>
                ))
              )}
            </g>
            {/* Right side row key */}
            <text x="292" y="96" fill="#49343B" fontSize="11.5" fontWeight="700">Odd Rows (1,3,5,7)</text>
            <text x="292" y="114" fill="#2F5278" fontSize="11" fontFamily="monospace" fontWeight="700">A B A B A B A</text>
            <text x="292" y="156" fill="#49343B" fontSize="11.5" fontWeight="700">Even Rows (2,4,6)</text>
            <text x="292" y="174" fill="#587261" fontSize="11" fontFamily="monospace" fontWeight="700">B C B C B C B</text>
            <text x="292" y="218" fill="#6E535C" fontSize="10.5">Join vertical strips</text>
            <text x="292" y="233" fill="#6E535C" fontSize="10.5">first, then horizontal</text>
          </svg>
        );
      }
    }
  };

  return (
    <div className="w-full h-full bg-[#FAF7F2] flex items-center justify-center">
      {renderArtwork()}
    </div>
  );
};
