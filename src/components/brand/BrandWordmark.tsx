import { BRAND } from "@/config/brand"

function splitBrand(name: string): [string, string] {
    const trimmed = name.trim()
    //  Wenn wir Leerzeichen haben
    const parts = trimmed.split(/\s+/)
    if (parts.length > 1) return [parts[0], parts.slice(1).join(" ")]

    //  CamelCase: BeeBlog => Bee | Blog
    const m = trimmed.match(/^([A-Z][a-z]+)(.*)$/)
    if (m) return [m[1], m[2]]

    // ansost erste drie buchstaben wird erste teil , wenn alles zussamen ist wie BeeBlog
    return [trimmed.slice(0, 3), trimmed.slice(3)]
}

export function BrandWordmark() {
    const [first, rest] = splitBrand(BRAND.name || "BeeBlog")
    return (
        <span className="text-lg font-semibold leading-none">
            <span className="brand-first">{first}</span>
            {rest && <span className="text-foreground">{rest}</span>}
        </span>
    )
}
