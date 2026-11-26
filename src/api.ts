import axios from 'axios'
import type { Loan, Material, Page } from './types'

const TOKEN_KEY = 'token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const saveToken = (token: string) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const url: string = error.config?.url ?? ''
    if (status === 401 && !url.startsWith('/auth/')) {
      clearToken()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export async function register(name: string, email: string, password: string) {
  await api.post('/auth/register', { name, email, password })
}

export async function login(email: string, password: string): Promise<string> {
  const res = await api.post<{ token: string }>('/auth/login', { email, password })
  return res.data.token
}

export async function getMaterials(page: number, size = 5): Promise<Page<Material>> {
  const res = await api.get<Page<Material>>('/materials', { params: { page, size } })
  return res.data
}

export async function getMaterial(id: string): Promise<Material> {
  const res = await api.get<Material>(`/materials/${id}`)
  return res.data
}

export async function createLoan(materialId: string, days: number): Promise<Loan> {
  const res = await api.post<Loan>(`/materials/${materialId}/loans`, { days })
  return res.data
}

export async function getMyLoans(): Promise<Loan[]> {
  const res = await api.get<Loan[]>('/me/loans')
  return res.data
}

export async function returnLoan(loanId: number): Promise<Loan> {
  const res = await api.patch<Loan>(`/loans/${loanId}/return`)
  return res.data
}
