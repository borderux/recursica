import type { ReactNode } from "react";

/**
 * Props for the Recursica Toast notification component.
 *
 * Forge mapping (names in `recursica_ui-kit.json` / `--recursica_ui-kit_components_<contract>_*`):
 * - Contract `toast`. Axis `styles` ← `variant` (default, success, error).
 */
export interface RecursicaToastProps {
  /**
   * Visual semantic variant styles
   *
   * Forge axis `styles`.
   */
  variant?: "default" | "error" | "success" | (string & {});
  /** Forced disabled loading state property */
  loading?: false;
  /**
   * Rendered after the message, before the close button. Typically a small button.
   *
   * Layout: `[icon] message [action] [close]`, with the Toast's `spacing` token between
   * items. The action takes the layer's `button` color (`colors.<layer>.button`).
   */
  action?: ReactNode;
}
