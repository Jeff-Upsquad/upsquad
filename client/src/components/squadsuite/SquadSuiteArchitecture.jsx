'use client'

import { useEffect, useRef, useState } from 'react'
import './squadsuite-architecture.css'

const COPY = {
  simple: {
    intro: 'Choose the apps your business needs. Let them share approved information, with SquadBooks keeping the financial record.',
    account: ['Your business account', 'Choose your apps and who can use them'],
    mainApps: [
      ['Squad Hub', 'Messages, projects and tasks'],
      ['Squad Bots', 'Automations that follow your rules'],
    ],
    booksApps: [
      ['Attendance', 'Track hours and shifts'],
      ['Payroll', 'Calculate pay and send approved costs to SquadBooks'],
      ['Inventory', 'Track stock and send approved cost changes to SquadBooks'],
    ],
    books: ['SquadBooks', 'One place for your financial records'],
    map: 'System map',
    installs: 'Enable apps and assign access',
    providers: ['Standard, industry or custom modules', 'Choose a SquadBooks workflow for invoicing or purchase bills.'],
    audit: [
      ['Account and app activity', 'Access, changes and approvals'],
      ['Separate audit service', 'Record who did what, where and when'],
      ['Protected history', 'Records are locked during retention and searchable by authorized reviewers'],
    ],
    connector: 'Main apps share approved information',
    booksGroup: 'Apps and modules under SquadBooks',
    access: [
      ['Who can do what?', 'Choose who can see, edit or approve each kind of record. For example, one team can review invoices without seeing payroll.'],
      ['What happened and when?', 'Keep a separate record of who opened, changed or exported information, when it happened and where the request came from. Authorized reviewers can search it.'],
      ['Whose data is it?', 'Each request stays within the right business account. The same boundary applies to files and work the apps do in the background.'],
    ],
  },
  developer: {
    intro: 'A shared tenant directory governs app installations and scoped grants. Product services exchange authorized requests while SquadBooks owns canonical accounting records.',
    account: ['Suite tenant', 'Identity mappings, entitlements and role grants'],
    mainApps: [
      ['Squad Hub', 'Workspace-scoped collaboration'],
      ['Squad Bots', 'Scoped workload identities and API tools'],
    ],
    booksApps: [
      ['Attendance', 'Time records and configurable attendance workflows'],
      ['Payroll', 'Pay runs and approved journal requests'],
      ['Inventory', 'Stock movements and valuation adjustment requests'],
    ],
    books: ['SquadBooks', 'Company-scoped ledger and posting rules'],
    map: 'System map',
    installs: 'Resolve installation and tenant scope',
    providers: ['Versioned module providers', 'Books resolves each capability: tenant override, industry default, then standard.'],
    audit: [
      ['Platform and product services', 'Protected reads, mutations and authorization decisions'],
      ['Independent audit ingestion', 'Durable acceptance and idempotent ingestion'],
      ['Immutable archive and query index', 'Retention lock with tenant-scoped searches and exports'],
    ],
    connector: 'Main apps integrate via scoped, versioned APIs',
    booksGroup: 'SquadBooks supporting apps and module providers',
    access: [
      ['Scoped authorization', 'The destination checks app entitlement and active tenant, company, team, resource and action grants. Delegated bots require both bot and user grants.'],
      ['Independent audit evidence', 'Protected access and mutations emit actor, target, source, time and outcome. A separate immutable archive backs a rebuildable, tenant-scoped query index.'],
      ['Tenant isolation', 'Separate product databases use tenant-scoped runtime roles, row-level security and tenant-aware constraints. Storage, queues and caches carry the verified tenant scope.'],
    ],
  },
}

const FLOWS = {
  invoice: {
    labels: ['Invoicing', 'Invoice providers'],
    simple: [
      ['Pick an invoice workflow', 'Use the standard flow, one for your industry, or a custom version.'],
      ['Prepare the invoice', 'A shop can start from a sale. A tech team can start from a project milestone.'],
      ['Keep one set of books', 'SquadBooks checks the invoice and keeps the financial record.'],
    ],
    developer: [
      ['Resolve the active provider', 'Tenant override takes precedence over the industry default and standard provider.'],
      ['Submit a canonical command', 'The pinned provider version adds its workflow and calls the Books invoice API.'],
      ['Apply accounting rules', 'Books owns numbering, tax, approvals and ledger posting.'],
    ],
  },
  purchases: {
    labels: ['Purchase bills', 'Purchase providers'],
    simple: [
      ['Choose how to handle bills', 'Use the standard workflow or one tailored to your business.'],
      ['Check the supplier bill', 'A manufacturer can check the bill against what it ordered and received.'],
      ['Record what you owe', 'SquadBooks keeps the approved bill in your accounts.'],
    ],
    developer: [
      ['Resolve the purchase provider', 'Select the active standard, industry or tenant-specific implementation.'],
      ['Validate the workflow', 'The provider matches the bill to a purchase order and goods receipt where required.'],
      ['Submit the canonical bill', 'Books enforces approvals, period rules and posting.'],
    ],
  },
  payroll: {
    labels: ['Payroll', 'Payroll posting'],
    simple: [
      ['Collect hours', 'Attendance tracks shifts and work time using the rules your business needs.'],
      ['Approve the pay run', 'Payroll works out pay and a reviewer approves it.'],
      ['Record the totals', 'SquadBooks records the approved payroll costs.'],
    ],
    developer: [
      ['Read approved time records', 'Payroll reads scoped attendance data and calculates the pay run.'],
      ['Submit a posting request', 'The approved run sends company, period and journal lines with an idempotency key.'],
      ['Post and reconcile', 'Books validates and posts the journal, then returns the posting reference.'],
    ],
  },
  inventory: {
    labels: ['Inventory', 'Inventory valuation'],
    simple: [
      ['Track stock', 'Use the stock workflow that fits your shop or warehouse.'],
      ['Review cost changes', 'Inventory works out how stock movements change costs.'],
      ['Update the accounts', 'SquadBooks records approved changes to the value of stock.'],
    ],
    developer: [
      ['Record stock movements', 'The active inventory provider captures receipts, issues or production movements.'],
      ['Request a valuation adjustment', 'Inventory submits approved cost entries for the mapped Books company.'],
      ['Post and reconcile', 'Books checks the period and accounts and returns the journal reference.'],
    ],
  },
  bot: {
    labels: ['Bot actions', 'Delegated bot calls'],
    simple: [
      ['Ask for an invoice status', 'A team member starts an automation in Squad Bots.'],
      ['Check who has access', 'The bot and the person running it both need permission.'],
      ['Return the status', 'SquadBooks shares the allowed detail and records the access.'],
    ],
    developer: [
      ['Invoke a scoped API tool', 'A bot run calls the invoice status endpoint with a delegated workload identity.'],
      ['Authorize at the destination', 'Books intersects live bot and user grants and binds the target to its tenant and company.'],
      ['Return an audited response', 'The endpoint returns permitted fields and logs the actor, run and resource.'],
    ],
  },
}

function MapNode({ content, className = '' }) {
  return (
    <div className={`sq-arch-node ${className}`}>
      <h4>{content[0]}</h4>
      <p>{content[1]}</p>
    </div>
  )
}

export default function SquadSuiteArchitecture() {
  const [mode, setMode] = useState('simple')
  const [flow, setFlow] = useState('invoice')
  const [mapVisible, setMapVisible] = useState(false)
  const [flowVisible, setFlowVisible] = useState(false)
  const mapRef = useRef(null)
  const flowRef = useRef(null)
  const copy = COPY[mode]
  const labelIndex = mode === 'simple' ? 0 : 1

  useEffect(() => {
    const map = mapRef.current
    const workflow = flowRef.current
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        if (entry.target === map) setMapVisible(true)
        if (entry.target === workflow) setFlowVisible(true)
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.2 })

    observer.observe(map)
    observer.observe(workflow)
    return () => observer.disconnect()
  }, [])

  return (
    <main className="sq-arch" aria-labelledby="sq-arch-title">
      <div className="sq-arch-wrap">
        <div className="sq-arch-header">
          <div>
            <p className="sq-arch-kicker">Planned architecture</p>
            <h1 id="sq-arch-title">SquadSuite architecture</h1>
          </div>
          <div className="sq-arch-switch" role="group" aria-label="Explanation level">
            <button type="button" aria-pressed={mode === 'simple'} onClick={() => setMode('simple')}>
              Plain English
            </button>
            <button type="button" aria-pressed={mode === 'developer'} onClick={() => setMode('developer')}>
              Developer
            </button>
          </div>
        </div>

        <p className="sq-arch-intro" aria-live="polite">{copy.intro}</p>

        <nav className="sq-arch-nav" aria-label="On this page">
          <a href="#system-map">System map</a>
          <a href="#data-flows">Data flows</a>
          <a href="#security">Security controls</a>
        </nav>

        <div id="system-map" ref={mapRef} className={`sq-arch-map${mapVisible ? ' sq-arch-trace' : ''}`} aria-labelledby="sq-arch-map-title">
          <h2 id="sq-arch-map-title">{copy.map}</h2>
          <MapNode content={copy.account} className="sq-arch-account" />
          <p className="sq-arch-edge-label">{copy.installs}</p>
          <div className="sq-arch-stem" aria-hidden="true" />
          <div className="sq-arch-apps">
            <MapNode content={copy.mainApps[0]} />
            <MapNode content={copy.books} className="sq-arch-books" />
            <MapNode content={copy.mainApps[1]} />
          </div>
          <div className="sq-arch-stem sq-arch-down" aria-hidden="true" />
          <div className="sq-arch-books-group" aria-labelledby="sq-arch-books-title">
            <h3 id="sq-arch-books-title">{copy.booksGroup}</h3>
            <div className="sq-arch-books-group-apps">
              {copy.booksApps.map((app) => <MapNode key={app[0]} content={app} />)}
              <MapNode content={copy.providers} className="sq-arch-provider" />
            </div>
          </div>
          <p className="sq-arch-connector">{copy.connector}</p>
          <div className="sq-arch-audit" aria-labelledby="sq-arch-audit-title">
            <h3 id="sq-arch-audit-title">Audit trail</h3>
            <div className="sq-arch-audit-chain">
              {copy.audit.map((node) => <MapNode key={node[0]} content={node} />)}
            </div>
          </div>
        </div>

        <section className="sq-arch-workflows" id="data-flows" aria-labelledby="sq-arch-flow-title">
          <div className="sq-arch-workflow-header">
            <h2 id="sq-arch-flow-title">Data flows</h2>
            <div className="sq-arch-examples" role="group" aria-label="Example workflow">
              {Object.entries(FLOWS).map(([id, example]) => (
                <button type="button" key={id} aria-pressed={flow === id} onClick={() => setFlow(id)}>
                  {example.labels[labelIndex]}
                </button>
              ))}
            </div>
          </div>
          <div ref={flowRef} aria-live="polite" aria-atomic="true">
            <ol className={`sq-arch-flow${flowVisible ? ' sq-arch-play' : ''}`} key={`${flow}-${mode}`}>
              {FLOWS[flow][mode].map(([title, description], index) => (
                <li key={title} style={{ '--sq-arch-step': index }}>
                  <span className="sq-arch-step" aria-hidden="true">{index + 1}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sq-arch-security" id="security" aria-labelledby="sq-arch-security-title">
          <h2 id="sq-arch-security-title">{mode === 'simple' ? 'How business data is protected' : 'Security and audit controls'}</h2>
          <div>
            {copy.access.map(([title, description]) => (
              <div key={title}>
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
