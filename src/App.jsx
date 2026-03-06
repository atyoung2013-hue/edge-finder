import { useState, useCallback } from "react";

const unitColors = {
  5: { bg: "#00ff88", text: "#000", label: "MORTAL LOCK" },
  4: { bg: "#00d4ff", text: "#000", label: "STRONG PLAY" },
  3: { bg: "#f5c518", text: "#000", label: "SOLID BET" },
  2: { bg: "#ff8c00", text: "#000", label: "LEAN" },
  1: { bg: "#ff4444", text: "#fff", label: "RISKY" },
  0: { bg: "#333", text: "#777", label: "NO BET" },
};

function UnitBadge({ rating }) {
  const color = unitColors[rating] ?? unitColors[0];
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: "6px",
      background: color.bg, color: color.text,
      padding: "4px 12px", borderRadius: "4px",
      fontFamily: "'Courier New', monospace",
      fontWeight: "900", fontSize: "11px", letterSpacing: "2px",
      textTransform: "uppercase", whiteSpace: "nowrap"
    }}>
      {rating > 0 && <span>{Array(rating).fill("★").join("")}</span>}
      {color.label}
    </div>
  );
}

function Stat({ label, value, highlight }) {
  return (
    <div style={{ background: "#111", borderRadius: "6px", padding: "8px 12px" }}>
      <div style={{ color: "#555", fontSize: "9px", fontFamily: "'Courier New', monospace", letterSpacing: "2px", marginBottom: "2px" }}>{label}</div>
      <div style={{ color: highlight ? "#00ff88" : "#ddd", fontWeight: "700", fontSize: "14px", fontFamily: "'Courier New', monospace" }}>{value}</div>
    </div>
  );
}

function SummaryBox({ label, value, highlight }) {
  return (
    <div style={{ background: "#0a0a0a", border: `1px solid ${highlight ? "#00ff8833" : "#1a1a1a"}`, borderRadius: "8px", padding: "14px 16px" }}>
      <div style={{ color: "#444", fontSize: "9px", letterSpacing: "2px", marginBottom: "4px", fontFamily: "'Courier New', monospace" }}>{label}</div>
      <div style={{ color: highlight ? "#00ff88" : "#fff", fontSize: "24px", fontWeight: "900", fontFamily: "'Courier New', monospace" }}>{value}</div>
    </div>
  );
}

function PickCard({ pick, unitSize }) {
  const [expanded, setExpanded] = useState(false);
  const dollarAmount = pick.unitRating > 0 ? (pick.unitRating * unitSize).toFixed(0) : 0;
  const color = unitColors[pick.unitRating] ?? unitColors[0];

  return (
    <div style={{
      background: "#0d0d0d",
      border: `1px solid ${pick.unitRating >= 4 ? color.bg + "55" : "#222"}`,
      borderRadius: "8px", marginBottom: "12px", overflow: "hidden",
      boxShadow: pick.unitRating >= 4 ? `0 0 24px ${color.bg}18` : "none",
      transition: "box-shadow 0.3s"
    }}>
      <div
        style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: "12px", cursor: "pointer", justifyContent: "space-between" }}
        onClick={() => setExpanded(!expanded)}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1, minWidth: 0 }}>
          <UnitBadge rating={pick.unitRating} />
          <div style={{ minWidth: 0 }}>
            <div style={{ color: "#fff", fontWeight: "700", fontSize: "15px", fontFamily: "'Courier New', monospace", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {pick.game}
            </div>
            <div style={{ color: "#777", fontSize: "12px", marginTop: "2px", fontFamily: "'Courier New', monospace" }}>
              {pick.pick} · <span style={{ color: "#555" }}>{pick.capper}</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", flexShrink: 0 }}>
          {pick.unitRating > 0 && (
            <div style={{ textAlign: "right" }}>
              <div style={{ color: color.bg, fontFamily: "'Courier New', monospace", fontWeight: "900", fontSize: "20px" }}>
                ${dollarAmount}
              </div>
              <div style={{ color: "#444", fontSize: "10px", fontFamily: "'Courier New', monospace" }}>{pick.unitRating}u BET</div>
            </div>
          )}
          <div style={{ color: "#444", fontSize: "16px", transform: expanded ? "rotate(90deg)" : "none", transition: "0.2s" }}>▶</div>
        </div>
      </div>

      {expanded && (
        <div style={{ borderTop: "1px solid #1a1a1a", padding: "16px 20px" }}>
          {(pick.odds || pick.lineMovement || pick.publicBetting || pick.sharpMoney) && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "8px", marginBottom: "14px" }}>
              {pick.odds && <Stat label="CURRENT ODDS" value={pick.odds} />}
              {pick.lineMovement && <Stat label="LINE MOVE" value={pick.lineMovement} highlight />}
              {pick.publicBetting && <Stat label="PUBLIC %" value={pick.publicBetting} />}
              {pick.sharpMoney && <Stat label="SHARP $" value={pick.sharpMoney} highlight />}
            </div>
          )}

          {pick.injuryReport && (
            <div style={{ background: "#1a0808", border: "1px solid #ff444433", borderRadius: "6px", padding: "10px 14px", marginBottom: "12px" }}>
              <div style={{ color: "#ff4444", fontSize: "10px", fontFamily: "'Courier New', monospace", letterSpacing: "2px", marginBottom: "4px" }}>⚠ INJURY REPORT</div>
              <div style={{ color: "#ffaa88", fontSize: "13px", fontFamily: "'Courier New', monospace" }}>{pick.injuryReport}</div>
            </div>
          )}

          <div style={{ color: "#aaa", fontSize: "13px", lineHeight: "1.8", background: "#111", borderRadius: "6px", padding: "14px", fontFamily: "'Courier New', monospace" }}>
            {pick.analysis}
          </div>

          {pick.redFlags && pick.redFlags.length > 0 && (
            <div style={{ marginTop: "10px" }}>
              {pick.redFlags.map((flag, i) => (
                <div key={i} style={{ color: "#ff6644", fontSize: "12px", padding: "4px 0", fontFamily: "'Courier New', monospace" }}>⚡ {flag}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [bankroll, setBankroll] = useState(2000);
  const [unitSize, setUnitSize] = useState(18);
  const [rawPicks, setRawPicks] = useState("");
  const [picks, setPicks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("input");
  const sessionDate = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  const autoUnitSize = parseFloat((bankroll * 0.009).toFixed(2));

  const analyzePicks = useCallback(async () => {
    if (!rawPicks.trim()) { setError("Paste your picks first."); return; }
    setLoading(true);
    setError("");
    setPicks([]);

    const systemPrompt = `You are an elite sports betting analyst. You will receive raw pick text from sports cappers.

Your job:
1. Parse each individual pick from the raw text
2. Use web search to research each game — find current live odds, line movement since open, injury reports, public betting %, sharp money signals, Reddit sentiment from r/sportsbook r/nfl r/nba r/collegebasketball r/CFB
3. Cross-reference the capper's reasoning against everything you find
4. Rate each pick 0-5 units:
   - 5 = Mortal lock — everything aligns, sharp money + line movement + injuries all point same direction
   - 4 = Strong play — majority of signals agree
   - 3 = Solid bet — more positives than negatives
   - 2 = Lean — slight edge, proceed with caution
   - 1 = Risky — notable concerns found in research
   - 0 = NO BET — avoid, too many red flags

Return ONLY a valid JSON array. No markdown fences, no preamble, no explanation outside the JSON.

[{
  "game": "Team A vs Team B",
  "pick": "Team A -3.5 (-110)",
  "capper": "Capper name if mentioned, else Unknown",
  "unitRating": 0,
  "odds": "current odds string or null",
  "lineMovement": "e.g. Opened -2, now -3.5 — sharp action on favorite, or null",
  "publicBetting": "e.g. 65% public on Team A, or null",
  "sharpMoney": "e.g. 72% sharp money on Team B (fade public), or null",
  "injuryReport": "relevant injuries string or null",
  "analysis": "2-3 sentence plain-English reasoning for your rating",
  "redFlags": ["array of concern strings, or empty array"]
}]`;

    try {
      const response = await fetch("/.netlify/functions/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          tools: [{ type: "web_search_20250305", name: "web_search" }],
          system: systemPrompt,
          messages: [{ role: "user", content: `Today is ${sessionDate}. Analyze these picks and search for current data on each game:\n\n${rawPicks}` }]
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      const textBlock = data.content?.find(b => b.type === "text");
      if (!textBlock) throw new Error("No text response from AI");

      const clean = textBlock.text.replace(/```json|```/g, "").trim();
      const start = clean.indexOf("[");
      const end = clean.lastIndexOf("]") + 1;
      if (start === -1 || end === 0) throw new Error("Could not parse JSON from response");

      const parsed = JSON.parse(clean.slice(start, end));
      setPicks(parsed);
      setTab("results");
    } catch (err) {
      setError(`Analysis failed: ${err.message}. Check your Netlify function logs.`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [rawPicks, sessionDate]);

  const bettablePicks = picks.filter(p => p.unitRating > 0);
  const totalUnits = picks.reduce((s, p) => s + (p.unitRating || 0), 0);
  const totalDollars = totalUnits * unitSize;
  const bestPicks = picks.filter(p => p.unitRating >= 4);

  const navItems = [
    { id: "input", label: "INPUT" },
    { id: "results", label: picks.length > 0 ? `RESULTS (${picks.length})` : "RESULTS" },
    { id: "bankroll", label: "BANKROLL" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#050505", fontFamily: "'Courier New', monospace", color: "#fff" }}>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #111", padding: "18px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "#050505", zIndex: 10 }}>
        <div>
          <div style={{ fontSize: "20px", fontWeight: "900", letterSpacing: "4px", color: "#00ff88" }}>EDGE//FINDER</div>
          <div style={{ color: "#333", fontSize: "10px", letterSpacing: "2px", marginTop: "1px" }}>{sessionDate.toUpperCase()}</div>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          {navItems.map(({ id, label }) => (
            <button key={id} onClick={() => setTab(id)} style={{
              background: tab === id ? "#00ff88" : "transparent",
              color: tab === id ? "#000" : "#444",
              border: `1px solid ${tab === id ? "#00ff88" : "#1e1e1e"}`,
              padding: "6px 14px", borderRadius: "4px", cursor: "pointer",
              fontSize: "10px", fontFamily: "'Courier New', monospace",
              letterSpacing: "2px", fontWeight: "700",
              transition: "all 0.15s"
            }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "28px 20px" }}>

        {/* ── INPUT TAB ── */}
        {tab === "input" && (
          <div>
            <div style={{ color: "#333", fontSize: "10px", letterSpacing: "3px", marginBottom: "12px" }}>
              ▸ PASTE PICKS FROM WAGERTALK, YOUTUBE TRANSCRIPTS, OR ANY CAPPER SOURCE
            </div>
            <textarea
              value={rawPicks}
              onChange={e => { setRawPicks(e.target.value); setError(""); }}
              placeholder={`Paste raw pick text here...\n\nExample:\nMarco D'Angelo: West Virginia -3.5 (-109) vs Central Florida\nSenior Night on Friday. UCF comes in to avenge the earlier meeting but this is a brutal scheduling spot after back-to-back gut-wrenching losses...\n\nDrew Martin: Houston -12.5 (-110) vs Oklahoma State\n19-9 (68%) on all 4% sides this season. Tipping off on Saturday nationally televised on CBS...`}
              style={{
                width: "100%", minHeight: "300px", background: "#0a0a0a",
                border: "1px solid #1e1e1e", borderRadius: "8px", padding: "16px",
                color: "#bbb", fontSize: "13px", lineHeight: "1.8",
                fontFamily: "'Courier New', monospace", resize: "vertical",
                outline: "none", boxSizing: "border-box",
                transition: "border-color 0.2s"
              }}
              onFocus={e => e.target.style.borderColor = "#00ff8844"}
              onBlur={e => e.target.style.borderColor = "#1e1e1e"}
            />

            {error && (
              <div style={{ color: "#ff5555", background: "#160505", border: "1px solid #ff444433", borderRadius: "6px", padding: "12px 16px", marginTop: "12px", fontSize: "12px" }}>
                {error}
              </div>
            )}

            <button
              onClick={analyzePicks}
              disabled={loading}
              style={{
                width: "100%", marginTop: "14px", padding: "16px",
                background: loading ? "#111" : "#00ff88",
                color: loading ? "#444" : "#000",
                border: `1px solid ${loading ? "#222" : "#00ff88"}`,
                borderRadius: "8px", fontSize: "12px", fontWeight: "900",
                letterSpacing: "4px", cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "'Courier New', monospace", transition: "all 0.2s"
              }}
            >
              {loading ? "⟳  SEARCHING WEB · ANALYZING PICKS..." : "▶  ANALYZE ALL PICKS"}
            </button>

            {loading && (
              <div style={{ textAlign: "center", marginTop: "28px" }}>
                <div style={{ color: "#333", fontSize: "10px", letterSpacing: "2px", marginBottom: "12px" }}>
                  FETCHING ODDS · INJURIES · LINE MOVEMENT · SHARP DATA · REDDIT
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: "5px" }}>
                  {[0,1,2,3,4,5,6].map(i => (
                    <div key={i} style={{
                      width: "3px", height: "28px", background: "#00ff88",
                      borderRadius: "2px", opacity: 0.2,
                      animation: `bar 1.1s ease-in-out ${i * 0.12}s infinite alternate`
                    }} />
                  ))}
                </div>
                <style>{`@keyframes bar { to { opacity: 1; transform: scaleY(1.5); } }`}</style>
              </div>
            )}
          </div>
        )}

        {/* ── RESULTS TAB ── */}
        {tab === "results" && (
          <div>
            {picks.length === 0 ? (
              <div style={{ textAlign: "center", color: "#333", padding: "80px 0" }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>📋</div>
                <div style={{ letterSpacing: "3px", fontSize: "11px" }}>NO PICKS ANALYZED YET</div>
                <button onClick={() => setTab("input")} style={{ marginTop: "20px", background: "transparent", border: "1px solid #222", color: "#555", padding: "8px 20px", borderRadius: "4px", cursor: "pointer", fontFamily: "'Courier New', monospace", fontSize: "10px", letterSpacing: "2px" }}>
                  GO TO INPUT →
                </button>
              </div>
            ) : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", marginBottom: "24px" }}>
                  <SummaryBox label="TOTAL PICKS" value={picks.length} />
                  <SummaryBox label="BETS TO PLACE" value={bettablePicks.length} highlight />
                  <SummaryBox label="TOTAL UNITS" value={`${totalUnits}u`} />
                  <SummaryBox label="TOTAL AT RISK" value={`$${totalDollars}`} highlight />
                </div>

                {bestPicks.length > 0 && (
                  <div style={{ background: "#001a0e", border: "1px solid #00ff8833", borderRadius: "8px", padding: "14px 18px", marginBottom: "20px" }}>
                    <div style={{ color: "#00ff88", fontSize: "10px", letterSpacing: "3px", marginBottom: "10px" }}>⚡ TODAY'S TOP PLAYS</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {bestPicks.map((p, i) => (
                        <div key={i} style={{ background: "#002a15", color: "#00ff88", padding: "5px 14px", borderRadius: "4px", fontSize: "12px", fontWeight: "700", fontFamily: "'Courier New', monospace" }}>
                          {p.game} · {p.unitRating}u
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ color: "#222", fontSize: "10px", letterSpacing: "2px", marginBottom: "10px" }}>ALL PICKS · SORTED BY RATING ↓</div>

                {[...picks].sort((a, b) => b.unitRating - a.unitRating).map((pick, i) => (
                  <PickCard key={i} pick={pick} unitSize={unitSize} />
                ))}

                <button onClick={() => { setPicks([]); setRawPicks(""); setTab("input"); }} style={{
                  width: "100%", marginTop: "20px", padding: "12px",
                  background: "transparent", color: "#333",
                  border: "1px solid #1a1a1a", borderRadius: "6px",
                  fontSize: "10px", letterSpacing: "3px", cursor: "pointer",
                  fontFamily: "'Courier New', monospace"
                }}>
                  ↺ CLEAR & START NEW SESSION
                </button>
              </>
            )}
          </div>
        )}

        {/* ── BANKROLL TAB ── */}
        {tab === "bankroll" && (
          <div>
            <div style={{ color: "#333", fontSize: "10px", letterSpacing: "3px", marginBottom: "20px" }}>▸ BANKROLL MANAGEMENT</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "28px" }}>
              <div>
                <label style={{ color: "#444", fontSize: "10px", letterSpacing: "2px", display: "block", marginBottom: "8px" }}>BANKROLL ($)</label>
                <input
                  type="number"
                  value={bankroll}
                  onChange={e => setBankroll(Number(e.target.value))}
                  style={{
                    width: "100%", background: "#0a0a0a", border: "1px solid #222",
                    borderRadius: "6px", padding: "12px", color: "#fff",
                    fontSize: "22px", fontFamily: "'Courier New', monospace",
                    fontWeight: "900", outline: "none", boxSizing: "border-box"
                  }}
                />
              </div>
              <div>
                <label style={{ color: "#00ff8888", fontSize: "10px", letterSpacing: "2px", display: "block", marginBottom: "8px" }}>UNIT SIZE ($) — MANUAL OVERRIDE</label>
                <input
                  type="number"
                  value={unitSize}
                  onChange={e => setUnitSize(Number(e.target.value))}
                  style={{
                    width: "100%", background: "#0a0a0a", border: "1px solid #00ff8833",
                    borderRadius: "6px", padding: "12px", color: "#00ff88",
                    fontSize: "22px", fontFamily: "'Courier New', monospace",
                    fontWeight: "900", outline: "none", boxSizing: "border-box"
                  }}
                />
              </div>
            </div>

            <div style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", borderRadius: "8px", padding: "20px", marginBottom: "24px" }}>
              <div style={{ color: "#333", fontSize: "10px", letterSpacing: "3px", marginBottom: "8px" }}>AUTO-CALCULATED UNIT (0.9% OF BANKROLL)</div>
              <div style={{ fontSize: "40px", color: "#00ff88", fontWeight: "900" }}>${autoUnitSize}</div>
              <div style={{ color: "#333", fontSize: "11px", marginTop: "4px" }}>vs your manual ${unitSize}/unit</div>
            </div>

            <div style={{ color: "#333", fontSize: "10px", letterSpacing: "3px", marginBottom: "12px" }}>UNIT SCALE — WHAT YOU BET PER RATING</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "28px" }}>
              {[5,4,3,2,1].map(u => {
                const c = unitColors[u];
                return (
                  <div key={u} style={{ background: "#0a0a0a", border: `1px solid ${c.bg}33`, borderRadius: "6px", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <UnitBadge rating={u} />
                    <div style={{ textAlign: "right" }}>
                      <div style={{ color: c.bg, fontSize: "22px", fontWeight: "900" }}>${(u * unitSize)}</div>
                      <div style={{ color: "#333", fontSize: "10px" }}>{u} unit{u > 1 ? "s" : ""}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ background: "#001a0e", border: "1px solid #00ff8822", borderRadius: "8px", padding: "16px" }}>
              <div style={{ color: "#00ff88", fontSize: "10px", letterSpacing: "3px", marginBottom: "12px" }}>SEASON PERFORMANCE</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <Stat label="STARTING BANKROLL" value="$2,000.00" />
                <Stat label="NET P&L" value="−$153.50" />
                <Stat label="REMAINING" value="$1,846.50" />
                <Stat label="ROI" value="−7.7%" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
