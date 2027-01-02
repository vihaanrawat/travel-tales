export function optimized(url, width = 800) {
  if (!url) return "";
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
}

//f_auto = automatically select appropriate image format
//q_auto = automatically optimizes img quality
//w_800 = resizes image to 800px width