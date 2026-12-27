import { useEffect, useState } from "react"
import { NavLink } from "react-router-dom"

import { useAuth } from "../context/AuthContext"
import { supabase } from "../lib/supabase"

const dashboardCards = [
  {
    title: "Users",
    key: "profiles",
    description: "People who can access the platform and their assigned roles.",
  },
  {
    title: "Projects",
    key: "projects",
    description: "Reference projects, delivery records, and portfolio items.",
  },
  {
    title: "Documents",
    key: "documents",
    description: "Public and admin-managed company files stored in Supabase.",
  },
  {
    title: "Clients",
    key: "clients",
    description: "Client profiles, categories, sectors, and supporting metadata.",
  },
]

const quickActions = [
  {
    title: "Upload Files",
    description: "Open the documents manager to upload PDFs, images, videos, and branded files.",
    action: "Open Documents",
    to: "/documents",
  },
  {
    title: "Manage Documents",
    description: "Review public files, remove outdated materials, and keep downloads organized.",
    action: "Review Library",
    to: "/documents",
  },
  {
    title: "Manage Projects",
    description: "Prepare project records, portfolio summaries, and reference tables for the public site.",
    action: "View Projects",
    to: "/projects",
  },
  {
    title: "Manage Clients",
    description: "Keep client-facing information ready for future CRM-style sections and institutional pages.",
    action: "Plan Next Step",
    to: "/contact",
  },
]

export default function AdminDashboard() {
  const { fullName, profile, session, isConfigured } = useAuth()

  const [counts, setCounts] = useState({
    profiles: 0,
    projects: 0,
    documents: 0,
    clients: 0,
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isConfigured || !supabase) return

    const getCount = async (table) => {
      const { count, error } = await supabase
        .from(table)
        .select("*", { count: "exact", head: true })

      if (error) {
        console.warn(`Table '${table}' not ready yet`)
        return 0
      }

      return count || 0
    }

    const loadCounts = async () => {
      setLoading(true)

      const [profiles, projects, documents, clients] = await Promise.all([
        getCount("profiles"),
        getCount("projects"),
        getCount("documents"),
        getCount("clients"),
      ])

      setCounts({
        profiles,
        projects,
        documents,
        clients,
      })

      setLoading(false)
    }

    loadCounts()
  }, [isConfigured])

  return (
    <div className="section section--paper">
      <div className="page-shell">
        <section className="section-heading">
          <p className="eyebrow">Admin Dashboard</p>
          <h1 className="section-title">
            Professional control center for website content and company records
          </h1>
          <p className="section-lead">
            Signed in as <strong>{session?.user?.email}</strong>. Use this area to manage
            documents, prepare project content, and expand the TDS platform with a clean
            admin workflow.
          </p>
        </section>

        <section className="card admin-summary">
          <h2 className="subsection-title">Dashboard Overview</h2>

          <div className="facts-grid facts-grid--admin">
            <article className="fact-card">
              <span>Administrator</span>
              <strong>{fullName || "Admin User"}</strong>
            </article>

            <article className="fact-card">
              <span>Role</span>
              <strong>{profile?.role || "Admin"}</strong>
            </article>

            <article className="fact-card">
              <span>Email</span>
              <strong>{session?.user?.email}</strong>
            </article>

            <article className="fact-card">
              <span>Platform</span>
              <strong>React + Supabase</strong>
            </article>
          </div>
        </section>

        <section className="icon-grid admin-grid">
          {dashboardCards.map((card) => (
            <article className="icon-card" key={card.key}>
              <span className="icon-card__badge">
                {loading ? "..." : counts[card.key]}
              </span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </section>

        <section className="two-column-panel admin-panels">
          <article className="card">
            <h2 className="subsection-title">System Status</h2>
            <ul className="plain-list">
              <li>Authentication: Active</li>
              <li>Database: Connected</li>
              <li>Storage: Ready</li>
              <li>Admin access: Enabled</li>
            </ul>
          </article>

          <article className="card">
            <h2 className="subsection-title">Admin Priorities</h2>
            <ul className="plain-list">
              <li>Upload documents such as profiles, forms, videos, and branded stationery.</li>
              <li>Build project records for your public portfolio and proposal support.</li>
              <li>Add client information when you are ready for a stronger company presentation.</li>
              <li>Assign admin roles carefully so only trusted users can manage files.</li>
            </ul>
          </article>
        </section>

        <section className="section-heading section-heading--compact">
          <p className="eyebrow">Quick Actions</p>
          <h2 className="subsection-title">Work areas for daily admin tasks</h2>
        </section>

        <section className="icon-grid admin-grid">
          {quickActions.map((item) => (
            <article className="icon-card" key={item.title}>
              <span className="icon-card__badge">→</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <NavLink className="inline-link" to={item.to}>
                {item.action}
              </NavLink>
            </article>
          ))}
        </section>

        <section className="card">
          <h2 className="subsection-title">Team Access Note</h2>
          <p className="body-copy">
            Public visitors only see the main website and approved files. Admin-only actions stay
            inside this protected dashboard and the document manager, which is the right setup for
            a professional company website.
          </p>
          <div className="document-actions">
            <NavLink className="nav-button" to="/documents">
              Open Document Manager
            </NavLink>
            <NavLink className="nav-button nav-button--ghost" to="/services">
              Review Public Website
            </NavLink>
          </div>
        </section>
      </div>
    </div>
  )
}
