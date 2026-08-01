import React from 'react'
import { Link } from 'react-router'
import './Header.css'

function Header() {
	return (
		<header>
			<Link to="/">Home</Link>
		</header>
	)
}

export default Header