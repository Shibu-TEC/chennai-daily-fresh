const BASE = '/api'

async function req(method: string, path: string, body?: any, isFormData: boolean = false): Promise<any> {
  const opts: RequestInit = { method, credentials: 'include', headers: isFormData ? {} : { 'Content-Type': 'application/json' } }
  if (body) opts.body = isFormData ? body : JSON.stringify(body)
  const res = await fetch(BASE + path, opts)
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(err.error || res.statusText)
  }
  return res.json()
}

export const login    = (u: string, p: string) => req('POST', '/auth/login', { username: u, password: p })
export const logout   = ()     => req('POST', '/auth/logout')
export const getMe    = ()     => req('GET',  '/auth/me')

export const getProducts        = (p: any = {}) => req('GET', '/products?' + new URLSearchParams(p))
export const getProduct         = (id: any)     => req('GET', `/products/${id}`)
export const createProduct      = (fd: any)     => req('POST', '/products', fd, true)
export const updateProduct      = (id: any, fd: any) => req('PUT', `/products/${id}`, fd, true)
export const deleteProduct      = (id: any)     => req('DELETE', `/products/${id}`)

export const getCategories  = ()    => req('GET', '/categories')
export const createCategory = (fd: any)  => req('POST', '/categories', fd, true)
export const deleteCategory = (id: any)  => req('DELETE', `/categories/${id}`)

export const getCollections   = ()      => req('GET', '/collections')
export const getCollection    = (slug: string)  => req('GET', `/collections/${slug}`)

export const getOrders          = (p: any = {}) => req('GET', '/orders?' + new URLSearchParams(p))
export const getOrder           = (id: any)     => req('GET', `/orders/${id}`)
export const updateOrderStatus  = (id: any, s: string)  => req('PATCH', `/orders/${id}`, { status: s })
export const getDashboardStats  = ()       => req('GET', '/orders/dashboard-stats')
export const getLowStockProducts = ()      => req('GET', '/products?low_stock=true&page_size=10')

export const getCustomers    = (p: any = {}) => req('GET', '/accounts/customers?' + new URLSearchParams(p))
export const getCustomer     = (id: any)     => req('GET', `/accounts/customers/${id}`)
export const searchCustomer  = (phone: string)  => req('GET', `/accounts/customers/search?phone=${encodeURIComponent(phone)}`)

export const getPosProducts   = (p: any = {}) => req('GET', '/pos/products?' + new URLSearchParams(p))
export const searchPosProducts = (q: string)     => req('GET', `/pos/products?search=${encodeURIComponent(q)}&page_size=30`)

export const getBills   = (p: any = {}) => req('GET', '/billing/bills?' + new URLSearchParams(p))
export const getBill    = (id: any)     => req('GET', `/billing/bills/${id}`)
export const createBill = (d: any)      => req('POST', '/billing/bills', d)

export const getSubscriptionPlans = ()      => req('GET', '/subscriptions/plans')
export const getMySubscription   = ()      => req('GET', '/subscriptions/my-subscription')
export const subscribeToPlan     = (d: any) => req('POST', '/subscriptions/subscribe', d)
export const getMilkSubscriptions = ()     => req('GET', '/subscriptions/milk/my')
export const createMilkSubscription = (d: any) => req('POST', '/subscriptions/milk', d)
export const getCheckoutDiscount = ()      => req('GET', '/subscriptions/checkout-discount')
export const getSubscriptions     = (p: any = {})=> req('GET', '/accounts/subscriptions?' + new URLSearchParams(p))

export const updateProfile = (data: any)   => req('PUT', '/accounts/profile', data)
export const getAddresses = ()         => req('GET', '/accounts/addresses')
export const createAddress = (data: any)    => req('POST', '/accounts/addresses', data)
export const updateAddress = (id: any, d: any)   => req('PUT', `/accounts/addresses/${id}`, d)
export const deleteAddress = (id: any)      => req('DELETE', `/accounts/addresses/${id}`)
export const getMyOrders = ()          => req('GET', '/accounts/my-orders')
export const getMySourcing = ()        => req('GET', '/accounts/my-sourcing-requests')
export const createSourcingRequest = (d: any) => req('POST', '/accounts/sourcing-requests', d)
export const getSupportSettings = ()   => req('GET', '/accounts/support-settings')
export const updateSupportSettings = (d: any) => req('PUT', '/accounts/support-settings', d)
export const banUser = (id: any, banned: boolean)    => req('PATCH', `/accounts/customers/${id}/ban`, { is_banned: banned })
export const toggleCanComment = (id: any, v: boolean)=> req('PATCH', `/accounts/customers/${id}/can-comment`, { can_comment: v })

// Default export for store pages that use `api.get()`
const api = {
  get: async (url: string) => {
    const data = await req('GET', url)
    return { data }
  },
  post: async (url: string, body?: any) => {
    const data = await req('POST', url, body)
    return { data }
  }
}

export default api
