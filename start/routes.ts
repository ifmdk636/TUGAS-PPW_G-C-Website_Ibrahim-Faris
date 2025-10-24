/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/
import router from '@adonisjs/core/services/router'

router.on('/').render('pages/home', { title: 'Home' })
router.on('/login').render('pages/sign-in', { title: 'Login' })
router.on('/men').render('pages/men', { title: 'Men' })
router.on('/women').render('pages/women', { title: 'Women'})
router.on('/wishlist').render('pages/wishlist', { title: 'Wishlist'})
router.on('/home-user').render('pages/home-user', { title: 'User'})
router.on('/kid').render('pages/kids', { title: 'Kids'})

