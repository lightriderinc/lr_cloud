// The "set your API key" commands shown in the API key panel, per platform.
// Kept identical to the entropy platform's src/lib/developers/snippets.ts,
// where they are tested. No imports.

export type Platform = "unix" | "powershell" | "python" | "colab";

export const PLATFORMS: { id: Platform; label: string }[] = [
  { id: "unix", label: "macOS / Linux" },
  { id: "powershell", label: "Windows PowerShell" },
  { id: "python", label: "Python" },
  { id: "colab", label: "Google Colab" },
];

export const KEY_PLACEHOLDER = "lr_live_YOUR_KEY";

/** One copyable block. `runIn` says exactly where it is meant to run. */
export type Snippet = {
  /** Short caption shown above the block. */
  label: string;
  code: string;
  runIn: "bash" | "zsh" | "bash-or-zsh" | "powershell" | "terminal" | "python-file" | "colab-cell";
};

/**
 * Colab Cell 2: the key as a Colab form field, the same pattern as the
 * Quantum quickstart notebook. Must match Cell 2 of
 * lr_quantum_platform/docs/notebooks/entropy-quickstart.ipynb exactly.
 */
const COLAB_KEY_CELL = `import os

#@markdown Paste your Light Rider API key below, then run this cell.
api_key = "" #@param {type:"string"}

api_key = api_key.strip()
if not api_key.startswith("lr_"):
    raise ValueError(
        "Expected a Light Rider API key beginning with 'lr_'. "
        "Create one at https://entropy.lightriderinc.com/settings/api-keys."
    )

os.environ["LR_API_KEY"] = api_key`;

/** Step "Set your API key". */
export function setKeySnippets(platform: Platform, key: string = KEY_PLACEHOLDER): Snippet[] {
  switch (platform) {
    case "unix":
      return [
        { label: "For this terminal", runIn: "bash-or-zsh", code: `export LR_API_KEY="${key}"` },
        { label: "Keep it (zsh, the macOS default)", runIn: "zsh", code: `echo 'export LR_API_KEY="${key}"' >> ~/.zshrc` },
        { label: "Keep it (bash)", runIn: "bash", code: `echo 'export LR_API_KEY="${key}"' >> ~/.bashrc` },
      ];
    case "powershell":
      return [
        { label: "For this window", runIn: "powershell", code: `$env:LR_API_KEY = "${key}"` },
        {
          label: "Keep it (new windows)",
          runIn: "powershell",
          code: `[Environment]::SetEnvironmentVariable("LR_API_KEY", "${key}", "User")`,
        },
      ];
    case "python":
      // The script in the next step asks for the key when LR_API_KEY isn't set.
      return [{ label: "Install (in a terminal)", runIn: "terminal", code: "pip install -U lightrider" }];
    case "colab":
      return [
        { label: "Cell 1: install", runIn: "colab-cell", code: "!pip install -q -U lightrider" },
        { label: "Cell 2: your API key", runIn: "colab-cell", code: COLAB_KEY_CELL },
      ];
  }
}
