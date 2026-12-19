import type { AccountProfile, Product, VerificationStatus } from '../types/catalog.ts'
import { supplierSnapshotFromProfile } from './accounts.ts'

export function mergeSupplierSnapshotWithProfile(
  product: Product,
  liveProfile: AccountProfile,
  products: Product[],
): Product {
  const snapshot = supplierSnapshotFromProfile(liveProfile)
  const { profile: _profile, ...publicSnapshot } = snapshot
  const supplierId = product.supplier.id
  return {
    ...product,
    supplier: {
      ...product.supplier,
      ...publicSnapshot,
      supplierSlug: product.supplier.supplierSlug,
      products_count: products.filter((entry) => entry.supplier?.id === supplierId).length,
    },
  }
}

export function mergeProductsWithSupplierProfiles(
  products: Product[],
  accounts: AccountProfile[],
  activeProfile: AccountProfile | null = null,
): Product[] {
  return products.map((product) => {
    const supplierId = product.supplier?.id
    if (!supplierId) return product
    const liveProfile =
      accounts.find((account) => account.id === supplierId && account.role === 'supplier') ||
      (activeProfile?.id === supplierId ? activeProfile : null)
    return liveProfile ? mergeSupplierSnapshotWithProfile(product, liveProfile, products) : product
  })
}

export function isSupplierUser(user: { role?: unknown } | null | undefined): boolean {
  return user?.role === 'supplier'
}

export function isBuyerUser(user: { role?: unknown } | null | undefined): boolean {
  return user?.role === 'buyer'
}

export function canAccessSupplierWorkspace(user: { role?: unknown } | null | undefined): boolean {
  return isSupplierUser(user)
}

export function canAccessBuyerWorkspace(user: { role?: unknown } | null | undefined): boolean {
  return isBuyerUser(user)
}

export function effectiveVerificationStatus(
  profile: AccountProfile | null | undefined,
): VerificationStatus {
  const status = profile?.verification_status
  return status === 'verified' || status === 'rejected' ? status : 'pending'
}
