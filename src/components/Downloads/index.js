import React, {useState} from 'react'
import clsx from 'clsx'
import Link from '@docusaurus/Link'
import downloads_list from '@site/src/data/downloads.json'
import CheckIcon from '@site/src/components/svgIcons/CheckIcon'
import CrossIcon from '@site/src/components/svgIcons/CrossIcon'
import styles from './index.module.css'

/** The products other than Openflexo, one tile each, on the introduction of the Downloads section. */
const PRODUCTS = [
    {
        name: 'FML for VS Code',
        to: '/docs/downloads/fml-vscode',
        text: 'Write FML in VS Code: diagnostics as you type, completion and colouring.',
    },
    {
        name: 'FML for Eclipse',
        to: '/docs/downloads/fml-eclipse',
        text: 'Write FML in Eclipse: diagnostics as you type, completion and colouring.',
    },
    {
        name: 'Formose',
        to: '/docs/downloads/formose',
        text: 'Formod, the requirements engineering tool of the Formose research project.',
    },
    {
        name: 'PAMELA Editor',
        to: '/docs/downloads/pamela-editor',
        logo: '/img/components/pamela/pamela_logo64x64.png',
        text: 'A graphical editor for PAMELA models, working directly on their annotated Java interfaces.',
    },
    {
        name: 'Cyber Threat Application',
        to: '/docs/downloads/cta',
        text: 'The prototype of the CTA research project. No longer maintained.',
    },
]

/** The banner of the introduction, in the style of the other pages of the site. Its text is a paragraph of the Markdown page. */
export function DownloadsBanner({title, children}) {
    return (
        <header className={styles.banner}>
            <h1>{title}</h1>
            <hr />
            {children}
        </header>
    )
}

export function ProductCards() {
    return (
        <div className={styles.cards}>
            {PRODUCTS.map(product => (
                <Link key={product.name} to={product.to} className={clsx('card', styles.card)}>
                    <span className={styles.cardTitle}>
                        {product.logo && <img src={product.logo} alt="" />}
                        {product.name}
                    </span>
                    <span>{product.text}</span>
                </Link>
            ))}
        </div>
    )
}

/** The columns of the table: the name of a package in downloads.json, and what it is for. */
const PACKAGES = [
    {name: 'FreeModellingEditor', text: 'Make concepts emerge from a simple drawing or from a PowerPoint slide.'},
    {name: 'Openflexo Designer', text: 'The modules and the technology adapters suited to most contexts.'},
    {name: 'Openflexo Headless', text: 'The FML command line, and the technology adapters suited to most contexts.'},
    {name: 'Openflexo Maintainer', text: 'Everything, for the developers of the infrastructure.'},
]
const PLATFORMS = [
    {key: 'windows', label: 'Windows'},
    {key: 'mac', label: 'macOS'},
    {key: 'linux', label: 'Linux'},
]

function ContentRows({title, components, packages, field}) {
    return (
        <>
            <tr>
                <th colSpan={packages.length + 1} className={styles.group}>{title}</th>
            </tr>
            {components.map(component => (
                <tr key={component.name}>
                    <th scope="row">
                        <span className={styles.component}>
                            {component.logo ? <img src={component.logo} alt="" /> : <span className={styles.noLogo} />}
                            {component.name}
                        </span>
                    </th>
                    {packages.map(pck => (
                        <td key={pck.name}>{(pck[field] || []).includes(component.name) ? <CheckIcon /> : <CrossIcon />}</td>
                    ))}
                </tr>
            ))}
        </>
    )
}

/** The packages of a version as columns: their card, their downloads and, when `contents` is set, what they contain. */
function VersionTable({version, contents = true}) {
    const packages = PACKAGES.map(p => version.packages.find(pck => pck.name === p.name))
    return (
        <div className={styles.tableWrapper}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th></th>
                        {PACKAGES.map(p => (
                            <th key={p.name}>
                                <div className={styles.package}>
                                    <b>{p.name}</b>
                                    <p>{p.text}</p>
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row" className={styles.rowTitle}>Download</th>
                        {packages.map(pck => (
                            <td key={pck.name}>
                                {pck.latestBuild && (
                                    <a href={pck.latestBuild} className={styles.download} aria-label={`${pck.name}, latest build`}>Latest build</a>
                                )}
                                {pck.downloadUrl && PLATFORMS.map(platform => (
                                    <a key={platform.key} href={pck.downloadUrl[platform.key]} className={styles.download}
                                        aria-label={`${pck.name} for ${platform.label}`}>{platform.label}</a>
                                ))}
                            </td>
                        ))}
                    </tr>
                    {contents && (
                        <>
                            <ContentRows title="Modules" components={downloads_list.modules} packages={packages} field="modules" />
                            <ContentRows title="Technology adapters" components={downloads_list.technology_adapters} packages={packages} field="ta" />
                        </>
                    )}
                </tbody>
            </table>
        </div>
    )
}

/** Openflexo in the introduction: the packages of the current release, what they contain on demand, and the continuous builds. */
export function MainDistribution() {
    const [contents, setContents] = useState(false)
    const version = downloads_list.versions.find(v => v.expanded)
    const snapshot = downloads_list.versions.flatMap(v => v.packages).find(pck => pck.latestBuild)
    return (
        <section className={styles.main}>
            <div className={styles.mainBand}>
                <img src="/img/logo.png" alt="" />
                <div>
                    <h2>Openflexo {version.version.replace('Infrastructure version ', '')}</h2>
                    <span>{version.label}</span>
                </div>
            </div>
            <p>
                The model federation infrastructure, in ready-to-run packages. If you are not sure which one to pick, choose{' '}
                <b>Openflexo Designer</b>. This version needs <b>Java 8</b>:{' '}
                <Link to="/docs/downloads/openflexo/install">how to install it</Link>.
            </p>
            <VersionTable version={version} contents={contents} />
            <div className={styles.actions}>
                <button type="button" className="button button--primary" aria-expanded={contents} onClick={() => setContents(!contents)}>
                    {contents ? 'Hide the contents of the packages' : 'Compare the contents of the packages'}
                </button>
                <Link className="button button--outline button--primary" to="/docs/downloads/openflexo/continuous-builds">Continuous builds of 3.0</Link>
                <Link className="button button--outline button--primary" to="/docs/downloads/openflexo/packages">Other versions</Link>
                <Link className="button button--outline button--primary" to="/docs/downloads/openflexo">More about Openflexo</Link>
            </div>
            <a href={snapshot.latestBuild} className={clsx(styles.mainBand, styles.snapshotBand)}>
                <img src="/img/logo.png" alt="" />
                <div>
                    <h2>Openflexo 3.0-SNAPSHOT</h2>
                    <span>Latest continuous build of the next version. Not a release</span>
                </div>
                <span className="button button--primary">Get the latest build</span>
            </a>
        </section>
    )
}

/** What each package contains, for each version of downloads.json: one version open at a time. */
export function PackageVersions() {
    const [open, setOpen] = useState(downloads_list.versions.findIndex(version => version.expanded))
    return downloads_list.versions.map((version, index) => (
        <div key={version.version}>
            <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}
                className={clsx(styles.version, open === index && styles.versionOpen)}>
                <b>{version.version}</b>
                <span>{version.label}</span>
            </button>
            {open === index && <VersionTable version={version} />}
        </div>
    ))
}
