export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cyan: '#00B7D3',
        blue: '#135EA7',
        gray: '#6B7280',
        grayLight: '#E5E7EB',
        white: '#FFFFFF'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
}
