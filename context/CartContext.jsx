import { createContext, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.items[action.item.id]
      const qty = (existing?.qty || 0) + 1
      return {
        ...state,
        items: {
          ...state.items,
          [action.item.id]: { item: action.item, qty }
        }
      }
    }
    case 'decrement': {
      const existing = state.items[action.id]
      if (!existing) return state
      const qty = existing.qty - 1
      if (qty <= 0) {
        const copy = { ...state.items }
        delete copy[action.id]
        return { ...state, items: copy }
      }
      return {
        ...state,
        items: {
          ...state.items,
          [action.id]: { ...existing, qty }
        }
      }
    }
    case 'remove': {
      const copy = { ...state.items }
      delete copy[action.id]
      return { ...state, items: copy }
    }
    case 'clear':
      return { items: {} }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: {} })

  const api = useMemo(() => {
    const entries = Object.values(state.items)
    const totalItems = entries.reduce((n, e) => n + e.qty, 0)
    const totalPrice = entries.reduce((sum, e) => sum + e.qty * e.item.price, 0)
    return {
      items: entries,
      totalItems,
      totalPrice,
      addItem: (item) => dispatch({ type: 'add', item }),
      decrementItem: (id) => dispatch({ type: 'decrement', id }),
      removeItem: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' })
    }
  }, [state])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
