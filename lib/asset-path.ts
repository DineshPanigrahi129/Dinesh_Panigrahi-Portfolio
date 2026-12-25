const BASE_PATH =
  process.env.NODE_ENV === "production"
    ? "/Dinesh_Panigrahi-Portfolio"
    : "";

export function assetPath(path: string): string {
  const cleanPath = path.startsWith("/")
    ? path
    : `/${path}`;

  return `${BASE_PATH}${cleanPath}`;
}