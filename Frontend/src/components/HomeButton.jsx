import { Link } from 'react-router'
import './home-button.scss'

const HomeButton = () => (
  <Link className='home-button' to='/' aria-label='Go to home page' title='Home'>
    <svg viewBox='0 0 24 24' aria-hidden='true' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
      <path d='m3 10 9-7 9 7' />
      <path d='M5 9v11h14V9' />
      <path d='M9 20v-6h6v6' />
    </svg>
  </Link>
)

export default HomeButton