import { useLenis } from '../hooks/useLenis'
import CustomCursor from '../components/ui/CustomCursor'

/**
 * Root layout — initialises Lenis smooth scroll and renders custom cursor.
 */
export default function MainLayout({ children }) {
  useLenis()

  return (
    <>
      <CustomCursor />
      {children}
    </>
  )
}
