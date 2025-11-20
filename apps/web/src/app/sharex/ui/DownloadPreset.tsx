"use client";

export default function DownloadPreset({
  name,
  uploadUrl,
  headerName,
  headerValuePlaceholder,
}: {
  name: string;
  uploadUrl: string;
  headerName: string;
  headerValuePlaceholder: string;
}) {
  function handleDownload() {
    // ShareX custom uploader preset. Adjust paths if your API returns different keys.
    const preset = {
      Name: name,
      DestinationType: "ImageUploader",
      RequestType: "POST",
      RequestURL: uploadUrl,
      Body: "MultipartFormData",
      FileFormName: "file",
      Headers: {
        // user replaces this value in ShareX after importing
        [headerName]: headerValuePlaceholder,
      },
      // how ShareX reads the final URL from your JSON response
      URL: "$json:url$",
      DeletionURL: "$json:deleteUrl$",
    };

    const blob = new Blob([JSON.stringify(preset, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name.replace(/\s+/g, "-").toLowerCase()}-sharex.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex items-center justify-center rounded-lg bg-orange-500 px-4 py-2 text-sm text-white
                 shadow-[0_8px_30px_rgba(0,0,0,.25)] transition hover:bg-orange-400 active:scale-[.98]
                 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/50"
    >
      Download ShareX Preset
    </button>
  );
}
