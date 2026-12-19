export const packDocx = async (
  parts: ReadonlyMap<string, File>,
): Promise<Buffer> => {
  const zip = new Bun.Archive(Object.fromEntries(parts), {
    format: "zip",
    compress: "deflate",
    level: 9,
  });
  return Buffer.from(await zip.bytes());
};
