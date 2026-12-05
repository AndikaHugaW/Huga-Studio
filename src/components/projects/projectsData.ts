import { SHOWCASE_PROJECTS } from "@/constants/allProjects";

// The helix shows every project from /projects that has a real screenshot,
// in the same order as that page.
export const HELIX_PROJECTS = SHOWCASE_PROJECTS;

// Textures go through the Next image optimizer at 1200px: a 2560px screenshot
// would cost ~25 MB of GPU memory per card for no visible gain.
export const textureUrl = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1200&q=80`;
