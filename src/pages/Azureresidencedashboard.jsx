/** les pages li kaynin 
 * Pages:
 *  - Login
 *  - Dashboard (stats overview)
 *  - Residents (list, search, add, deactivate, delete)
 *  - Alerts (security/incident alerts)
 *  - Consumption (water & electricity charts)
 *  - Activity Logs
 *  - Profile
 */

import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  Users,
  Bell,
  Zap,
  ScrollText,
  UserCircle,
  LogOut,
  Search,
  Plus,
  Trash2,
  Power,
  ChevronRight,
  Eye,
  EyeOff,
  TrendingUp,
  TrendingDown,
  Droplets,
  Activity,
  ShieldAlert,
  CheckCircle2,
  Clock,
  AlertTriangle,
  X,
  Menu,
  Home,
  Filter,
  MoreVertical,
  Edit3,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

/* ─────────────────────────────────────────────
   MOCK DATA
───────────────────────────────────────────── */

const MOCK_RESIDENTS = [
  { id: 1, name: "Anfel Bourayou",   email: "anfel@email.com",    phone: "+213 761050505", unit: "A-911", moveIn: "Jan 4, 2024",  status: "active",   avatar: "AB", role: "resident" },
  { id: 2, name: "Radja Bennamoun",  email: "radja@email.com",    phone: "+213 770112233", unit: "B-204", moveIn: "Mar 12, 2023", status: "active",   avatar: "RB", role: "resident" },
  { id: 3, name: "Selsabil Touati",  email: "selsabil@email.com", phone: "+213 550998877", unit: "C-315", moveIn: "Jun 1, 2022",  status: "active",   avatar: "ST", role: "resident" },
  { id: 4, name: "Yacine Meradji",   email: "yacine@email.com",   phone: "+213 661554433", unit: "A-102", moveIn: "Sep 5, 2023",  status: "inactive", avatar: "YM", role: "resident" },
  { id: 5, name: "Lina Cherif",      email: "lina@email.com",     phone: "+213 792003344", unit: "D-410", moveIn: "Feb 20, 2024", status: "active",   avatar: "LC", role: "resident" },
  { id: 6, name: "Omar Bensalem",    email: "omar@email.com",     phone: "+213 560778899", unit: "B-501", moveIn: "Nov 8, 2021",  status: "active",   avatar: "OB", role: "resident" },
  { id: 7, name: "Fatima Hamici",    email: "fatima@email.com",   phone: "+213 771223344", unit: "C-102", moveIn: "Apr 14, 2023", status: "inactive", avatar: "FH", role: "resident" },
  { id: 8, name: "Amine Khelil",     email: "amine@email.com",    phone: "+213 550667788", unit: "D-206", moveIn: "Jul 30, 2022", status: "active",   avatar: "AK", role: "resident" },
  { id: 9, name: "Sarah Bouzid",     email: "sarah@email.com",    phone: "+213 661009988", unit: "A-308", moveIn: "Dec 1, 2023",  status: "active",   avatar: "SB", role: "security" },
  { id: 10, name: "Karim Laib",      email: "karim@email.com",    phone: "+213 792445566", unit: "B-109", moveIn: "Aug 15, 2023", status: "active",   avatar: "KL", role: "security" },
];

const MOCK_ALERTS = [
  { id: 1, type: "security",  title: "Unauthorized access attempt",   unit: "Gate B",  time: "10 min ago",  status: "open",     priority: "high",   agent: "Sarah Bouzid" },
  { id: 2, type: "incident",  title: "Water leak reported",           unit: "C-315",   time: "1 hr ago",    status: "pending",  priority: "medium", agent: "Karim Laib" },
  { id: 3, type: "security",  title: "Visitor not checked in",        unit: "Gate A",  time: "2 hrs ago",   status: "resolved", priority: "low",    agent: "Sarah Bouzid" },
  { id: 4, type: "incident",  title: "Elevator out of service",       unit: "Block D", time: "3 hrs ago",   status: "pending",  priority: "high",   agent: "Karim Laib" },
  { id: 5, type: "security",  title: "Suspicious vehicle reported",   unit: "Parking", time: "5 hrs ago",   status: "open",     priority: "medium", agent: "Sarah Bouzid" },
  { id: 6, type: "incident",  title: "Power outage in Block A",       unit: "Block A", time: "Yesterday",   status: "resolved", priority: "high",   agent: "Karim Laib" },
  { id: 7, type: "incident",  title: "Broken corridor light",         unit: "B-2F",    time: "2 days ago",  status: "resolved", priority: "low",    agent: "Sarah Bouzid" },
];

const MOCK_LOGS = [
  { id: 1, user: "Admin User",     action: "Created account for Lina Cherif",       time: "Today, 09:14",      type: "create" },
  { id: 2, user: "Sarah Bouzid",   action: "Resolved alert #3 — Visitor check-in",  time: "Today, 08:45",      type: "resolve" },
  { id: 3, user: "Karim Laib",     action: "Updated alert #4 status to Pending",    time: "Today, 07:30",      type: "update" },
  { id: 4, user: "Admin User",     action: "Deactivated account: Yacine Meradji",   time: "Yesterday, 16:20",  type: "deactivate" },
  { id: 5, user: "Admin User",     action: "Removed announcement #12",              time: "Yesterday, 14:05",  type: "delete" },
  { id: 6, user: "Sarah Bouzid",   action: "Called resident Anfel Bourayou",        time: "Yesterday, 12:10",  type: "contact" },
  { id: 7, user: "Admin User",     action: "Added new security agent: Karim Laib",  time: "Mar 24, 11:00",     type: "create" },
  { id: 8, user: "Karim Laib",     action: "Managed visitor access — Gate B",       time: "Mar 24, 09:55",     type: "update" },
];

// Monthly water consumption (m³)
const WATER_DATA = [
  { month: "Oct", usage: 420, avg: 400 },
  { month: "Nov", usage: 390, avg: 400 },
  { month: "Dec", usage: 450, avg: 410 },
  { month: "Jan", usage: 480, avg: 410 },
  { month: "Feb", usage: 430, avg: 405 },
  { month: "Mar", usage: 415, avg: 405 },
];

// Monthly electricity consumption (kWh)
const POWER_DATA = [
  { month: "Oct", usage: 8400, avg: 8000 },
  { month: "Nov", usage: 9100, avg: 8200 },
  { month: "Dec", usage: 10200, avg: 8500 },
  { month: "Jan", usage: 9800, avg: 8500 },
  { month: "Feb", usage: 8700, avg: 8300 },
  { month: "Mar", usage: 8300, avg: 8200 },
];

// Daily breakdown for last week
const DAILY_POWER = [
  { day: "Mon", A: 320, B: 280, C: 260, D: 295 },
  { day: "Tue", A: 310, B: 300, C: 270, D: 285 },
  { day: "Wed", A: 340, B: 290, C: 255, D: 310 },
  { day: "Thu", A: 300, B: 275, C: 280, D: 270 },
  { day: "Fri", A: 360, B: 310, C: 290, D: 320 },
  { day: "Sat", A: 380, B: 330, C: 295, D: 340 },
  { day: "Sun", A: 290, B: 260, C: 240, D: 250 },
];

/* ─────────────────────────────────────────────
   GLOBAL STYLES (injected into <head>)
───────────────────────────────────────────── */

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black: #0a0a0a;
    --white: #fafafa;
    --gray-50: #f7f7f7;
    --gray-100: #efefef;
    --gray-200: #e0e0e0;
    --gray-300: #c8c8c8;
    --gray-400: #a0a0a0;
    --gray-500: #737373;
    --gray-600: #525252;
    --gray-700: #404040;
    --gray-800: #262626;
    --gray-900: #171717;
    --accent: #0a0a0a;
    --danger: #dc2626;
    --warning: #d97706;
    --success: #16a34a;
    --info: #0369a1;
    --sidebar-w: 240px;
    --radius: 10px;
    --radius-sm: 6px;
    --shadow: 0 1px 3px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.06);
    --shadow-md: 0 4px 12px rgba(0,0,0,.08);
    --font: 'DM Sans', sans-serif;
    --mono: 'DM Mono', monospace;
    --transition: 150ms cubic-bezier(.4,0,.2,1);
  }

  html, body, #root { height: 100%; font-family: var(--font); background: var(--gray-50); color: var(--black); }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--gray-300); border-radius: 4px; }

  /* Layout */
  .app-layout { display: flex; height: 100vh; overflow: hidden; }

  /* ── Sidebar ── */
  .sidebar {
    width: var(--sidebar-w);
    background: var(--black);
    color: var(--white);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    transition: width var(--transition);
    z-index: 50;
  }
  .sidebar-brand {
    display: flex; align-items: center; gap: 10px;
    padding: 22px 20px 18px;
    border-bottom: 1px solid rgba(255,255,255,.08);
  }
  .brand-icon {
    width: 32px; height: 32px;
    background: var(--white);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .brand-icon svg { color: var(--black); }
  .brand-name { font-size: 14px; font-weight: 600; letter-spacing: -.2px; }
  .brand-sub  { font-size: 11px; color: var(--gray-500); margin-top: 1px; }

  .sidebar-nav { flex: 1; padding: 12px 10px; overflow-y: auto; }
  .nav-section-label {
    font-size: 10px; font-weight: 500; letter-spacing: .08em;
    text-transform: uppercase; color: var(--gray-600);
    padding: 8px 10px 4px; margin-top: 8px;
  }
  .nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 9px 10px; border-radius: var(--radius-sm);
    cursor: pointer; font-size: 13.5px; font-weight: 400;
    color: var(--gray-400);
    transition: background var(--transition), color var(--transition);
    user-select: none; border: none; background: transparent; width: 100%; text-align: left;
  }
  .nav-item:hover { background: rgba(255,255,255,.06); color: var(--white); }
  .nav-item.active { background: rgba(255,255,255,.1); color: var(--white); font-weight: 500; }
  .nav-item svg { flex-shrink: 0; opacity: .7; }
  .nav-item.active svg { opacity: 1; }
  .nav-badge {
    margin-left: auto; background: var(--white); color: var(--black);
    font-size: 10px; font-weight: 600; padding: 1px 6px; border-radius: 20px;
  }

  .sidebar-footer {
    padding: 12px 10px 16px;
    border-top: 1px solid rgba(255,255,255,.08);
  }
  .user-card {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 10px; border-radius: var(--radius-sm);
    cursor: pointer; transition: background var(--transition);
  }
  .user-card:hover { background: rgba(255,255,255,.06); }
  .user-avatar-sm {
    width: 30px; height: 30px; border-radius: 50%;
    background: var(--gray-700); display: flex;
    align-items: center; justify-content: center;
    font-size: 11px; font-weight: 600; color: var(--white); flex-shrink: 0;
  }
  .user-name  { font-size: 12.5px; font-weight: 500; color: var(--white); }
  .user-role  { font-size: 11px; color: var(--gray-500); }
  .logout-btn {
    display: flex; align-items: center; gap: 8px;
    padding: 8px 10px; border-radius: var(--radius-sm);
    cursor: pointer; font-size: 13px; color: var(--gray-500);
    transition: color var(--transition), background var(--transition);
    background: transparent; border: none; width: 100%; margin-top: 4px;
  }
  .logout-btn:hover { color: #ef4444; background: rgba(239,68,68,.06); }

  /* ── Main area ── */
  .main-area { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

  .topbar {
    height: 58px; background: var(--white);
    border-bottom: 1px solid var(--gray-200);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 28px; flex-shrink: 0;
  }
  .topbar-left  { display: flex; flex-direction: column; }
  .topbar-title { font-size: 16px; font-weight: 600; letter-spacing: -.2px; }
  .topbar-date  { font-size: 11px; color: var(--gray-400); margin-top: 1px; }
  .topbar-right { display: flex; align-items: center; gap: 10px; }

  .icon-btn {
    width: 34px; height: 34px; border-radius: var(--radius-sm);
    border: 1px solid var(--gray-200); background: transparent;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: var(--gray-500); position: relative;
    transition: border-color var(--transition), color var(--transition);
  }
  .icon-btn:hover { border-color: var(--black); color: var(--black); }
  .notif-dot {
    position: absolute; top: 6px; right: 6px;
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--danger); border: 1.5px solid var(--white);
  }

  .page-content { flex: 1; overflow-y: auto; padding: 28px; }

  /* ── Cards ── */
  .card {
    background: var(--white);
    border: 1px solid var(--gray-200);
    border-radius: var(--radius);
    padding: 20px;
  }
  .card-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 18px;
  }
  .card-title { font-size: 13.5px; font-weight: 600; letter-spacing: -.1px; }
  .card-sub   { font-size: 11.5px; color: var(--gray-400); margin-top: 2px; }

  /* ── Stat cards ── */
  .stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; margin-bottom: 24px; }
  .stat-card {
    background: var(--white);
    border: 1px solid var(--gray-200);
    border-radius: var(--radius); padding: 18px 20px;
  }
  .stat-label  { font-size: 10.5px; font-weight: 500; letter-spacing: .07em; text-transform: uppercase; color: var(--gray-400); }
  .stat-value  { font-size: 30px; font-weight: 300; letter-spacing: -1.5px; margin: 6px 0 4px; color: var(--black); }
  .stat-change { font-size: 11.5px; display: flex; align-items: center; gap: 3px; }
  .stat-change.up   { color: var(--success); }
  .stat-change.down { color: var(--danger); }
  .stat-icon {
    width: 34px; height: 34px; background: var(--gray-50);
    border: 1px solid var(--gray-200);
    border-radius: 8px; display: flex; align-items: center; justify-content: center;
    margin-bottom: 12px; color: var(--gray-500);
  }

  /* ── Grids ── */
  .two-col  { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .three-col { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; }

  /* ── Table ── */
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  thead tr { border-bottom: 1px solid var(--gray-100); }
  th {
    text-align: left; padding: 10px 12px;
    font-size: 10.5px; font-weight: 500; letter-spacing: .07em;
    text-transform: uppercase; color: var(--gray-400);
  }
  td { padding: 11px 12px; border-bottom: 1px solid var(--gray-50); vertical-align: middle; }
  tbody tr:last-child td { border-bottom: none; }
  tbody tr:hover td { background: var(--gray-50); }

  /* ── Badges ── */
  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 500;
  }
  .badge.active   { background: #dcfce7; color: #15803d; }
  .badge.inactive { background: #f1f5f9; color: var(--gray-500); }
  .badge.open     { background: #fef2f2; color: var(--danger); }
  .badge.pending  { background: #fffbeb; color: var(--warning); }
  .badge.resolved { background: #f0fdf4; color: var(--success); }
  .badge.high     { background: #fef2f2; color: var(--danger); }
  .badge.medium   { background: #fffbeb; color: var(--warning); }
  .badge.low      { background: #f0fdf4; color: var(--success); }
  .badge.security { background: #f0f9ff; color: var(--info); }
  .badge.incident { background: #fff7ed; color: #c2410c; }
  .badge.resident { background: #f5f3ff; color: #6d28d9; }
  .badge-unit {
    display: inline-block; padding: 2px 8px; border-radius: 4px;
    background: var(--gray-100); color: var(--gray-700);
    font-family: var(--mono); font-size: 11.5px;
  }

  /* ── Buttons ── */
  .btn {
    display: inline-flex; align-items: center; justify-content: center;
    gap: 6px; padding: 8px 16px; border-radius: var(--radius-sm);
    font-size: 13px; font-weight: 500; cursor: pointer;
    border: none; transition: all var(--transition); white-space: nowrap;
    font-family: var(--font);
  }
  .btn-primary { background: var(--black); color: var(--white); }
  .btn-primary:hover { background: var(--gray-800); }
  .btn-outline {
    background: transparent; color: var(--black);
    border: 1px solid var(--gray-200);
  }
  .btn-outline:hover { border-color: var(--black); background: var(--gray-50); }
  .btn-ghost {
    background: transparent; color: var(--gray-500);
    border: none; padding: 6px 8px;
  }
  .btn-ghost:hover { background: var(--gray-100); color: var(--black); }
  .btn-danger { background: #fef2f2; color: var(--danger); border: 1px solid #fecaca; }
  .btn-danger:hover { background: var(--danger); color: var(--white); border-color: var(--danger); }
  .btn-sm { padding: 5px 11px; font-size: 12px; }
  .btn-icon { padding: 6px; }

  /* ── Search / Input ── */
  .search-wrap {
    position: relative; display: flex; align-items: center;
  }
  .search-wrap svg {
    position: absolute; left: 11px; color: var(--gray-400); pointer-events: none;
  }
  .search-input {
    padding: 8px 12px 8px 34px; border-radius: var(--radius-sm);
    border: 1px solid var(--gray-200); background: var(--gray-50);
    font-size: 13px; color: var(--black); width: 100%;
    font-family: var(--font); transition: border-color var(--transition);
    outline: none;
  }
  .search-input:focus { border-color: var(--black); background: var(--white); }

  .form-group { margin-bottom: 16px; }
  .form-label { display: block; font-size: 12.5px; font-weight: 500; margin-bottom: 6px; color: var(--gray-700); }
  .form-input {
    width: 100%; padding: 9px 12px; border-radius: var(--radius-sm);
    border: 1px solid var(--gray-200); font-size: 13.5px; font-family: var(--font);
    outline: none; transition: border-color var(--transition); background: var(--white);
    color: var(--black);
  }
  .form-input:focus { border-color: var(--black); }
  .form-select {
    width: 100%; padding: 9px 12px; border-radius: var(--radius-sm);
    border: 1px solid var(--gray-200); font-size: 13.5px; font-family: var(--font);
    outline: none; background: var(--white); color: var(--black); cursor: pointer;
  }
  .form-select:focus { border-color: var(--black); }
  .input-pw-wrap { position: relative; }
  .pw-toggle {
    position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
    background: none; border: none; cursor: pointer; color: var(--gray-400);
    display: flex; align-items: center;
  }

  /* ── Avatar ── */
  .avatar {
    width: 32px; height: 32px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 600; flex-shrink: 0;
    background: var(--gray-200); color: var(--gray-700);
  }
  .avatar-lg {
    width: 56px; height: 56px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; font-weight: 600; background: var(--gray-200); color: var(--gray-700);
  }

  /* ── Modal ── */
  .modal-backdrop {
    position: fixed; inset: 0; background: rgba(0,0,0,.35);
    display: flex; align-items: center; justify-content: center;
    z-index: 200; padding: 20px;
  }
  .modal {
    background: var(--white); border-radius: var(--radius);
    width: 100%; max-width: 480px; max-height: 90vh;
    overflow-y: auto; box-shadow: 0 20px 60px rgba(0,0,0,.15);
  }
  .modal-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 24px 16px; border-bottom: 1px solid var(--gray-100);
  }
  .modal-title { font-size: 15px; font-weight: 600; }
  .modal-body { padding: 20px 24px; }
  .modal-footer {
    display: flex; justify-content: flex-end; gap: 8px;
    padding: 14px 24px; border-top: 1px solid var(--gray-100);
  }

  /* ── Confirm dialog ── */
  .confirm-dialog {
    background: var(--white); border-radius: var(--radius);
    padding: 24px; max-width: 380px; width: 100%;
    box-shadow: 0 20px 60px rgba(0,0,0,.15);
  }
  .confirm-icon {
    width: 40px; height: 40px; border-radius: 50%;
    background: #fef2f2; display: flex; align-items: center;
    justify-content: center; margin-bottom: 14px;
  }
  .confirm-title { font-size: 15px; font-weight: 600; margin-bottom: 6px; }
  .confirm-text  { font-size: 13px; color: var(--gray-500); line-height: 1.5; margin-bottom: 20px; }

  /* ── Login ── */
  .login-wrap {
    display: flex; height: 100vh; font-family: var(--font);
  }
  .login-brand {
    width: 42%; background: var(--black);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 16px;
    padding: 40px;
  }
  .login-brand-icon {
    width: 56px; height: 56px; background: rgba(255,255,255,.1);
    border-radius: 16px; display: flex; align-items: center; justify-content: center;
  }
  .login-brand-name  { font-size: 24px; font-weight: 700; color: var(--white); }
  .login-brand-quote { font-size: 14px; font-style: italic; color: var(--gray-500); text-align: center; }
  .login-form-wrap {
    flex: 1; background: var(--white);
    display: flex; align-items: center; justify-content: center; padding: 40px;
  }
  .login-form { width: 100%; max-width: 380px; }
  .login-title { font-size: 24px; font-weight: 700; letter-spacing: -.5px; margin-bottom: 4px; }
  .login-sub   { font-size: 14px; color: var(--gray-400); margin-bottom: 32px; }
  .login-btn {
    width: 100%; padding: 12px; background: var(--black); color: var(--white);
    border: none; border-radius: var(--radius-sm); font-size: 14px; font-weight: 500;
    cursor: pointer; font-family: var(--font); display: flex; align-items: center;
    justify-content: center; gap: 8px; transition: background var(--transition);
    margin-top: 8px;
  }
  .login-btn:hover { background: var(--gray-800); }
  .login-footer { font-size: 11px; color: var(--gray-400); text-align: center; margin-top: 24px; }
  .forgot-link { float: right; font-size: 12px; color: var(--gray-400); cursor: pointer; text-decoration: underline; }
  .remember-row { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--gray-600); margin-bottom: 16px; }
  .remember-row input { cursor: pointer; }

  /* ── Toolbar row ── */
  .toolbar { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; }
  .toolbar .search-wrap { flex: 1; max-width: 320px; }

  /* ── Alert card ── */
  .alert-row {
    display: flex; align-items: flex-start; gap: 14px;
    padding: 14px 0; border-bottom: 1px solid var(--gray-100);
  }
  .alert-row:last-child { border-bottom: none; }
  .alert-dot {
    width: 8px; height: 8px; border-radius: 50%; margin-top: 6px; flex-shrink: 0;
  }
  .alert-dot.high   { background: var(--danger); }
  .alert-dot.medium { background: var(--warning); }
  .alert-dot.low    { background: var(--success); }

  /* ── Log row ── */
  .log-row {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 0; border-bottom: 1px solid var(--gray-50);
  }
  .log-row:last-child { border-bottom: none; }
  .log-icon {
    width: 30px; height: 30px; border-radius: 8px;
    background: var(--gray-100); display: flex; align-items: center;
    justify-content: center; flex-shrink: 0; color: var(--gray-500);
  }

  /* ── Profile ── */
  .profile-header {
    display: flex; align-items: center; gap: 18px; margin-bottom: 24px;
  }
  .profile-info h2 { font-size: 18px; font-weight: 600; }
  .profile-info p  { font-size: 13px; color: var(--gray-400); margin-top: 2px; }

  /* ── Consumption ── */
  .cons-kpi-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; margin-bottom: 20px; }
  .cons-kpi {
    background: var(--gray-50); border: 1px solid var(--gray-200);
    border-radius: var(--radius-sm); padding: 14px;
  }
  .cons-kpi-label { font-size: 10.5px; text-transform: uppercase; letter-spacing: .07em; color: var(--gray-400); font-weight: 500; }
  .cons-kpi-value { font-size: 22px; font-weight: 300; letter-spacing: -1px; margin: 4px 0 2px; }
  .cons-kpi-unit  { font-size: 11px; color: var(--gray-400); }

  /* ── Toast ── */
  .toast-wrap {
    position: fixed; bottom: 24px; right: 24px; z-index: 500;
    display: flex; flex-direction: column; gap: 8px;
  }
  .toast {
    background: var(--black); color: var(--white);
    padding: 12px 18px; border-radius: var(--radius-sm);
    font-size: 13px; display: flex; align-items: center; gap: 8px;
    box-shadow: var(--shadow-md); animation: slideIn .2s ease;
  }
  .toast.error   { background: var(--danger); }
  .toast.success { background: var(--success); }
  @keyframes slideIn { from { transform: translateY(10px); opacity:0; } to { transform: translateY(0); opacity:1; } }

  /* Responsive tweaks */
  @media (max-width: 1100px) { .stats-grid { grid-template-columns: repeat(2,1fr); } }
  @media (max-width: 800px)  {
    .sidebar { width: 56px; }
    .brand-name, .brand-sub, .nav-item span, .user-name, .user-role, .nav-section-label, .nav-badge { display: none; }
    .stats-grid { grid-template-columns: 1fr 1fr; }
    .two-col, .three-col { grid-template-columns: 1fr; }
  }
`;

/* ─────────────────────────────────────────────
   UTILITY HOOKS
───────────────────────────────────────────── */

function useToast() {
  const [toasts, setToasts] = useState([]);
  const push = (msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  };
  return { toasts, push };
}

/* ─────────────────────────────────────────────
   TOAST CONTAINER
───────────────────────────────────────────── */
function ToastContainer({ toasts }) {
  return (
    <div className="toast-wrap">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <CheckCircle2 size={14} />
          {t.msg}
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   CONFIRM DIALOG
───────────────────────────────────────────── */
function ConfirmDialog({ msg, onConfirm, onCancel, danger = true }) {
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="confirm-dialog" onClick={e => e.stopPropagation()}>
        <div className="confirm-icon">
          <AlertTriangle size={20} color="#dc2626" />
        </div>
        <div className="confirm-title">Are you sure?</div>
        <div className="confirm-text">{msg}</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button className="btn btn-outline btn-sm" onClick={onCancel}>Cancel</button>
          <button className={`btn btn-sm ${danger ? "btn-danger" : "btn-primary"}`} onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ADD RESIDENT / USER MODAL
───────────────────────────────────────────── */
function AddUserModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", unit: "", role: "resident", status: "active" });
  const [err, setErr] = useState("");

  const handle = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.name || !form.email || !form.unit) { setErr("Name, email and unit are required."); return; }
    const initials = form.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    onAdd({ ...form, id: Date.now(), avatar: initials, moveIn: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">Add New User</div>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={16} /></button>
        </div>
        <div className="modal-body">
          {err && <div style={{ fontSize: 12, color: "var(--danger)", marginBottom: 12, padding: "8px 12px", background: "#fef2f2", borderRadius: 6 }}>{err}</div>}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div className="form-group" style={{ gridColumn: "1/-1" }}>
              <label className="form-label">Full Name *</label>
              <input className="form-input" placeholder="e.g. Anfel Bourayou" value={form.name} onChange={e => handle("name", e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input className="form-input" type="email" placeholder="email@example.com" value={form.email} onChange={e => handle("email", e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input className="form-input" placeholder="+213 7XX XXX XXX" value={form.phone} onChange={e => handle("phone", e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Unit *</label>
              <input className="form-input" placeholder="e.g. A-101" value={form.unit} onChange={e => handle("unit", e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-select" value={form.role} onChange={e => handle("role", e.target.value)}>
                <option value="resident">Resident</option>
                <option value="security">Security Agent</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline btn-sm" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary btn-sm" onClick={submit}><Plus size={14} />Add User</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SIDEBAR
───────────────────────────────────────────── */
function Sidebar({ page, setPage, onLogout, alertCount }) {
  const nav = [
    { id: "dashboard",    label: "Dashboard",    icon: LayoutDashboard },
    { id: "residents",    label: "Residents",    icon: Users },
    { id: "alerts",       label: "Alerts",       icon: Bell, badge: alertCount },
    { id: "consumption",  label: "Consumption",  icon: Activity },
    { id: "logs",         label: "Activity Logs",icon: ScrollText },
  ];

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon"><Home size={16} /></div>
        <div>
          <div className="brand-name">Azure Residence</div>
          <div className="brand-sub">Admin Portal</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <div className="nav-section-label"><span>Main</span></div>
        {nav.map(({ id, label, icon: Icon, badge }) => (
          <button key={id} className={`nav-item${page === id ? " active" : ""}`} onClick={() => setPage(id)}>
            <Icon size={15} />
            <span>{label}</span>
            {badge > 0 && <span className="nav-badge">{badge}</span>}
          </button>
        ))}
        <div className="nav-section-label" style={{ marginTop: 12 }}><span>Account</span></div>
        <button className={`nav-item${page === "profile" ? " active" : ""}`} onClick={() => setPage("profile")}>
          <UserCircle size={15} /><span>Profile</span>
        </button>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="user-card" onClick={() => setPage("profile")}>
          <div className="user-avatar-sm">AD</div>
          <div>
            <div className="user-name">Admin User</div>
            <div className="user-role">admin@portal.com</div>
          </div>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          <LogOut size={14} /><span>Log out</span>
        </button>
      </div>
    </aside>
  );
}

/* ─────────────────────────────────────────────
   TOPBAR
───────────────────────────────────────────── */
function Topbar({ page, alertCount, setPage }) {
  const titles = {
    dashboard:   "Dashboard",
    residents:   "Residents",
    alerts:      "Alerts",
    consumption: "Consumption",
    logs:        "Activity Logs",
    profile:     "Profile",
  };
  const date = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-title">{titles[page] || "Dashboard"}</div>
        <div className="topbar-date">{date}</div>
      </div>
      <div className="topbar-right">
        <button className="icon-btn" onClick={() => setPage("alerts")} title="Alerts">
          <Bell size={15} />
          {alertCount > 0 && <span className="notif-dot" />}
        </button>
        <button className="icon-btn" onClick={() => setPage("profile")} title="Profile">
          <UserCircle size={15} />
        </button>
      </div>
    </header>
  );
}

/* ═════════════════════════════════════════════
   PAGES
═════════════════════════════════════════════ */

/* ── DASHBOARD ── */
function DashboardPage({ residents, alerts, setPage }) {
  const active   = residents.filter(r => r.status === "active").length;
  const inactive = residents.filter(r => r.status === "inactive").length;
  const openAlerts = alerts.filter(a => a.status === "open" || a.status === "pending").length;

  // Recent residents (last 5)
  const recent = [...residents].slice(-5).reverse();

  return (
    <div className="page-content">
      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon"><Users size={16} /></div>
          <div className="stat-label">Total Residents</div>
          <div className="stat-value">{residents.length}</div>
          <div className="stat-change up"><ArrowUpRight size={12} />+12% this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><CheckCircle2 size={16} /></div>
          <div className="stat-label">Active Residents</div>
          <div className="stat-value">{active}</div>
          <div className="stat-change up"><ArrowUpRight size={12} />+8% this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><Power size={16} /></div>
          <div className="stat-label">Inactive Residents</div>
          <div className="stat-value">{inactive}</div>
          <div className="stat-change down"><ArrowDownRight size={12} />-2% this month</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><ShieldAlert size={16} /></div>
          <div className="stat-label">Open Alerts</div>
          <div className="stat-value">{openAlerts}</div>
          <div className={`stat-change ${openAlerts > 2 ? "down" : "up"}`}>
            {openAlerts > 2 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {openAlerts} require attention
          </div>
        </div>
      </div>

      <div className="two-col">
        {/* Recent Residents */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Recent Residents</div>
              <div className="card-sub">Latest additions to the system</div>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => setPage("residents")}>
              View all <ChevronRight size={13} />
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Unit</th><th>Status</th></tr></thead>
              <tbody>
                {recent.map(r => (
                  <tr key={r.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                        <div className="avatar">{r.avatar}</div>
                        <div>
                          <div style={{ fontWeight: 500, fontSize: 13 }}>{r.name}</div>
                          <div style={{ fontSize: 11, color: "var(--gray-400)" }}>{r.email}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge-unit">{r.unit}</span></td>
                    <td><span className={`badge ${r.status}`}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Recent Alerts</div>
              <div className="card-sub">Security & incident reports</div>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => setPage("alerts")}>
              View all <ChevronRight size={13} />
            </button>
          </div>
          {alerts.slice(0, 5).map(a => (
            <div key={a.id} className="alert-row">
              <span className={`alert-dot ${a.priority}`} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{a.title}</div>
                <div style={{ fontSize: 11, color: "var(--gray-400)", marginTop: 2 }}>{a.unit} · {a.time}</div>
              </div>
              <span className={`badge ${a.status}`}>{a.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Consumption mini-chart */}
      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-header">
          <div>
            <div className="card-title">Electricity Overview</div>
            <div className="card-sub">Monthly usage (kWh) — last 6 months</div>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => setPage("consumption")}>
            Full report <ChevronRight size={13} />
          </button>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={POWER_DATA} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="pgr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#0a0a0a" stopOpacity={0.08} />
                <stop offset="95%" stopColor="#0a0a0a" stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--gray-400)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "var(--gray-400)" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 12, border: "1px solid var(--gray-200)", borderRadius: 6, boxShadow: "none" }} />
            <Area type="monotone" dataKey="usage" stroke="#0a0a0a" strokeWidth={2} fill="url(#pgr)" name="Usage (kWh)" />
            <Area type="monotone" dataKey="avg"   stroke="var(--gray-300)" strokeWidth={1.5} fill="none" strokeDasharray="4 3" name="Avg" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ── RESIDENTS ── */
function ResidentsPage({ residents, setResidents, toast }) {
  const [search, setSearch]       = useState("");
  const [filter, setFilter]       = useState("all");  // all | active | inactive | security
  const [showAdd, setShowAdd]     = useState(false);
  const [confirm, setConfirm]     = useState(null); // { type, id }

  const filtered = residents.filter(r => {
    const q = search.toLowerCase();
    const matchSearch = r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q) || r.unit.toLowerCase().includes(q);
    const matchFilter = filter === "all" ? true : filter === "security" ? r.role === "security" : r.status === filter;
    return matchSearch && matchFilter;
  });

  const handleAdd = (user) => {
    setResidents(prev => [...prev, user]);
    toast.push(`${user.name} added successfully.`);
  };

  const handleToggle = (id) => {
    setResidents(prev => prev.map(r => r.id === id ? { ...r, status: r.status === "active" ? "inactive" : "active" } : r));
    toast.push("Account status updated.");
    setConfirm(null);
  };

  const handleDelete = (id) => {
    setResidents(prev => prev.filter(r => r.id !== id));
    toast.push("User removed.", "error");
    setConfirm(null);
  };

  return (
    <div className="page-content">
      <div className="toolbar">
        <div className="search-wrap"><Search size={14} /><input className="search-input" placeholder="Search by name, email, or unit…" value={search} onChange={e => setSearch(e.target.value)} /></div>
        {/* Filter tabs */}
        <div style={{ display: "flex", gap: 4 }}>
          {["all","active","inactive","security"].map(f => (
            <button key={f} className={`btn btn-sm ${filter === f ? "btn-primary" : "btn-outline"}`} onClick={() => setFilter(f)} style={{ textTransform: "capitalize" }}>{f}</button>
          ))}
        </div>
        <button className="btn btn-primary btn-sm" style={{ marginLeft: "auto" }} onClick={() => setShowAdd(true)}><Plus size={14} />Add User</button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Contact</th><th>Unit</th><th>Role</th><th>Move-in</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: "center", color: "var(--gray-400)", padding: 32 }}>No users found.</td></tr>
              )}
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="avatar">{r.avatar}</div>
                      <span style={{ fontWeight: 500, fontSize: 13 }}>{r.name}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12.5 }}>{r.email}</div>
                    <div style={{ fontSize: 11, color: "var(--gray-400)" }}>{r.phone}</div>
                  </td>
                  <td><span className="badge-unit">{r.unit}</span></td>
                  <td><span className={`badge ${r.role}`} style={{ textTransform: "capitalize" }}>{r.role}</span></td>
                  <td style={{ fontSize: 12.5, color: "var(--gray-500)" }}>{r.moveIn}</td>
                  <td>
                    <span className={`badge ${r.status}`}>{r.status}</span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 4 }}>
                      <button
                        className="btn btn-ghost btn-icon btn-sm"
                        title={r.status === "active" ? "Deactivate" : "Activate"}
                        onClick={() => setConfirm({ type: "toggle", id: r.id, name: r.name, status: r.status })}
                      >
                        <Power size={13} style={{ color: r.status === "active" ? "var(--warning)" : "var(--success)" }} />
                      </button>
                      <button
                        className="btn btn-ghost btn-icon btn-sm"
                        title="Delete"
                        onClick={() => setConfirm({ type: "delete", id: r.id, name: r.name })}
                      >
                        <Trash2 size={13} style={{ color: "var(--danger)" }} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "10px 16px", borderTop: "1px solid var(--gray-100)", fontSize: 12, color: "var(--gray-400)" }}>
          Showing {filtered.length} of {residents.length} users
        </div>
      </div>

      {/* Modals */}
      {showAdd && <AddUserModal onClose={() => setShowAdd(false)} onAdd={handleAdd} />}
      {confirm?.type === "delete" && (
        <ConfirmDialog
          msg={`Remove ${confirm.name} from the system? This action cannot be undone.`}
          onConfirm={() => handleDelete(confirm.id)}
          onCancel={() => setConfirm(null)}
        />
      )}
      {confirm?.type === "toggle" && (
        <ConfirmDialog
          msg={`${confirm.status === "active" ? "Deactivate" : "Activate"} account for ${confirm.name}?`}
          onConfirm={() => handleToggle(confirm.id)}
          onCancel={() => setConfirm(null)}
          danger={confirm.status === "active"}
        />
      )}
    </div>
  );
}

/* ── ALERTS ── */
function AlertsPage({ alerts, setAlerts, toast }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = alerts.filter(a => {
    const matchFilter = filter === "all" ? true : a.status === filter || a.type === filter || a.priority === filter;
    const q = search.toLowerCase();
    const matchSearch = a.title.toLowerCase().includes(q) || a.unit.toLowerCase().includes(q) || a.agent.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });

  const updateStatus = (id, status) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    toast.push(`Alert marked as ${status}.`);
  };

  const priorityIcon = { high: <AlertTriangle size={13} />, medium: <Clock size={13} />, low: <CheckCircle2 size={13} /> };

  return (
    <div className="page-content">
      {/* Summary row */}
      <div className="three-col" style={{ marginBottom: 20 }}>
        {[
          { label: "Open",     val: alerts.filter(a=>a.status==="open").length,     color: "var(--danger)"  },
          { label: "Pending",  val: alerts.filter(a=>a.status==="pending").length,  color: "var(--warning)" },
          { label: "Resolved", val: alerts.filter(a=>a.status==="resolved").length, color: "var(--success)" },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{ padding: 14 }}>
            <div style={{ fontSize: 26, fontWeight: 300, color: s.color, letterSpacing: -1 }}>{s.val}</div>
            <div style={{ fontSize: 11.5, color: "var(--gray-500)", marginTop: 2 }}>{s.label} alerts</div>
          </div>
        ))}
      </div>

      <div className="toolbar">
        <div className="search-wrap"><Search size={14} /><input className="search-input" placeholder="Search alerts…" value={search} onChange={e => setSearch(e.target.value)} /></div>
        <div style={{ display: "flex", gap: 4 }}>
          {["all","open","pending","resolved","security","incident"].map(f => (
            <button key={f} className={`btn btn-sm ${filter===f?"btn-primary":"btn-outline"}`} onClick={()=>setFilter(f)} style={{ textTransform:"capitalize" }}>{f}</button>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Priority</th><th>Alert</th><th>Type</th><th>Unit</th><th>Agent</th><th>Time</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign:"center", color:"var(--gray-400)", padding:32 }}>No alerts found.</td></tr>
              )}
              {filtered.map(a => (
                <tr key={a.id}>
                  <td><span className={`badge ${a.priority}`}>{priorityIcon[a.priority]}{a.priority}</span></td>
                  <td style={{ fontWeight: 500, fontSize: 13, maxWidth: 220 }}>{a.title}</td>
                  <td><span className={`badge ${a.type}`} style={{ textTransform:"capitalize" }}>{a.type}</span></td>
                  <td><span className="badge-unit">{a.unit}</span></td>
                  <td style={{ fontSize: 12.5 }}>{a.agent}</td>
                  <td style={{ fontSize: 12, color: "var(--gray-400)" }}>{a.time}</td>
                  <td><span className={`badge ${a.status}`}>{a.status}</span></td>
                  <td>
                    <div style={{ display:"flex", gap:4 }}>
                      {a.status !== "resolved" && (
                        <button className="btn btn-sm btn-outline" onClick={() => updateStatus(a.id, "resolved")} title="Mark resolved">
                          <CheckCircle2 size={12} />
                        </button>
                      )}
                      {a.status === "open" && (
                        <button className="btn btn-sm btn-outline" onClick={() => updateStatus(a.id, "pending")} title="Mark pending">
                          <Clock size={12} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── CONSUMPTION ── */
function ConsumptionPage() {
  const [tab, setTab] = useState("electricity"); // electricity | water

  const elecTotal = POWER_DATA.reduce((s,d) => s + d.usage, 0);
  const waterTotal = WATER_DATA.reduce((s,d) => s + d.usage, 0);
  const lastMonth = tab === "electricity" ? POWER_DATA.at(-1) : WATER_DATA.at(-1);
  const prevMonth = tab === "electricity" ? POWER_DATA.at(-2) : WATER_DATA.at(-2);
  const delta = (((lastMonth.usage - prevMonth.usage) / prevMonth.usage) * 100).toFixed(1);
  const isDown = delta < 0;

  return (
    <div className="page-content">
      {/* Tab switch */}
      <div style={{ display:"flex", gap:8, marginBottom:20 }}>
        <button className={`btn btn-sm ${tab==="electricity"?"btn-primary":"btn-outline"}`} onClick={()=>setTab("electricity")}><Zap size={13} />Electricity</button>
        <button className={`btn btn-sm ${tab==="water"?"btn-primary":"btn-outline"}`} onClick={()=>setTab("water")}><Droplets size={13} />Water</button>
      </div>

      {/* KPIs */}
      <div className="cons-kpi-grid" style={{ marginBottom:20 }}>
        <div className="cons-kpi">
          <div className="cons-kpi-label">This Month</div>
          <div className="cons-kpi-value">{lastMonth.usage.toLocaleString()}</div>
          <div className="cons-kpi-unit">{tab==="electricity"?"kWh":"m³"}</div>
        </div>
        <div className="cons-kpi">
          <div className="cons-kpi-label">6-Month Total</div>
          <div className="cons-kpi-value">{(tab==="electricity"?elecTotal:waterTotal).toLocaleString()}</div>
          <div className="cons-kpi-unit">{tab==="electricity"?"kWh":"m³"}</div>
        </div>
        <div className="cons-kpi">
          <div className="cons-kpi-label">vs Last Month</div>
          <div className="cons-kpi-value" style={{ color: isDown?"var(--success)":"var(--danger)" }}>{isDown?"":"+"}{ delta}%</div>
          <div className="cons-kpi-unit" style={{ color: isDown?"var(--success)":"var(--danger)" }}>{isDown?"decrease":"increase"}</div>
        </div>
      </div>

      {/* Main chart */}
      <div className="card" style={{ marginBottom:16 }}>
        <div className="card-header">
          <div>
            <div className="card-title">{tab === "electricity" ? "Electricity" : "Water"} Consumption</div>
            <div className="card-sub">Monthly usage vs. average — last 6 months</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={tab==="electricity"?POWER_DATA:WATER_DATA} margin={{ top:5, right:10, left:-10, bottom:0 }}>
            <defs>
              <linearGradient id="cgr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#0a0a0a" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#0a0a0a" stopOpacity={0}   />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" />
            <XAxis dataKey="month" tick={{ fontSize:11, fill:"var(--gray-400)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize:11, fill:"var(--gray-400)" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize:12, border:"1px solid var(--gray-200)", borderRadius:6, boxShadow:"none" }} />
            <Legend iconSize={10} wrapperStyle={{ fontSize:12 }} />
            <Area type="monotone" dataKey="usage" stroke="#0a0a0a" strokeWidth={2} fill="url(#cgr)" name={tab==="electricity"?"kWh":"m³"} />
            <Area type="monotone" dataKey="avg"   stroke="var(--gray-400)" strokeWidth={1.5} fill="none" strokeDasharray="4 3" name="Average" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Daily block breakdown (electricity only) */}
      {tab === "electricity" && (
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Daily Usage by Block</div>
              <div className="card-sub">This week — kWh per residential block</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={DAILY_POWER} margin={{ top:5, right:10, left:-10, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" />
              <XAxis dataKey="day" tick={{ fontSize:11, fill:"var(--gray-400)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:"var(--gray-400)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize:12, border:"1px solid var(--gray-200)", borderRadius:6, boxShadow:"none" }} />
              <Legend iconSize={10} wrapperStyle={{ fontSize:12 }} />
              <Bar dataKey="A" name="Block A" fill="#0a0a0a"           radius={[3,3,0,0]} />
              <Bar dataKey="B" name="Block B" fill="var(--gray-400)"   radius={[3,3,0,0]} />
              <Bar dataKey="C" name="Block C" fill="var(--gray-600)"   radius={[3,3,0,0]} />
              <Bar dataKey="D" name="Block D" fill="var(--gray-200)"   radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Water: line chart per block (simulated) */}
      {tab === "water" && (
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Water Usage Trend</div>
              <div className="card-sub">Monthly m³ — rolling average</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={WATER_DATA} margin={{ top:5, right:10, left:-10, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" />
              <XAxis dataKey="month" tick={{ fontSize:11, fill:"var(--gray-400)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:11, fill:"var(--gray-400)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize:12, border:"1px solid var(--gray-200)", borderRadius:6, boxShadow:"none" }} />
              <Legend iconSize={10} wrapperStyle={{ fontSize:12 }} />
              <Line type="monotone" dataKey="usage" stroke="#0a0a0a"         strokeWidth={2} dot={{ r:3 }} name="Usage (m³)" />
              <Line type="monotone" dataKey="avg"   stroke="var(--gray-400)" strokeWidth={1.5} dot={false} strokeDasharray="4 3" name="Average" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

/* ── ACTIVITY LOGS ── */
function LogsPage({ logs }) {
  const [search, setSearch] = useState("");
  const filtered = logs.filter(l => {
    const q = search.toLowerCase();
    return l.user.toLowerCase().includes(q) || l.action.toLowerCase().includes(q);
  });

  const typeColor = { create: "var(--success)", delete: "var(--danger)", deactivate: "var(--warning)", update: "var(--info)", resolve: "var(--success)", contact: "var(--gray-500)" };
  const typeIcon  = { create: <Plus size={12} />, delete: <Trash2 size={12} />, deactivate: <Power size={12} />, update: <Edit3 size={12} />, resolve: <CheckCircle2 size={12} />, contact: <Bell size={12} /> };

  return (
    <div className="page-content">
      <div className="toolbar" style={{ marginBottom:18 }}>
        <div className="search-wrap"><Search size={14} /><input className="search-input" placeholder="Search logs…" value={search} onChange={e=>setSearch(e.target.value)} /></div>
        <span style={{ fontSize:12, color:"var(--gray-400)", marginLeft:"auto" }}>{filtered.length} entries</span>
      </div>
      <div className="card">
        {filtered.map(l => (
          <div key={l.id} className="log-row">
            <div className="log-icon" style={{ background: `${typeColor[l.type]}18`, color: typeColor[l.type] }}>
              {typeIcon[l.type]}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:500 }}>{l.action}</div>
              <div style={{ fontSize:11.5, color:"var(--gray-400)", marginTop:2 }}>by {l.user}</div>
            </div>
            <div style={{ fontSize:11.5, color:"var(--gray-400)", flexShrink:0 }}>{l.time}</div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ textAlign:"center", color:"var(--gray-400)", padding:32, fontSize:13 }}>No logs found.</div>
        )}
      </div>
    </div>
  );
}

/* ── PROFILE ── */
function ProfilePage({ toast }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name:"Admin User", email:"admin@portal.com", phone:"+213 770000001", password:"" });

  const save = () => {
    setEditing(false);
    toast.push("Profile updated successfully.");
  };

  return (
    <div className="page-content" style={{ maxWidth:680 }}>
      <div className="card" style={{ marginBottom:16 }}>
        <div className="profile-header">
          <div className="avatar-lg">AD</div>
          <div className="profile-info">
            <h2>{form.name}</h2>
            <p>{form.email} · Administrator</p>
          </div>
          <button className="btn btn-outline btn-sm" style={{ marginLeft:"auto" }} onClick={() => setEditing(e => !e)}>
            {editing ? <><X size={13} />Cancel</> : <><Edit3 size={13} />Edit Profile</>}
          </button>
        </div>

        {editing ? (
          <>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} />
              </div>
              <div className="form-group" style={{ gridColumn:"1/-1" }}>
                <label className="form-label">Email</label>
                <input className="form-input" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} />
              </div>
              <div className="form-group" style={{ gridColumn:"1/-1" }}>
                <label className="form-label">New Password <span style={{ fontWeight:400, color:"var(--gray-400)" }}>(leave blank to keep current)</span></label>
                <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} />
              </div>
            </div>
            <div style={{ display:"flex", justifyContent:"flex-end", marginTop:8 }}>
              <button className="btn btn-primary btn-sm" onClick={save}>Save Changes</button>
            </div>
          </>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginTop:4 }}>
            {[
              { label:"Full Name",   val: form.name },
              { label:"Email",       val: form.email },
              { label:"Phone",       val: form.phone },
              { label:"Role",        val: "Administrator" },
              { label:"Last Login",  val: "Today, 08:30" },
              { label:"Member Since",val: "January 2024" },
            ].map(f => (
              <div key={f.label}>
                <div style={{ fontSize:11, color:"var(--gray-400)", textTransform:"uppercase", letterSpacing:".06em", fontWeight:500, marginBottom:4 }}>{f.label}</div>
                <div style={{ fontSize:13.5, fontWeight:400 }}>{f.val}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* System info */}
      <div className="card">
        <div className="card-title" style={{ marginBottom:14 }}>System Information</div>
        {[
          { k:"Platform",       v:"Azure Residence v2.1.0" },
          { k:"Last Backup",    v:"Today, 03:00 AM" },
          { k:"DB Status",      v:"Healthy" },
          { k:"Active Sessions",v:"1 (this session)" },
        ].map(i => (
          <div key={i.k} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid var(--gray-50)", fontSize:13 }}>
            <span style={{ color:"var(--gray-500)" }}>{i.k}</span>
            <span style={{ fontWeight:500 }}>{i.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   LOGIN PAGE
───────────────────────────────────────────── */
function LoginPage({ onLogin }) {
  const [email, setEmail]   = useState("admin@portal.com");
  const [pw, setPw]         = useState("password");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [err, setErr]       = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    setErr("");
    if (!email || !pw) { setErr("Please fill in all fields."); return; }
    setLoading(true);
    // Simulate async auth
    setTimeout(() => {
      if (email === "admin@portal.com" && pw === "password") {
        onLogin();
      } else {
        setErr("Incorrect email or password.");
        setLoading(false);
      }
    }, 700);
  };

  return (
    <div className="login-wrap">
      {/* Left brand panel */}
      <div className="login-brand">
        <div className="login-brand-icon"><Home size={26} color="#fff" /></div>
        <div className="login-brand-name">Azure Residence</div>
        <div className="login-brand-quote">"Intelligent management made simple"</div>
        <div style={{ position:"absolute", bottom:20, fontSize:11, color:"var(--gray-700)" }}>© 2025 Azure Residence</div>
      </div>

      {/* Right form panel */}
      <div className="login-form-wrap">
        <div className="login-form">
          <div className="login-title">Welcome back</div>
          <div className="login-sub">Sign in to your admin dashboard</div>

          {err && <div style={{ fontSize:12.5, color:"var(--danger)", background:"#fef2f2", border:"1px solid #fecaca", borderRadius:6, padding:"10px 14px", marginBottom:16 }}>{err}</div>}

          <div className="form-group">
            <label className="form-label">Email address</label>
            <input className="form-input" type="email" placeholder="Enter your Email here" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()} />
          </div>

          <div className="form-group">
            <label className="form-label">Password <span className="forgot-link" onClick={()=>alert("Password recovery not yet implemented.")}>Forgot password?</span></label>
            <div className="input-pw-wrap">
              <input className="form-input" type={showPw?"text":"password"} placeholder="Enter your password" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()} style={{ paddingRight:40 }} />
              <button className="pw-toggle" onClick={()=>setShowPw(s=>!s)}>
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div className="remember-row">
            <input type="checkbox" id="rem" checked={remember} onChange={e=>setRemember(e.target.checked)} />
            <label htmlFor="rem">Remember me for 30 days</label>
          </div>

          <button className="login-btn" onClick={submit} disabled={loading}>
            {loading ? "Signing in…" : <><span>Sign In</span><ChevronRight size={16} /></>}
          </button>
          <div className="login-footer">Credentials are provided by system administrators only.</div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────── */
export default function App() {
  const [loggedIn, setLoggedIn]   = useState(false);
  const [page, setPage]           = useState("dashboard");
  const [residents, setResidents] = useState(MOCK_RESIDENTS);
  const [alerts, setAlerts]       = useState(MOCK_ALERTS);
  const [logs]                    = useState(MOCK_LOGS);
  const toast                     = useToast();

  // Inject styles once
  useEffect(() => {
    const tag = document.createElement("style");
    tag.textContent = STYLES;
    document.head.appendChild(tag);
    return () => document.head.removeChild(tag);
  }, []);

  const openAlerts = alerts.filter(a => a.status === "open").length;

  if (!loggedIn) return (
    <>
      <LoginPage onLogin={() => setLoggedIn(true)} />
      <ToastContainer toasts={toast.toasts} />
    </>
  );

  const renderPage = () => {
    switch (page) {
      case "dashboard":   return <DashboardPage residents={residents} alerts={alerts} setPage={setPage} />;
      case "residents":   return <ResidentsPage residents={residents} setResidents={setResidents} toast={toast} />;
      case "alerts":      return <AlertsPage alerts={alerts} setAlerts={setAlerts} toast={toast} />;
      case "consumption": return <ConsumptionPage />;
      case "logs":        return <LogsPage logs={logs} />;
      case "profile":     return <ProfilePage toast={toast} />;
      default:            return <DashboardPage residents={residents} alerts={alerts} setPage={setPage} />;
    }
  };

  return (
    <>
      <div className="app-layout">
        <Sidebar page={page} setPage={setPage} onLogout={() => setLoggedIn(false)} alertCount={openAlerts} />
        <div className="main-area">
          <Topbar page={page} alertCount={openAlerts} setPage={setPage} />
          {renderPage()}
        </div>
      </div>
      <ToastContainer toasts={toast.toasts} />
    </>
  );
}