import type { ReactNode } from "react";
import { BrandMark, Mark } from "./ui";

type Conn = { name: string; logo: string; account?: string };
type ToolRow = { name: string; access: string; on: boolean };
type ClientAccess = { name: string; logo: string; read: boolean; write: boolean };

function Chrome({ url = "app.awwtomation.com", children, label }: { url?: string; children: ReactNode; label: string }) {
  return (
    <div className="app" role="img" aria-label={label}>
      <div className="app__bar" aria-hidden>
        <i />
        <i />
        <i />
        <span className="app__url">{url}</span>
      </div>
      <div aria-hidden>{children}</div>
    </div>
  );
}

const Sw = ({ on }: { on: boolean }) => <span className={`sw ${on ? "on" : ""}`} />;
const Access = ({ access, lang = "en" }: { access: string; lang?: "en" | "ja" }) => (
  <span className={`tag ${access === "read" ? "tag--r" : "tag--w"}`}>{access === "read" ? (lang === "ja" ? "読み取り" : "Read") : lang === "ja" ? "書き込み" : "Write"}</span>
);

/** The Awwtomation dashboard: connections on the left, one connection open on the right. */
export function AppFrame({ conns, active, tools, clients, view = "tools", label }: { conns: Conn[]; active: Conn; tools?: ToolRow[]; clients?: ClientAccess[]; view?: "tools" | "clients"; label: string }) {
  return (
    <Chrome label={label}>
      <div className="app__body">
        <div className="app__side">
          <div className="app__ws">
            <BrandMark size={26} /> Northfield Goods
          </div>
          <span className="app__nav on">Connections</span>
          <span className="app__nav">AI clients</span>
          <span className="app__nav">Usage log</span>
          <span className="app__nav">Settings</span>
          <p className="app__group">Connected</p>
          {conns.map((c) => (
            <span key={c.name + c.account} className={`app__conn ${c.name === active.name && c.account === active.account ? "on" : ""}`}>
              <Mark src={c.logo} size={24} />
              <span>{c.account ? `${c.name} · ${c.account}` : c.name}</span>
              <i />
            </span>
          ))}
        </div>
        <div className="app__main">
          <div className="app__title">
            <Mark src={active.logo} size={40} priority />
            <span>
              <strong>{active.name}</strong>
              <small>{active.account || "Connected with OAuth"}</small>
            </span>
            <span className="tag tag--r">Connected</span>
          </div>
          <div className="seg">
            <span className={view === "tools" ? "on" : ""}>Tools</span>
            <span className={view === "clients" ? "on" : ""}>AI clients</span>
            <span>Log</span>
          </div>
          {view === "tools" && tools && (
            <div className="tlist">
              {tools.map((t) => (
                <div key={t.name} className={`trow ${t.on ? "" : "trow--off"}`}>
                  <code>{t.name}</code>
                  <Access access={t.access} />
                  <Sw on={t.on} />
                </div>
              ))}
            </div>
          )}
          {view === "clients" && clients && (
            <div className="tlist">
              {clients.map((c) => (
                <div key={c.name} className="client-row">
                  <Mark src={c.logo} size={28} />
                  <strong>{c.name}</strong>
                  <span className="row">
                    <span className={`tag ${c.read ? "tag--r" : ""}`}>Read {c.read ? "on" : "off"}</span>
                    <span className={`tag ${c.write ? "tag--w" : ""}`}>Write {c.write ? "on" : "off"}</span>
                  </span>
                </div>
              ))}
            </div>
          )}
          <p className="note">Write tools stay off until you switch them on for a client.</p>
        </div>
      </div>
    </Chrome>
  );
}

/** A conversation in an AI client: the question and the Awwtomation tools it called. */
export function ChatPanel({ client = "Claude", clientLogo, ask, calls, reply, lang = "en" }: { client?: string; clientLogo: string; ask: string; calls: { logo: string; name: string; access: string }[]; reply?: string; lang?: "en" | "ja" }) {
  const ja = lang === "ja";
  return (
    <div className="chat" role="img" aria-label={ja ? `${client}がAwwtomationのツールで「${ask}」に答えている画面` : `${client} answering “${ask}” with Awwtomation tools`}>
      <div aria-hidden>
        <div className="chat__head">
          <Mark src={clientLogo} size={26} /> {client}
          <small>{ja ? "Awwtomation 接続済み" : "Awwtomation connected"}</small>
        </div>
        <div className="chat__body">
          <p className="bubble bubble--me">{ask}</p>
          <div className="calls">
            {calls.map((c) => (
              <div className="call" key={c.name}>
                <Mark src={c.logo} size={24} />
                <span>{c.name}</span>
                <Access access={c.access} lang={lang} />
              </div>
            ))}
          </div>
          {reply && <p className="bubble bubble--ai">{reply}</p>}
        </div>
        <div className="chat__input">
          {ja ? `${client}に質問する` : `Ask ${client} anything`}
          <b>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </b>
        </div>
      </div>
    </div>
  );
}

/** An AI client's connector settings with Awwtomation added and switched on. */
export function ClientWindow({ client, logo, tools, lang = "en" }: { client: string; logo: string; tools: Conn[]; lang?: "en" | "ja" }) {
  const ja = lang === "ja";
  return (
    <Chrome label={ja ? `Awwtomationを有効にした${client}のコネクタ設定` : `${client} connector settings with Awwtomation switched on`} url={`${client} · ${ja ? "設定" : "Settings"}`}>
      <div className="app__body">
        <div className="app__side">
          <div className="app__ws">
            <Mark src={logo} size={26} /> {client}
          </div>
          <span className="app__nav">{ja ? "一般" : "General"}</span>
          <span className="app__nav on">{ja ? "コネクタ" : "Connectors"}</span>
          <span className="app__nav">{ja ? "プライバシー" : "Privacy"}</span>
          <span className="app__nav">{ja ? "アカウント" : "Account"}</span>
        </div>
        <div className="app__main">
          <div className="app__title">
            <BrandMark size={40} />
            <span>
              <strong>Awwtomation</strong>
              <small className="mono">app.awwtomation.com/mcp</small>
            </span>
            <Sw on />
          </div>
          <div className="tlist">
            {tools.map((t) => (
              <div key={t.name} className="client-row">
                <Mark src={t.logo} size={28} />
                <strong>{t.name}</strong>
                <span className="row">
                  <span className="tag tag--r">{ja ? "読み取り" : "Read on"}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="note">{ja ? "カスタムコネクタ・OAuthでサインイン済み" : "Custom connector · signed in with OAuth"}</p>
        </div>
      </div>
    </Chrome>
  );
}

/** A sample conversation that plays when its slide is shown. */
export function PromptChat({ client = "Claude", clientLogo, ask, calls, reply, lang = "en", status }: {
  client?: string;
  clientLogo: string;
  ask: string;
  calls: { logo: string; name: string; access: string }[];
  reply: string;
  lang?: "en" | "ja";
  status?: string;
}) {
  return (
    <div className="chat chat--play">
      <div className="chat__head">
        <Mark src={clientLogo} size={26} /> {client}
        <small>{status ?? (lang === "ja" ? "Awwtomation 接続済み" : "Awwtomation connected")}</small>
      </div>
      <div className="chat__body">
        <p className="bubble bubble--me">{ask}</p>
        <div className="calls">
          {calls.map((c, i) => (
            <div className="call" key={`${c.name}-${i}`} style={{ ["--i" as string]: i }}>
              <Mark src={c.logo} size={24} />
              <span>{c.name}</span>
              <Access access={c.access} lang={lang} />
            </div>
          ))}
        </div>
        <p className="bubble bubble--ai" style={{ ["--i" as string]: calls.length }}>
          <span className="typing" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="bubble__text">{reply}</span>
        </p>
      </div>
    </div>
  );
}
