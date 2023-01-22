import { lazy } from "react"

const Login = lazy(() => import("../../views/authentication/Login"))
const Register = lazy(() => import("../../views/authentication/Register"))
const ForgotPassword = lazy(() => import("../../views/authentication/ForgotPassword"))
const ResetPasswordCover = lazy(() => import("../../views/authentication/ResetPasswordCover"))
const UserGuideCategoryQuestion = lazy(() => import("../../views/user-guide/KnowledgeBaseCategoryQuestion"))
const UserGuideCategory = lazy(() => import("../../views/user-guide/KnowledgeBaseCategory"))
const UserGuide = lazy(() => import("../../views/user-guide/KnowledgeBase"))
const Faq = lazy(() => import("../../views/faq"))
const Pricing = lazy(() => import("../../views/pricing"))
const Profile = lazy(() => import("../../views/account-settings"))
const Dashboard = lazy(() => import("../../views/dashboard"))
const Bill = lazy(() => import("")) //import("../../views/roster/bill"))
const Roster = lazy(() => import("../../views/roster"))
const Sales = lazy(() => import("../../views/sales"))
const Attendance = lazy(() => import("../../views/attendance"))
const Expenses = lazy(() => import("../../views/expenses"))
const Reports = lazy(() => import("../../views/reports"))
const Calendar = lazy(() => import("../../views/calendar"))
const Accounts = lazy(() => import("../../views/accounts"))
const CustomerGroups = lazy(() => import("../../views/customers/groups"))
const CustomerFormCard = lazy(() => import("../../views/customers/CustomerFormCard"))
const Customers = lazy(() => import("../../views/customers"))
const EmployeeForm = lazy(() => import("../../views/employees/EmployeeForm"))
const EmployeeProfile = lazy(() => import("../../views/employees/EmployeeProfile"))
const Employees = lazy(() => import("../../views/employees"))
const ScheduleForm = lazy(() => import("../../views/system/business-hours/ScheduleForm"))
const BusinessHours = lazy(() => import("../../views/system/business-hours"))
const DateTypes = lazy(() => import("../../views/system/date-types"))
const DocumentTypes = lazy(() => import("../../views/system/document-types"))
const DiscountForm = lazy(() => import("../../views/system/discounts/DiscountForm"))
const Discounts = lazy(() => import("../../views/system/discounts"))
const SystemExpenses = lazy(() => import("../../views/system/expenses"))
const Groups = lazy(() => import("../../views/system/inventory/groups"))
const StockItemsForm = lazy(() => import("../../views/system/inventory/StockItemsForm"))
const ProductForm = lazy(() => import("../../views/system/inventory/ProductForm"))
const Inventory = lazy(() => import("../../views/system/inventory"))
const Marketing = lazy(() => import("../../views/system/marketing"))
const PromotionForm = lazy(() => import("../../views/system/promotions/PromotionForm"))
const Promotions = lazy(() => import("../../views/system/promotions"))
const SurveySummary = lazy(() => import("../../views/system/surveys/manual/Summary"))
const SurveyResponses = lazy(() => import("../../views/system/surveys/questionnaire/Responses"))
const Questionnaire = lazy(() => import("../../views/system/surveys/questionnaire/Questionnaire"))
const Surveys = lazy(() => import("../../views/system/surveys"))
const ServiceGroups = lazy(() => import("../../views/system/services/groups"))
const ServiceFormCard = lazy(() => import("../../views/system/services/ServiceFormCard"))
const Services = lazy(() => import("../../views/system/services"))
const Setup = lazy(() => import("../../views/system/setup"))
const Users = lazy(() => import("../../views/system/users"))
const System = lazy(() => import("../../views/system"))
const Error = lazy(() => import("../../views/misc/Error"))

// ** Paulina Care
export const ROUTE_PAULINA = "https://paulina.care"
export const ROUTE_PRIVACY_POLICY = "/privacy-policy"
export const ROUTE_TERMS_AND_CONDITIONS = "/terms-and-conditions"

// ** Routes
export const ROUTE_LOGIN = "/login"
export const ROUTE_REGISTER = "/register"
export const ROUTE_FORGOT_PASSWORD = "/forgot-password"
export const ROUTE_RESET_PASSWORD = "/reset-password"
export const ROUTE_USER_GUIDE_CATEGORY_QUESTION = "/user-guide/:category/:question"
export const ROUTE_USER_GUIDE_CATEGORY = "/user-guide/:category"
export const ROUTE_USER_GUIDE = "/user-guide"
export const ROUTE_FAQ = "/faq"
export const ROUTE_PRICING = "/pricing"
export const ROUTE_USER_PROFILE = "/profile"
export const ROUTE_DASHBOARD = "/dashboard"
export const ROUTE_BILL = "/roster/bill/:bookingId"
export const ROUTE_ROSTER = "/roster"
export const ROUTE_SALES = "/sales"
export const ROUTE_ATTENDANCE = "/attendance"
export const ROUTE_EXPENSES = "/expenses"
export const ROUTE_REPORTS = "/reports"
export const ROUTE_CALENDAR = "/calendar"
export const ROUTE_ACCOUNTS = "/accounts"
export const ROUTE_CUSTOMERS_GROUPS = "/customers/groups"
export const ROUTE_CUSTOMERS_SERVICE = "/customers/:customerId"
export const ROUTE_CUSTOMERS = "/customers"
export const ROUTE_EMPLOYEES_EMPLOYEE = "/employees/:employeeId"
export const ROUTE_EMPLOYEES_PROFILE = "/employees/profile/:id"
export const ROUTE_EMPLOYEES = "/employees"
export const ROUTE_SYSTEM_DATES = "/system/date-types"
export const ROUTE_SYSTEM_DOCUMENT_TYPES = "/system/document-types"
export const ROUTE_SYSTEM_DISCOUNTS_DISCOUNT = "/system/discounts/:discountId"
export const ROUTE_SYSTEM_DISCOUNTS = "/system/discounts"
export const ROUTE_SYSTEM_EXPENSES = "/system/expenses"
export const ROUTE_SYSTEM_INVENTORY_GROUPS = "/system/inventory/groups"
export const ROUTE_SYSTEM_INVENTORY_ITEMS = "/system/inventory/:productId/items"
export const ROUTE_SYSTEM_INVENTORY_PRODUCT = "/system/inventory/:productId"
export const ROUTE_SYSTEM_INVENTORY = "/system/inventory"
export const ROUTE_SYSTEM_MARKETING = "/system/marketing"
export const ROUTE_SYSTEM_PROMOTIONS_PROMOTION = "/system/promotions/:promotionId"
export const ROUTE_SYSTEM_PROMOTIONS = "/system/promotions"
export const ROUTE_SYSTEM_QUESTIONNAIRES_SUMMARY = "/system/questionnaires/summaries/:summaryId"
export const ROUTE_SYSTEM_QUESTIONNAIRES_RESPONSES = "/system/questionnaires/:questionnaireId/responses"
export const ROUTE_SYSTEM_QUESTIONNAIRES_QUESTIONNAIRE = "/system/questionnaires/:questionnaireId"
export const ROUTE_SYSTEM_QUESTIONNAIRES = "/system/questionnaires"
export const ROUTE_SYSTEM_SCHEDULES_SCHEDULE = "/system/schedules/:scheduleId"
export const ROUTE_SYSTEM_SCHEDULES = "/system/schedules"
export const ROUTE_SYSTEM_SERVICES_GROUPS = "/system/services/groups"
export const ROUTE_SYSTEM_SERVICES_SERVICE = "/system/services/:serviceId"
export const ROUTE_SYSTEM_SERVICES = "/system/services"
export const ROUTE_SYSTEM_SETUP = "/system/setup"
export const ROUTE_SYSTEM_SURVEYS = "/system/surveys"
export const ROUTE_SYSTEM_USERS = "/system/users"
export const ROUTE_SYSTEM = "/system"
export const ROUTE_ERROR = "/error"

export const PaulinaRoutes = [
    {
        path: ROUTE_LOGIN,
        element: <Login />,
        meta: { publicRoute: true, layout: "blank", restricted: true }
    },
    {
        path: ROUTE_REGISTER,
        element: <Register />,
        meta: { publicRoute: true, layout: "blank", restricted: true }
    },
    {
        path: ROUTE_FORGOT_PASSWORD,
        element: <ForgotPassword />,
        meta: { publicRoute: true, layout: "blank", restricted: true }
    },
    {
        path: ROUTE_RESET_PASSWORD,
        element: <ResetPasswordCover />,
        meta: { layout: "blank" }
    },
    {
        path: ROUTE_USER_GUIDE_CATEGORY_QUESTION,
        element: <UserGuideCategoryQuestion />
    },
    {
        path: ROUTE_USER_GUIDE_CATEGORY,
        element: <UserGuideCategory />
    },
    {
        path: ROUTE_USER_GUIDE,
        element: <UserGuide />
    },
    {
        path: ROUTE_FAQ,
        element: <Faq />
    },
    {
        path: ROUTE_PRICING,
        element: <Pricing />
    },
    {
        path: ROUTE_USER_PROFILE,
        element: <Profile />,
        meta: { action: "dashboard", resource: "dashboard" }
    },
    {
        path: ROUTE_DASHBOARD,
        element: <Dashboard />,
        meta: { action: "dashboard", resource: "dashboard" }
    },
    {
        path: ROUTE_BILL,
        element: <Bill />,
        meta: { action: "roster", resource: "roster" }
    },
    {
        path: ROUTE_ROSTER,
        element: <Roster />,
        meta: { action: "roster", resource: "roster" }
    },
    {
        path: ROUTE_SALES,
        element: <Sales />,
        meta: { action: "sales", resource: "sales" }
    },
    {
        path: ROUTE_ATTENDANCE,
        element: <Attendance />,
        meta: { action: "attendance", resource: "attendance" }
    },
    {
        path: ROUTE_EXPENSES,
        element: <Expenses />,
        meta: { action: "expenses", resource: "expenses" }
    },
    {
        path: ROUTE_REPORTS,
        element: <Reports />,
        meta: { action: "reports", resource: "reports" }
    },
    {
        path: ROUTE_CALENDAR,
        element: <Calendar />,
        meta: { action: "calendar", resource: "calendar" }
    },
    {
        path: ROUTE_ACCOUNTS,
        element: <Accounts />,
        meta: { action: "accounts", resource: "accounts" }
    },
    {
        path: ROUTE_CUSTOMERS,
        element: <Customers />,
        meta: { action: "customers", resource: "customers" }
    },
    {
        path: ROUTE_CUSTOMERS_GROUPS,
        element: <CustomerGroups />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_CUSTOMERS_SERVICE,
        element: <CustomerFormCard />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_CUSTOMERS,
        element: <Customers />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_EMPLOYEES_PROFILE,
        element: <EmployeeProfile />,
        meta: { action: "employees", resource: "employees" }
    },
    {
        path: ROUTE_EMPLOYEES_EMPLOYEE,
        element: <EmployeeForm />,
        meta: { action: "employees", resource: "employees" }
    },
    {
        path: ROUTE_EMPLOYEES,
        element: <Employees />,
        meta: { action: "employees", resource: "employees" }
    },
    {
        path: ROUTE_SYSTEM_SCHEDULES_SCHEDULE,
        element: <ScheduleForm />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SCHEDULES,
        element: <BusinessHours />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_DATES,
        element: <DateTypes />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_DOCUMENT_TYPES,
        element: <DocumentTypes />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_DISCOUNTS_DISCOUNT,
        element: <DiscountForm />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_DISCOUNTS,
        element: <Discounts />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_EXPENSES,
        element: <SystemExpenses />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_INVENTORY_GROUPS,
        element: <Groups />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_INVENTORY_ITEMS,
        element: <StockItemsForm />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_INVENTORY_PRODUCT,
        element: <ProductForm />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_INVENTORY,
        element: <Inventory />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_MARKETING,
        element: <Marketing />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_PROMOTIONS_PROMOTION,
        element: <PromotionForm />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_PROMOTIONS,
        element: <Promotions />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_QUESTIONNAIRES_SUMMARY,
        element: <SurveySummary />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_QUESTIONNAIRES_RESPONSES,
        element: <SurveyResponses />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_QUESTIONNAIRES_QUESTIONNAIRE,
        element: <Questionnaire />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_QUESTIONNAIRES,
        element: <Surveys />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SERVICES_GROUPS,
        element: <ServiceGroups />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SERVICES_SERVICE,
        element: <ServiceFormCard />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SERVICES,
        element: <Services />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_SETUP,
        element: <Setup />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM_USERS,
        element: <Users />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_SYSTEM,
        element: <System />,
        meta: { action: "system", resource: "system" }
    },
    {
        path: ROUTE_ERROR,
        element: <Error />,
        meta: { layout: "blank" }
    }
]
