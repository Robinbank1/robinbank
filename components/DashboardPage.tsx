"use client";

import { ArrowDownLeft, ArrowUpRight, Bell, ChevronDown, CircleDollarSign, Code2, CreditCard, LayoutDashboard, Menu, Repeat2, Search, Settings, ShieldCheck, UserRound, WalletCards, X } from "lucide-react";
import { useState } from "react";

const activity = [
  { title: "Incoming payment", detail: "Digital Dollar Account •••• 4821", amount: "+$24,800.00", status: "Completed" },
  { title: "Treasury allocation", detail: "Operating Account → Reserve", amount: "$8,500.00", status: "Completed" },
  { title: "Vendor payment", detail: "Northstar Systems", amount: "-$3,240.00", status: "Processing" },
  { title: "Settlement", detail: "Onyx real-time settlement", amount: "+$12,400.00", status: "Completed" },
];

export default function DashboardPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <main className="dashboard-page">
      <aside className={`dashboard-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="sidebar-brand"><img src="/robinbank-logo.png" alt=""/><span>ROBINBANK</span><button onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={20}/></button></div>
        <div className="sandbox-pill"><span/>Sandbox workspace</div>
        <nav>
          <a className="active" href="#overview"><LayoutDashboard size={18}/>Overview</a>
          <a href="#accounts"><WalletCards size={18}/>Accounts</a>
          <a href="#payments"><CreditCard size={18}/>Payments</a>
          <a href="#conversions"><Repeat2 size={18}/>Conversions</a>
          <a href="#developers"><Code2 size={18}/>Developer<ChevronDown size={15}/></a>
          <a href="#settings"><Settings size={18}/>Settings<ChevronDown size={15}/></a>
        </nav>
        <div className="sidebar-user"><div>RS</div><span><strong>Robin Sandbox</strong><small>demo@robinbank.app</small></span><ChevronDown size={16}/></div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-header">
          <button className="dashboard-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={22}/></button>
          <div className="dashboard-search"><Search size={18}/><input placeholder="Search accounts, payments, or transfers" /></div>
          <div className="dashboard-actions"><button aria-label="Notifications"><Bell size={19}/><span/></button><button className="profile-button"><UserRound size={17}/>Robin Sandbox<ChevronDown size={14}/></button></div>
        </header>

        <div className="dashboard-content" id="overview">
          <div className="dashboard-title"><div><p>OVERVIEW</p><h1>Good morning, Robin.</h1><span>Your financial operations are running normally.</span></div><div className="title-actions"><button className="secondary-action"><ArrowDownLeft size={17}/>Add funds</button><button className="primary-action"><ArrowUpRight size={17}/>Send payment</button></div></div>

          <section className="balance-card">
            <div><p>Total balance</p><h2>$284,560.42</h2><span>Across 3 active accounts</span></div>
            <div className="balance-meta"><span><small>Available</small><strong>$271,320.42</strong></span><span><small>Pending</small><strong>$13,240.00</strong></span></div>
            <div className="balance-orbit"><span/><span/><span/></div>
          </section>

          <section className="metric-grid">
            <article><div className="metric-icon"><WalletCards size={19}/></div><p>Operating account</p><h3>$186,240.18</h3><span>USD •••• 4821</span></article>
            <article><div className="metric-icon"><CircleDollarSign size={19}/></div><p>Reserve account</p><h3>$98,320.24</h3><span>USD •••• 1048</span></article>
            <article><div className="metric-icon"><ShieldCheck size={19}/></div><p>Onyx status</p><h3>Operational</h3><span className="status-live"><i/>All systems online</span></article>
          </section>

          <section className="dashboard-grid">
            <article className="activity-card">
              <div className="card-heading"><div><p>RECENT ACTIVITY</p><h3>Transactions</h3></div><button>View all</button></div>
              <div className="activity-list">{activity.map((item, index) => <div className="activity-row" key={item.title}><div className={`activity-icon ${index === 2 ? "out" : ""}`}>{index === 2 ? <ArrowUpRight size={17}/> : <ArrowDownLeft size={17}/>}</div><div className="activity-description"><strong>{item.title}</strong><span>{item.detail}</span></div><div className="activity-amount"><strong>{item.amount}</strong><span className={item.status === "Processing" ? "processing" : ""}>{item.status}</span></div></div>)}</div>
            </article>

            <article className="quick-card">
              <div className="card-heading"><div><p>QUICK ACTIONS</p><h3>Move money</h3></div></div>
              <button><span><ArrowUpRight size={18}/></span><div><strong>Send payment</strong><small>Pay a business or account</small></div></button>
              <button><span><ArrowDownLeft size={18}/></span><div><strong>Add funds</strong><small>Fund your ROBINBANK account</small></div></button>
              <button><span><Repeat2 size={18}/></span><div><strong>Convert currency</strong><small>Exchange supported balances</small></div></button>
              <div className="limit-box"><span>Daily transfer limit</span><strong>$250,000</strong><div><i/></div><small>$38,500 used today</small></div>
            </article>
          </section>
        </div>
      </section>
    </main>
  );
}
