import Script from "next/script";

const FORM_ID = "scxgEYzK5h66MDezbGny";

/** The GoHighLevel "Request an MCP integration" form, embedded by link. Submissions land as contacts in GoHighLevel. */
export function RequestForm() {
  return (
    <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
      <iframe
        src={`https://api.leadconnectorhq.com/widget/form/${FORM_ID}`}
        id={`inline-${FORM_ID}`}
        title="Request an MCP integration"
        loading="lazy"
        style={{ width: "100%", height: 560, border: 0, display: "block" }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-activation-type="alwaysActivated"
        data-deactivation-type="neverDeactivate"
        data-form-name="Request an MCP integration"
        data-height="560"
        data-layout-iframe-id={`inline-${FORM_ID}`}
        data-form-id={FORM_ID}
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
    </div>
  );
}
