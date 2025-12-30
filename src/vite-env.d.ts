/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_REACT_APP_BASE_URL: string
    readonly VITE_REACT_APP_MATERIAL_DESIGN_LIGHT_CSS: string
    readonly VITE_REACT_APP_MATERIAL_DESIGN_DARK_CSS: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}