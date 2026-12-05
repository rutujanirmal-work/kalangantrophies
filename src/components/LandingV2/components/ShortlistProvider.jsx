import { V2_PRODUCTS } from '../constants/productsContent'
import { useShortlist } from '../hooks/useShortlist'
import { ShortlistContext } from '../hooks/shortlistContext'
import ShortlistTray from './ShortlistTray'

const byId = Object.fromEntries(V2_PRODUCTS.map((p) => [p.id, p]))

// Holds the page-wide shortlist and shows the floating tray whenever it has items.
function ShortlistProvider({ children }) {
  const shortlist = useShortlist()
  const trayItems = shortlist.items.map(({ id, qty }) => ({ product: byId[id], qty }))

  return (
    <ShortlistContext.Provider value={shortlist}>
      {children}
      <ShortlistTray items={trayItems} onRemove={shortlist.remove} onClear={shortlist.clear} />
    </ShortlistContext.Provider>
  )
}

export default ShortlistProvider
