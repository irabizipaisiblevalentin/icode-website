export const INSTALL_COMMAND = "npm install -g @vln.codes__/icode";
export const LAUNCH_COMMAND = "icode";

export const NAV_LINKS = [
  { label: "Product", to: "/#product" },
  { label: "Features", to: "/#features" },
  { label: "Download", to: "/installation#download" },
  { label: "Installation", to: "/installation" },
  { label: "Docs", to: "/documentation" },
  { label: "Account", to: "/access" },
  { label: "Pricing", to: "/pricing" },
] as const;

export const OS_OPTIONS = [
  { id: "windows", label: "Windows", icon: "windows" },
  { id: "macos", label: "macOS", icon: "apple" },
  { id: "linux", label: "Linux", icon: "linux" },
] as const;

export type OsId = (typeof OS_OPTIONS)[number]["id"];

export const OS_DETAILS: Record<
  OsId,
  { shell: string; note: string; verifying: string[] }
> = {
  windows: {
    shell: "Command Prompt, PowerShell, or Windows Terminal",
    note: "If npm is not recognized, reopen your terminal after installing Node.js, or add the npm directory to your PATH.",
    verifying: ["npm --version", "icode --version"],
  },
  macos: {
    shell: "Terminal (macOS)",
    note: "macOS includes a terminal app. After installing Node.js, this command works in any shell, including zsh.",
    verifying: ["npm --version", "icode --version"],
  },
  linux: {
    shell: "Your distribution's terminal emulator",
    note: "Node.js via your package manager or the official installer. The icode command is made available globally.",
    verifying: ["npm --version", "icode --version"],
  },
};

export const FEATURES = [
  {
    icon: "sparkles",
    title: "AI-Powered Coding",
    body: "Bring an AI coding agent into your terminal to build, reason about, and improve your code where you already write it.",
  },
  {
    icon: "terminal",
    title: "Terminal First",
    body: "No separate web app to juggle. iCode AI runs inside the terminal you already use every day, keeping your flow intact.",
  },
  {
    icon: "zap",
    title: "Fast Installation",
    body: "A single global npm command and the iCode CLI is ready. No platform installer, no daemon, and no background services.",
  },
  {
    icon: "workflow",
    title: "Developer Workflow",
    body: "Designed around real software workflows: start a session, describe what you are building, and let iCode AI work with you.",
  },
  {
    icon: "seconds",
    title: "Modern Experience",
    body: "A polished, keyboard-driven interface built for developers who want tools that respect their time and attention.",
  },
  {
    icon: "globe",
    title: "Cross-Platform",
    body: "Runs on Windows, macOS, and Linux. One codebase, one command, the same experience wherever you develop.",
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Install",
    body: "Install the iCode CLI globally with a single npm command. Node.js is the only prerequisite.",
  },
  {
    step: "02",
    title: "Launch",
    body: "Run icode in any terminal. Your interactive iCode AI session opens instantly.",
  },
  {
    step: "03",
    title: "Build",
    body: "Describe what you are working on. iCode AI helps you build, debug, and refactor your project.",
  },
  {
    step: "04",
    title: "Ship",
    body: "Your work stays in your workflow. From first edit to shipped feature, iCode AI stays with you.",
  },
] as const;

export const PLANS = [
  {
    id: "trial_3w",
    name: "Free trial",
    price: "Free",
    period: "3 weeks",
    detail: "No card required — choose it inside the app",
  },
  {
    id: "week_500",
    name: "Weekly",
    price: "500 RWF",
    period: "7 days",
    detail: "Short-term access for one week",
  },
  {
    id: "month_2000",
    name: "Monthly",
    price: "2,000 RWF",
    period: "30 days",
    detail: "The best value for regular use",
  },
] as const;

export const ACCOUNT_FLOW = [
  { label: "Install iCode Desktop", caption: "Windows, macOS or Linux" },
  { label: "Create your account", caption: "Name, email, phone and password" },
  { label: "Choose a plan", caption: "Free 3 weeks, 500 RWF/week or 2,000 RWF/month" },
  { label: "Pay in the app", caption: "MoMo PIN prompt or NardoPay hosted checkout" },
  { label: "Get activated", caption: "Entitlement is linked to your account" },
  { label: "Use on another device", caption: "Sign in and iCode unlocks automatically" },
] as const;