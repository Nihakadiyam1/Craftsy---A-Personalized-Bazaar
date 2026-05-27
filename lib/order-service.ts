import { kvGetJSON, kvSetJSON, redis } from "./kv"
import type { Order, OrderStatus, StatusChange, ShippingInfo } from "@/types/order"

function pad(n: number, size: number) {
  let s = String(n)
  while (s.length < size) s = "0" + s
  return s
}

export function generateOrderId(): string {
  return `ord_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

export function generateOrderNumber(date = new Date()): string {
  const yyyy = date.getFullYear()
  const mm = pad(date.getMonth() + 1, 2)
  const dd = pad(date.getDate(), 2)
  const suffix = pad(Math.floor(Math.random() * 10000), 4)
  return `CFT-${yyyy}${mm}${dd}-${suffix}`
}

const orderKey = (id: string) => `order:${id}`
const userOrdersKey = (userId: string) => `orders:user:${userId}` // list of IDs
const allOrdersKey = "orders:all" // list of IDs

export async function saveOrder(order: Order) {
  order.updatedAt = new Date().toISOString()
  await kvSetJSON(orderKey(order.id), order)
  // ensure the order id is in the user index and global index only once
  await redis.lrem(userOrdersKey(order.userId), 0, order.id)
  await redis.lpush(userOrdersKey(order.userId), order.id)

  await redis.lrem(allOrdersKey, 0, order.id)
  await redis.lpush(allOrdersKey, order.id)
}

export async function getOrder(id: string): Promise<Order | null> {
  return kvGetJSON<Order>(orderKey(id))
}

async function mgetOrdersByIds(ids: string[]): Promise<Order[]> {
  if (ids.length === 0) return []
  const keys = ids.map((id) => orderKey(id))
  const results = (await redis.mget<string[]>(...keys)) || []
  const orders: Order[] = []
  for (const v of results as any[]) {
    if (!v) continue
    try {
      const parsed = typeof v === "string" ? JSON.parse(v) : (v as Order)
      orders.push(parsed)
    } catch {
      // skip invalid
    }
  }
  return orders
}

export async function listUserOrders(
  userId: string,
  offset = 0,
  limit = 20,
): Promise<{ total: number; orders: Order[] }> {
  const ids = (await redis.lrange(userOrdersKey(userId), 0, -1)) || []
  const total = ids.length
  const pageIds = ids.slice(offset, offset + limit)
  const orders = await mgetOrdersByIds(pageIds)
  // sort by createdAt desc
  orders.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
  return { total, orders }
}

export async function listAllOrders(offset = 0, limit = 50): Promise<{ total: number; orders: Order[] }> {
  const ids = (await redis.lrange(allOrdersKey, 0, -1)) || []
  const total = ids.length
  const pageIds = ids.slice(offset, offset + limit)
  const orders = await mgetOrdersByIds(pageIds)
  orders.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
  return { total, orders }
}

export async function updateOrderStatus({
  id,
  newStatus,
  changedBy,
  reason,
}: {
  id: string
  newStatus: OrderStatus
  changedBy: StatusChange["changedBy"]
  reason?: string
}) {
  const order = await getOrder(id)
  if (!order) return null
  const change: StatusChange = {
    status: newStatus,
    changedBy,
    reason,
    timestamp: new Date().toISOString(),
  }
  order.status = newStatus
  order.statusHistory.push(change)
  await saveOrder(order)
  return order
}

export async function attachShipping({
  id,
  shipping,
}: {
  id: string
  shipping: ShippingInfo
}) {
  const order = await getOrder(id)
  if (!order) return null
  order.shipping = {
    ...order.shipping,
    ...shipping,
  }
  await saveOrder(order)
  return order
}
