import { Routes, Route, Navigate } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'
import CustomerList from './pages/customers/CustomerList'
import CustomerForm from './pages/customers/CustomerForm'
import AccountList from './pages/accounts/AccountList'
import AccountForm from './pages/accounts/AccountForm'
import CardList from './pages/cards/CardList'
import CardForm from './pages/cards/CardForm'
import PendingQueue from './pages/maker-checker/PendingQueue'
import TransactionDetail from './pages/maker-checker/TransactionDetail'
import SchemeList from './pages/configuration/SchemeList'
import CategoryList from './pages/configuration/CategoryList'
import ProductList from './pages/configuration/ProductList'
import BinManagement from './pages/configuration/BinManagement'
import StatusOverview from './pages/status/StatusOverview'
import TransitionMatrix from './pages/status/TransitionMatrix'
import AutoTriggers from './pages/status/AutoTriggers'
import AuditTrail from './pages/status/AuditTrail'
import TransactionCatalogue from './pages/transactions/TransactionCatalogue'
import AuthFlow from './pages/transactions/AuthFlow'
import BalanceComponents from './pages/transactions/BalanceComponents'
import ManualPosting from './pages/transactions/ManualPosting'
import FeeConfiguration from './pages/fees/FeeConfiguration'
import CommissionEngine from './pages/fees/CommissionEngine'
import PenaltyRules from './pages/fees/PenaltyRules'
import FeeLifecycle from './pages/fees/FeeLifecycle'
import InterestConfig from './pages/interest/InterestConfig'
import InterestCalculator from './pages/interest/InterestCalculator'
import InterestPosting from './pages/interest/InterestPosting'
import CycleConfig from './pages/cycle/CycleConfig'
import PaymentProcessing from './pages/cycle/PaymentProcessing'
import CycleEndProcessing from './pages/cycle/CycleEndProcessing'
import DelinquencyConfig from './pages/delinquency/DelinquencyConfig'
import DelinquencyWorkflow from './pages/delinquency/DelinquencyWorkflow'
import ProductMigration from './pages/migration/ProductMigration'
import MigrationWorkflow from './pages/migration/MigrationWorkflow'
import RuleDefinitions from './pages/rules/RuleDefinitions'
import RuleManagement from './pages/rules/RuleManagement'

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(c => !c)} />
        <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <Header collapsed={sidebarCollapsed} />
          <main className="page-body">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/customers" element={<CustomerList />} />
              <Route path="/customers/new" element={<CustomerForm />} />
              <Route path="/customers/:id/edit" element={<CustomerForm />} />
              <Route path="/accounts" element={<AccountList />} />
              <Route path="/accounts/new" element={<AccountForm />} />
              <Route path="/accounts/:id/edit" element={<AccountForm />} />
              <Route path="/cards" element={<CardList />} />
              <Route path="/cards/new" element={<CardForm />} />
              <Route path="/cards/:id/edit" element={<CardForm />} />
              <Route path="/maker-checker" element={<PendingQueue />} />
              <Route path="/maker-checker/:id" element={<TransactionDetail />} />
              <Route path="/configuration/schemes" element={<SchemeList />} />
              <Route path="/configuration/categories" element={<CategoryList />} />
              <Route path="/configuration/products" element={<ProductList />} />
              <Route path="/configuration/bins" element={<BinManagement />} />
              <Route path="/status/overview" element={<StatusOverview />} />
              <Route path="/status/matrix" element={<TransitionMatrix />} />
              <Route path="/status/triggers" element={<AutoTriggers />} />
              <Route path="/status/audit" element={<AuditTrail />} />
              <Route path="/transactions/catalogue" element={<TransactionCatalogue />} />
              <Route path="/transactions/authflow" element={<AuthFlow />} />
              <Route path="/transactions/balance" element={<BalanceComponents />} />
              <Route path="/transactions/posting" element={<ManualPosting />} />
              <Route path="/fees/config" element={<FeeConfiguration />} />
              <Route path="/fees/commission" element={<CommissionEngine />} />
              <Route path="/fees/penalties" element={<PenaltyRules />} />
              <Route path="/fees/lifecycle" element={<FeeLifecycle />} />
              <Route path="/interest/config" element={<InterestConfig />} />
              <Route path="/interest/calculator" element={<InterestCalculator />} />
              <Route path="/interest/posting" element={<InterestPosting />} />
              <Route path="/cycle/config" element={<CycleConfig />} />
              <Route path="/cycle/payments" element={<PaymentProcessing />} />
              <Route path="/cycle/cycleend" element={<CycleEndProcessing />} />
              <Route path="/delinquency/config" element={<DelinquencyConfig />} />
              <Route path="/delinquency/workflow" element={<DelinquencyWorkflow />} />
              <Route path="/migration/rules" element={<ProductMigration />} />
              <Route path="/migration/workflow" element={<MigrationWorkflow />} />
              <Route path="/rules/definitions" element={<RuleDefinitions />} />
              <Route path="/rules/management" element={<RuleManagement />} />
            </Routes>
          </main>
        </div>
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-default)',
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
          },
        }}
      />
    </BrowserRouter>
  )
}
