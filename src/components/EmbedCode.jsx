import { useState } from "react";
import { useParams } from "react-router-dom";

const EmbedCode = () => {
  const [copied, setCopied] = useState(false);
  const { formId } = useParams();

  const embedCode = `<div id="form-widget"></div>
<script src="https://formwidget.app/widget.js"></script>
<script>
  window.renderFormWidget("${formId}", "#form-widget");
</script>`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!formId) {
    return (
      <div className="rounded-xl bg-white p-6 text-sm text-red-600 shadow">
        Invalid form ID. Please select a form to embed.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-[#051F20]">
          Embed Form
        </h1>
        <p className="text-sm text-[#235347]">
          Copy this code and paste it into your website to embed the form.
        </p>
      </div>

      {/* Embed Box */}
      <div className="rounded-2xl bg-[#0B2B26] p-5 text-[#DAF1DE] shadow-xl">
        <p className="mb-2 text-sm text-[#8EB69B]">
          Embed Code
        </p>

        <pre className="max-h-64 overflow-auto rounded-lg bg-[#051F20] p-4 text-xs leading-relaxed text-[#DAF1DE]">
          {embedCode}
        </pre>

        <div className="mt-4 flex justify-end relative">
          <button
            onClick={handleCopy}
            className="rounded-lg bg-[#235347] px-4 py-2 text-sm font-medium text-[#DAF1DE] transition hover:bg-[#163832]"
          >
            {copied ? "Copied!" : "Copy Code"}
          </button>

          {copied && (
            <span className="absolute -top-6 right-0 rounded bg-[#8EB69B] px-2 py-1 text-xs text-[#051F20] shadow-lg animate-fade">
              Copied to clipboard
            </span>
          )}
        </div>

      </div>

      {/* Info */}
      <div className="rounded-xl bg-white p-5 text-sm text-[#235347] shadow">
        <p className="font-medium text-[#051F20]">How it works</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Paste the code into your website’s HTML.</li>
          <li>The widget script loads your form dynamically.</li>
          <li>Responses will appear in your dashboard.</li>
        </ul>
      </div>
    </div>
  );
};

export default EmbedCode;