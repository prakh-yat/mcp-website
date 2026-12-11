import Script from "next/script";

/** A GoHighLevel form embedded by link. Submissions land as contacts in GoHighLevel. */
function GhlForm({ formId, name, height }: { formId: string; name: string; height: number }) {
  return (
    <div className="panel" style={{ padding: 0, overflow: "hidden" }}>
      <iframe
        src={`https://api.leadconnectorhq.com/widget/form/${formId}`}
        id={`inline-${formId}`}
        title={name}
        loading="lazy"
        style={{ width: "100%", height, border: 0, display: "block" }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-activation-type="alwaysActivated"
        data-deactivation-type="neverDeactivate"
        data-form-name={name}
        data-height={String(height)}
        data-layout-iframe-id={`inline-${formId}`}
        data-form-id={formId}
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="lazyOnload" />
    </div>
  );
}

/** The "Request an MCP integration" form on /request-integration/. */
export function RequestForm() {
  return <GhlForm formId="scxgEYzK5h66MDezbGny" name="Request an MCP integration" height={560} />;
}

/** The "Awwtomation | Contact" form on /contact/: name, email, company and message. */
export function ContactForm() {
  return <GhlForm formId="UNid0Pe9xCJSLEKP0poh" name="Contact Awwtomation" height={560} />;
}
