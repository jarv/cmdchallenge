import './css/highlight-js-10.0.0-railscasts.min.css'
import './sass/cmdchallenge.scss'
import './sass/command-input.scss'
import { startApp } from './app.js'

if (Math.random() >= 0.8) {
  const promoLink = document.getElementById('promo-link')
  promoLink.href = 'https://borderrace.com'
  promoLink.textContent = 'Test your USA state geography with borderrace!'
}

startApp()
