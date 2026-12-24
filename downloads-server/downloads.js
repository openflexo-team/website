/*
 * Lists the builds of downloads.openflexo.org by reading the directory listings of the server itself
 * (Apache mod_autoindex, same origin). Nothing to update when a build is published: the page always
 * shows what is on the server.
 *
 * Layout of the server, written by the publication jobs:
 *   /<product directory>/<version>/<yyyy-MM-dd>/{Linux,Mac,Windows}/<files> (+ SHA256SUMS)
 *
 * One product is shown at a time, the one of the anchor (#formose), chosen in the menu; without an anchor, the introduction.
 *
 * To add a product, a featured version or a package, edit PRODUCTS below. `page` is its page on openflexo.org.
 */

'use strict'

const SITE = 'https://openflexo.org'

const PRODUCTS = [
    {
        id: 'openflexo',
        dir: 'openflexo',
        name: 'Openflexo',
        logo: SITE + '/img/logo.png',
        description: 'The model federation infrastructure: modules, technology adapters and the FML interpreter, ' +
            'in ready-to-run packages. Choose <b>Openflexo Designer</b> if you are not sure which package you need.',
        page: '/docs/downloads/openflexo',
        featured: [
            {version: '3.0-SNAPSHOT', kind: 'continuous',
                note: 'Development version 3.0. Each installer embeds its own Java runtime; the portable archives ' +
                    '(.tar.gz) need Java 17 or later. <a href="' + SITE + '/docs/downloads/openflexo/continuous-builds">How to install it</a>.'},
            {version: '2.99', kind: 'release',
                note: 'Latest stable release. Needs Java 8. <a href="' + SITE + '/docs/downloads/openflexo/install">How to install it</a>.'},
        ],
        // First match wins: "server" must come before nothing that also matches it.
        packages: [
            {name: 'Openflexo Designer', match: /designer/i, hint: 'Modules and the most common technology adapters'},
            {name: 'FreeModellingEditor', match: /freemodel/i, hint: 'The free modelling editor only'},
            {name: 'Openflexo Headless', match: /headless/i, hint: 'FML command-line interpreter, no graphical interface'},
            {name: 'Openflexo Maintainer', match: /maintainer/i, hint: 'Everything, for developers of the infrastructure'},
            {name: 'Openflexo Server', match: /server/i, hint: 'HTTP server exposing the infrastructure'},
        ],
    },
    {
        id: 'fml-vscode',
        dir: 'FML-VSCode',
        page: '/docs/downloads/fml-vscode',
        name: 'FML for VS Code',
        description: 'FML, the modelling language of Openflexo, in <a href="https://code.visualstudio.com/">VS Code</a>: ' +
            'diagnostics as you type (syntax errors, unresolved types, validation) and colouring, from the Openflexo FML language ' +
            'server embedded in the extension. Each technology adapter is an extension of its own. Needs Java 17 or later on the machine.',
        // A .vsix runs on every platform: the files are in the dated folder itself, shown in one "All platforms" column
        platformIndependent: true,
        featured: [
            {version: '3.0-SNAPSHOT', kind: 'continuous',
                note: 'Built after each build of the technology adapters. Install <b>FML (OpenFlexo)</b> first, then the adapters ' +
                    'your FML units use: in VS Code, Extensions view, menu <i>…</i> then <i>Install from VSIX…</i>, or ' +
                    '<code>code --install-extension &lt;file&gt;</code>. <a href="https://github.com/openflexo-team/openflexo-vscode">' +
                    'More about the extension</a>. The adapter bundles are for the language server in another editor: ' +
                    '<a href="https://github.com/openflexo-team/openflexo-core/tree/3.0/fml-lsp">fml-lsp</a>.'},
        ],
        packages: [
            {name: 'FML (OpenFlexo)', match: /^fml-language-/, hint: 'The extension, with the FML language server'},
            // adapters:begin (written by scripts/make-adapters.js of openflexo-vscode, from its adapters.json)
            {name: 'FML JSON', match: /^fml-json-/, hint: 'Technology adapter for JSON documents'},
            {name: 'FML CSV', match: /^fml-csv-/, hint: 'Technology adapter for CSV files'},
            {name: 'FML DocX', match: /^fml-docx-/, hint: 'Technology adapter for Word documents'},
            {name: 'FML OWL', match: /^fml-owl-/, hint: 'Technology adapter for OWL ontologies'},
            {name: 'FML B', match: /^fml-b-/, hint: 'Technology adapter for B machines'},
            {name: 'FML Diagram', match: /^fml-diagram-/, hint: 'Technology adapter for OpenFlexo diagrams'},
            {name: 'FML EMF', match: /^fml-emf-/, hint: 'Technology adapter for EMF models'},
            {name: 'FML Java', match: /^fml-java-/, hint: 'Technology adapter for Java sources'},
            {name: 'FML JDBC', match: /^fml-jdbc-/, hint: 'Technology adapter for relational databases'},
            {name: 'FML Kafka', match: /^fml-kafka-/, hint: 'Technology adapter for Kafka servers'},
            {name: 'FML Markdown', match: /^fml-markdown-/, hint: 'Technology adapter for Markdown documents'},
            {name: 'FML MCP', match: /^fml-mcp-/, hint: 'Technology adapter for MCP servers'},
            {name: 'FML ODT', match: /^fml-odt-/, hint: 'Technology adapter for OpenDocument texts'},
            {name: 'FML OPC UA', match: /^fml-opcua-/, hint: 'Technology adapter for OPC UA servers'},
            {name: 'FML OSLC', match: /^fml-oslc-/, hint: 'Technology adapter for OSLC services'},
            {name: 'FML PDF', match: /^fml-pdf-/, hint: 'Technology adapter for PDF documents'},
            {name: 'FML PPTX', match: /^fml-pptx-/, hint: 'Technology adapter for PowerPoint presentations'},
            {name: 'FML REST', match: /^fml-rest-/, hint: 'Technology adapter for REST services'},
            {name: 'FML Rhapsody', match: /^fml-rhapsody-/, hint: 'Technology adapter for Rhapsody projects'},
            {name: 'FML XLSX', match: /^fml-xlsx-/, hint: 'Technology adapter for Excel workbooks'},
            {name: 'FML XML', match: /^fml-xml-/, hint: 'Technology adapter for XML documents'},
            // adapters:end
            {name: 'Adapter bundles', match: /-lsp-bundle\.zip$/i, hint: 'The same adapters for the language server in another editor'},
        ],
    },
    {
        id: 'fml-eclipse',
        dir: 'FML-Eclipse',
        page: '/docs/downloads/fml-eclipse',
        name: 'FML for Eclipse',
        description: 'FML, the modelling language of Openflexo, in <a href="https://www.eclipse.org/downloads/">Eclipse</a> (2024-06 or later): ' +
            'an FML editor with diagnostics as you type, completion and colouring, from the Openflexo FML language server embedded in the ' +
            'plug-in. Each technology adapter is a feature of its own.',
        platformIndependent: true,
        featured: [
            {version: '3.0-SNAPSHOT', kind: 'continuous',
                note: 'In Eclipse, <i>Help › Install New Software… › Add…</i>, with the location ' +
                    '<code>https://downloads.openflexo.org/FML-Eclipse/3.0-SNAPSHOT/update-site/</code>. Check <b>FML (OpenFlexo)</b> and the ' +
                    'adapters your FML units use, and <b>uncheck <i>Contact all update sites during install</i></b>: otherwise Eclipse may ' +
                    'update parts of itself, and no longer start. Later versions come with <i>Help › Check for Updates</i>. The archive below is ' +
                    'the same site, to install without network. ' +
                    '<a href="https://github.com/openflexo-team/openflexo-eclipse">More about the plug-in</a>.'},
        ],
        packages: [
            {name: 'FML (OpenFlexo)', match: /^fml-eclipse-/, hint: 'The plug-in and all its technology adapters'},
        ],
    },
    {
        id: 'formose',
        dir: 'Formose',
        page: '/docs/downloads/formose',
        name: 'Formose',
        description: 'Formod, the requirements engineering tool of the <a href="' + SITE +
            '/docs/research/projects/formose">Formose project</a>, built on Openflexo, with its B technology adapter.',
        featured: [
            {version: '3.0-SNAPSHOT', kind: 'continuous',
                note: 'Built on Openflexo 3.0. Each installer embeds its own Java runtime; the portable archive ' +
                    '(.tar.gz) needs Java 17 or later.'},
        ],
        packages: [
            {name: 'Formod', match: /formo/i},
        ],
    },
    {
        id: 'pamela-editor',
        dir: 'PamelaEditor',
        page: '/docs/downloads/pamela-editor',
        name: 'PAMELA Editor',
        logo: SITE + '/img/components/pamela/pamela_logo64x64.png',
        description: 'A graphical editor for <a href="https://github.com/openflexo-team/pamela">PAMELA</a> models: it reads ' +
            'and edits the annotated Java interfaces of a model directly (browsers, inspectors, class diagrams, validation).',
        featured: [
            {version: '2.0-SNAPSHOT', kind: 'continuous',
                note: 'Development version 2.0. Each installer embeds its own Java runtime; the portable archive ' +
                    '(.tar.gz) needs Java 17 or later.'},
        ],
        packages: [
            {name: 'PAMELA Editor', match: /pamela/i},
        ],
    },
    {
        id: 'cta',
        dir: 'CTA',
        page: '/docs/downloads/cta',
        name: 'Cyber Threat Application',
        description: 'Prototype of the <a href="' + SITE + '/docs/research/projects/cta">Cyber Threat Application</a> ' +
            'research project, built on Openflexo 2.0. No longer maintained.',
        featured: [],
        packages: [],
    },
]

const PLATFORMS = [
    {dir: 'Windows', label: 'Windows', icon: SITE + '/img/downloads/os_windows.png'},
    {dir: 'Mac', label: 'macOS', icon: SITE + '/img/downloads/os_mac.png'},
    {dir: 'Linux', label: 'Linux', icon: SITE + '/img/downloads/os_linux.png'},
]

// The column of a product whose files are in the dated folder itself (platformIndependent)
const ALL_PLATFORMS = {dir: 'all', label: 'All platforms'}

const KIND_LABELS = {continuous: 'Continuous build', release: 'Release'}

// --- reading the server ---------------------------------------------------------------------------

const listings = new Map()

/** Entries of a directory listing: {name, href, dir, modified, size}. Cached per URL. */
function list(path) {
    if (!listings.has(path)) {
        const read = () => fetch(path, {cache: 'no-cache'}).then(response => {
            if (!response.ok) {
                throw new Error(`${path}: HTTP ${response.status}`)
            }
            return response.text()
        })
        // One retry: the page sends many requests at once, and a lost one would hide a whole build
        listings.set(path, read().catch(() => read()).then(parseListing))
    }
    return listings.get(path)
}

function parseListing(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html')
    const entries = []
    for (const row of doc.querySelectorAll('tr')) {
        const cells = row.querySelectorAll('td')
        const link = row.querySelector('td a')
        if (!link || cells.length < 4) {
            continue
        }
        const href = link.getAttribute('href')
        // Parent directory, sort links
        if (href.startsWith('/') || href.startsWith('?') || href.startsWith('..')) {
            continue
        }
        const dir = href.endsWith('/')
        entries.push({
            href,
            dir,
            name: decodeURIComponent(dir ? href.slice(0, -1) : href),
            modified: cells[2].textContent.trim(),
            size: cells[3].textContent.trim(),
        })
    }
    return entries
}

const isDate = name => /^\d{4}-\d{2}-\d{2}$/.test(name)

/** The dated builds of a version, most recent first. */
async function builds(product, version) {
    const entries = await list(`/${product.dir}/${version}/`)
    return entries.filter(e => e.dir && isDate(e.name)).map(e => e.name).sort().reverse()
}

/** The files of one build, per platform directory: {Linux: [...], Mac: [...], Windows: [...], other: [...]}. */
async function buildFiles(product, version, date) {
    const base = `/${product.dir}/${version}/${date}/`
    const top = await list(base)
    const result = {other: top.filter(e => !e.dir).map(e => ({...e, url: base + e.href}))}
    await Promise.all(PLATFORMS.map(async platform => {
        if (top.some(e => e.dir && e.name === platform.dir)) {
            const files = await list(base + platform.dir + '/')
            result[platform.dir] = files.filter(e => !e.dir).map(e => ({...e, url: base + platform.dir + '/' + e.href}))
        } else {
            result[platform.dir] = []
        }
    }))
    return result
}

// --- rendering ------------------------------------------------------------------------------------

function el(tag, attributes = {}, ...children) {
    const element = document.createElement(tag)
    for (const [key, value] of Object.entries(attributes)) {
        if (key === 'html') {
            element.innerHTML = value
        } else if (key === 'class') {
            element.className = value
        } else {
            element.setAttribute(key, value)
        }
    }
    for (const child of children) {
        if (child != null) {
            element.append(child)
        }
    }
    return element
}

function formatDate(date) {
    const [y, m, d] = date.split('-').map(Number)
    return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB',
        {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'})
}

/** What a file is, from its name, for the text of its link. */
function fileKind(name) {
    const lower = name.toLowerCase()
    if (lower.endsWith('.vsix')) return 'VS Code extension (.vsix)'
    if (lower.endsWith('-lsp-bundle.zip')) return name.replace(/-\d[^]*-lsp-bundle\.zip$/i, '') + ' bundle (.zip)'
    if (lower.endsWith('.exe')) return 'installer (.exe)'
    if (lower.endsWith('.msi')) return 'installer (.msi)'
    if (lower.endsWith('.dmg')) return 'disk image (.dmg)'
    if (lower.endsWith('.deb')) return 'Debian, Ubuntu (.deb)'
    if (lower.endsWith('.rpm')) return 'Fedora, RHEL (.rpm)'
    if (lower.includes('image') && lower.endsWith('.tar.gz')) return 'server image (.tar.gz)'
    if (lower.endsWith('.tar.gz')) return 'archive (.tar.gz)'
    if (lower.endsWith('.zip')) return 'archive (.zip)'
    return name
}

// Order of the files in a cell: installers first, portable archives last
const KIND_ORDER = ['.vsix', '.exe', '.msi', '.dmg', '.deb', '.rpm', '.zip', '.tar.gz']
const kindRank = name => {
    const index = KIND_ORDER.findIndex(ext => name.toLowerCase().endsWith(ext))
    return (index < 0 ? KIND_ORDER.length : index) + (name.toLowerCase().includes('image') ? 0.5 : 0)
}
const byKind = (a, b) => kindRank(a.name) - kindRank(b.name) || a.name.localeCompare(b.name)

function fileLink(file) {
    return el('a', {href: file.url, title: file.name, class: 'file'},
        fileKind(file.name), file.size && file.size !== '-' ? el('span', {class: 'size'}, file.size) : null)
}

function buildTable(product, files) {
    if (product.platformIndependent) {
        // The files of the dated folder itself fill one column instead of the list of other files
        files = {...files, [ALL_PLATFORMS.dir]: files.other, other: []}
    }
    const platforms = (product.platformIndependent ? [ALL_PLATFORMS] : PLATFORMS).filter(p => files[p.dir].length > 0)
    const rows = new Map(product.packages.map(p => [p, Object.fromEntries(platforms.map(pl => [pl.dir, []]))]))
    const unmatched = []
    const checksums = {}
    for (const platform of platforms) {
        for (const file of files[platform.dir]) {
            if (file.name === 'SHA256SUMS') {
                checksums[platform.dir] = file
                continue
            }
            const pkg = product.packages.find(p => p.match.test(file.name))
            if (pkg) {
                rows.get(pkg)[platform.dir].push(file)
            } else {
                unmatched.push({...file, platform: platform.label})
            }
        }
    }

    const table = el('table', {class: 'builds'})
    const head = el('tr', {}, el('th', {}, 'Package'))
    for (const platform of platforms) {
        head.append(el('th', {}, platform.icon ? el('img', {src: platform.icon, alt: '', class: 'os-icon'}) : null, platform.label))
    }
    table.append(el('thead', {}, head))
    const body = el('tbody')
    for (const [pkg, cells] of rows) {
        if (platforms.every(p => cells[p.dir].length === 0)) {
            continue
        }
        const row = el('tr', {}, el('td', {class: 'package'}, el('b', {}, pkg.name),
            pkg.hint ? el('div', {class: 'hint'}, pkg.hint) : null))
        for (const platform of platforms) {
            const cell = el('td')
            if (cells[platform.dir].length === 0) {
                cell.append(el('span', {class: 'none'}, '—'))
            }
            cells[platform.dir].sort(byKind).forEach(file => cell.append(fileLink(file)))
            row.append(cell)
        }
        body.append(row)
    }
    if (Object.keys(checksums).length > 0) {
        const row = el('tr', {class: 'checksums'}, el('td', {}, 'Checksums'))
        for (const platform of platforms) {
            row.append(el('td', {}, checksums[platform.dir]
                ? el('a', {href: checksums[platform.dir].url}, 'SHA256SUMS') : null))
        }
        body.append(row)
    }
    table.append(body)

    const wrapper = el('div', {class: 'table-wrapper'}, table)
    const others = [...unmatched, ...files.other]
    if (others.length > 0) {
        const list = el('ul', {class: 'other-files'})
        others.forEach(file => list.append(el('li', {},
            el('a', {href: file.url}, file.name), file.platform ? ` (${file.platform})` : null,
            file.size && file.size !== '-' ? el('span', {class: 'size'}, file.size) : null)))
        wrapper.append(el('p', {class: 'hint'}, 'Other files:'), list)
    }
    if (platforms.length === 0 && others.length === 0) {
        wrapper.append(el('p', {class: 'hint'}, 'This build directory is empty.'))
    }
    return wrapper
}

function earlierBuilds(product, version, dates) {
    if (dates.length === 0) {
        return null
    }
    const details = el('details', {class: 'earlier'},
        el('summary', {}, `Earlier builds (${dates.length})`))
    const list = el('ul', {class: 'dates'})
    dates.forEach(date => list.append(el('li', {}, el('a', {href: `/${product.dir}/${version}/${date}/`}, date))))
    details.append(list)
    return details
}

/** A version: its latest build in a table, then its earlier builds. */
async function renderVersion(product, version, container) {
    const loading = el('p', {class: 'hint'}, 'Reading the server…')
    container.append(loading)
    try {
        const dates = await builds(product, version)
        loading.remove()
        if (dates.length === 0) {
            // Not a dated build directory (for example the docker directory of Formose): its files as they are
            const entries = await list(`/${product.dir}/${version}/`)
            const list_ = el('ul', {class: 'other-files'})
            entries.forEach(e => list_.append(el('li', {}, el('a', {href: `/${product.dir}/${version}/${e.href}`}, e.name + (e.dir ? '/' : '')),
                e.size && e.size !== '-' ? el('span', {class: 'size'}, e.size) : null)))
            container.append(entries.length > 0 ? list_ : el('p', {class: 'hint'}, 'This directory is empty.'))
            return
        }
        const latest = dates[0]
        container.append(el('p', {class: 'build-date'},
            dates.length > 1 ? 'Latest build: ' : 'Build: ',
            el('a', {href: `/${product.dir}/${version}/${latest}/`}, formatDate(latest))))
        container.append(buildTable(product, await buildFiles(product, version, latest)))
        const earlier = earlierBuilds(product, version, dates.slice(1))
        if (earlier) {
            container.append(earlier)
        }
    } catch (error) {
        loading.remove()
        container.append(el('p', {class: 'alert'}, `Cannot read the server (${error.message}). Browse `,
            el('a', {href: `/${product.dir}/${version}/`}, 'the directory'), ' instead.'))
    }
}

/** The title of a product, its description and its featured versions. */
function renderFeatured(product, section) {
    const title = el('h2', {}, product.logo ? el('img', {src: product.logo, alt: '', class: 'product-logo'}) : null, product.name)
    section.append(title, el('p', {html: product.description}),
        el('p', {}, el('a', {href: SITE + product.page}, 'What it is and how to install it'), ' (openflexo.org)'))

    for (const featured of product.featured) {
        const card = el('div', {class: `card ${featured.kind}`},
            el('div', {class: 'band'}, product.logo ? el('img', {src: product.logo, alt: ''}) : null,
                el('h3', {}, product.name, ' ', featured.version),
                el('span', {class: `badge ${featured.kind}`}, KIND_LABELS[featured.kind])),
            featured.note ? el('p', {class: 'note', html: featured.note}) : null)
        section.append(card)
        renderVersion(product, featured.version, card)
    }
}

async function renderProduct(product, root) {
    const section = el('section', {class: 'product', id: product.id})
    root.append(section)
    renderFeatured(product, section)

    // Every other version of the server, most recent first, each opened on demand
    let others
    try {
        const entries = await list(`/${product.dir}/`)
        const featured = new Set(product.featured.map(f => f.version))
        others = entries.filter(e => e.dir && !featured.has(e.name)).sort((a, b) => b.modified.localeCompare(a.modified))
    } catch (error) {
        section.append(el('p', {class: 'alert'}, `Cannot read the server (${error.message}). Browse `,
            el('a', {href: `/${product.dir}/`}, 'the directory'), ' instead.'))
        return
    }
    if (others.length === 0) {
        return
    }
    const archive = el('div', {class: 'archive'},
        el('h3', {}, product.featured.length > 0 ? 'Older versions' : 'Versions'))
    for (const entry of others) {
        const details = el('details', {class: 'version'},
            el('summary', {}, el('b', {}, entry.name), el('span', {class: 'hint'}, ` last updated ${entry.modified.split(' ')[0]}`)))
        let loaded = false
        details.addEventListener('toggle', () => {
            if (details.open && !loaded) {
                loaded = true
                renderVersion(product, entry.name, details)
            }
        })
        archive.append(details)
    }
    section.append(archive)
}

/** The left menu: the introduction, then the products. */
function renderMenu() {
    const menu = document.getElementById('menu')
    menu.append(el('a', {href: '#'}, 'Introduction'))
    PRODUCTS.forEach(product => menu.append(el('a', {href: '#' + product.id}, product.name)))
}

/** The introduction: the featured versions of the first product, Openflexo, then the others as cards. */
function renderIntroduction() {
    const [main, ...others] = PRODUCTS
    const section = document.getElementById('main-product')
    renderFeatured(main, section)
    section.append(el('p', {}, el('a', {href: '#' + main.id}, `Older versions of ${main.name}`)))
    const cards = document.getElementById('cards')
    others.forEach(product => {
        const card = el('a', {href: '#' + product.id, class: 'product-card'},
            el('b', {}, product.logo ? el('img', {src: product.logo, alt: ''}) : null, product.name))
        const versions = product.featured.map(f => `${f.version} (${KIND_LABELS[f.kind].toLowerCase()})`)
        card.append(el('span', {class: 'hint'}, versions.length > 0 ? versions.join(', ') : 'Former versions only'))
        cards.append(card)
    })
}

/** Shows the product of the anchor, or the introduction. A product reads the server the first time it is shown. */
function showSelected() {
    const id = decodeURIComponent(location.hash.slice(1))
    const product = PRODUCTS.find(p => p.id === id)
    const root = document.getElementById('products')
    if (product && !document.getElementById(product.id)) {
        renderProduct(product, root)
    }
    const introduction = document.getElementById('introduction')
    introduction.hidden = Boolean(product)
    if (!product && !document.getElementById('cards').hasChildNodes()) {
        renderIntroduction()
    }
    for (const section of root.children) {
        section.hidden = section.id !== product?.id
    }
    for (const link of document.querySelectorAll('#menu a')) {
        if (link.getAttribute('href') === '#' + (product ? product.id : '')) {
            link.setAttribute('aria-current', 'page')
        } else {
            link.removeAttribute('aria-current')
        }
    }
    document.title = (product ? product.name + ' | ' : '') + 'Openflexo downloads'
    window.scrollTo(0, 0)
}

document.getElementById('year').textContent = new Date().getFullYear()
renderMenu()
window.addEventListener('hashchange', showSelected)
showSelected()
