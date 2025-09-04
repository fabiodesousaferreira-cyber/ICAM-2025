import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { brand: { blue:'#0b3b82', sky:'#0ea5e9', orange:'#f97316', teal:'#0ea5a8' } },
    borderRadius: { brand: '14px' }
  }},
  plugins: []
}
export default config
