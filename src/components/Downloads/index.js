import React, {useState} from 'react'
import clsx from 'clsx'
import Link from '@docusaurus/Link'
import downloads_list from '@site/src/data/downloads.json'
import CheckIcon from '@site/src/components/svgIcons/CheckIcon'
import CrossIcon from '@site/src/components/svgIcons/CrossIcon'
import styles from './index.module.css'

/** The products, one card each, on the introduction of the Downloads section. */
const PRODUCTS = [
    {
        name: 'Openflexo',
        to: '/docs/downloads/openflexo',
        logo: '/img/logo.png',
        text: 'The model federation infrastructure, in ready-to-run packages: Openflexo Designer, FreeModellingEditor, Headless, Maintainer and Server.',
    },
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
                            <img src={component.logo} alt="" />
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

function VersionTable({version}) {
    const packages = PACKAGES.map(p => version.packages.find(pck => pck.name === p.name))
    return (
        <div className={styles.tableWrapper}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th></th>
                        {PACKAGES.map(p => (
                            <th key={p.name}>
                                {p.name}
                                <p>{p.text}</p>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">Download</th>
                        {packages.map(pck => (
                            <td key={pck.name}>
                                {PLATFORMS.map(platform => (
                                    <a key={platform.key} href={pck.downloadUrl[platform.key]} className={styles.download}>{platform.label}</a>
                                ))}
                            </td>
                        ))}
                    </tr>
                    <ContentRows title="Modules" components={downloads_list.modules} packages={packages} field="modules" />
                    <ContentRows title="Technology adapters" components={downloads_list.technology_adapters} packages={packages} field="ta" />
                </tbody>
            </table>
        </div>
    )
}

/** What each package contains, for each version of downloads.json: one version open at a time. */
export function PackageVersions() {
    const [open, setOpen] = useState(downloads_list.versions.findIndex(version => version.expanded))
    return downloads_list.versions.map((version, index) => (
        <div key={version.version}>
            <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}
                className={clsx('alert alert--info', styles.version)}>
                <b>{version.version}</b>
                <span>{version.label}</span>
            </button>
            {open === index && <VersionTable version={version} />}
        </div>
    ))
}
