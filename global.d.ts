/**
 * Message Collapser Extension for SillyTavern
 * TypeScript type declarations
 *
 * @version 1.1.0
 * @note This file provides IDE hints only - it's not loaded at runtime.
 *       SillyTavern provides global types automatically in the extension context.
 */

// This module exports nothing at runtime
export {};

// No external imports needed - SillyTavern globals are available in extension context.
// If you need explicit type references, use triple-slash notation:
// /// <reference path="../../../../public/global.d.ts" />

declare global {
    /**
     * Extension configuration interface
     */
    interface MessageCollapserSettings {
        /** Enable/disable extension */
        enabled: boolean;
        /** Character threshold for collapse (100-5000) */
        threshold: number;
        /** Preview lines count (5-30) */
        previewLines: number;
    }

    /**
     * Extension metadata
     */
    interface MessageCollapserManifest {
        display_name: string;
        loading_order: number;
        requires: string[];
        optional: string[];
        js: string;
        css: string;
        author: string;
        version: string;
        homePage: string;
        auto_update: boolean;
        description: string;
        scope?: string;
        entrypoint?: string;
    }
}

// Extension exports
export const EXTENSION_NAME: string;
export const defaultSettings: MessageCollapserSettings;
