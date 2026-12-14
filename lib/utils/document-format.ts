// Browsers and storage gateways often report generic or missing content types.
export function documentFormat(name = "", mediaType = "") {
  const type = mediaType.split(";")[0].trim().toLowerCase();
  if (type === "application/pdf" || /\.pdf$/i.test(name)) return "pdf";
  if (
    /\.docx?$/i.test(name) ||
    type === "application/msword" ||
    type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  )
    return "docx";
  return null;
}
