export interface PackageItem {
  id: string;
  name: string;
  description: string;
  version: string;
  size: string;
  category: string;
  dependencies: string[];
}

export interface AppearanceConfig {
  theme: string;
  iconPack: string;
  font: string;
  wallpaper: string;
  terminalTheme: string;
  bootSplash: string;
}

export interface SystemConfig {
  hostname: string;
  username: string;
  timezone: string;
  language: string;
  firewall: boolean;
  ssh: boolean;
  secureBoot: boolean;
  encryption: boolean;
  swap: string;
}

export interface AdvancedConfig {
  docker: boolean;
  kubernetes: boolean;
  flatpak: boolean;
  snap: boolean;
  bashScript: string;
}

export interface DistroProject {
  id?: string;
  name: string;
  base: string;
  kernel: string;
  desktop: string;
  packages: string[];
  drivers: string[];
  appearance: AppearanceConfig;
  systemConfig: SystemConfig;
  advanced: AdvancedConfig;
  createdAt?: string;
}

export interface BuildRecord {
  id: string;
  projectName: string;
  base: string;
  desktop: string;
  status: "Building" | "Completed" | "Failed";
  size: string;
  duration: string;
  checksum: string;
  timestamp: string;
  downloadCount: number;
}

export interface DashboardStats {
  totalBuilds: number;
  storageUsed: string;
  totalDownloads: number;
  avgDuration: string;
  savedCount: number;
}
