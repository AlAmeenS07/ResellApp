import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className="bg-blue-900 text-white py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

                    <div>
                        <h3 className="text-xl font-bold mb-4">Dekan</h3>
                        <p className="text-sm text-gray-300">
                            We are committed to delivering high-quality products to our customers. Stay connected and explore more.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-gray-300 text-sm">
                            <li><Link to="/" className="hover:text-white">Home</Link></li>
                            <li><Link to="/cart" className="hover:text-white">Cart</Link></li>
                            <li><Link to="/sellproduct" className="hover:text-white">Sell</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
                        <ul className="text-gray-300 text-sm space-y-2">
                            <li>Email: dekan@email.com</li>
                            <li>Phone: +91 8714382982</li>
                            <li>Address: Dekan group , Ernakulam , Kerala</li>
                        </ul>
                    </div>

                </div>

                <div className="mt-10 border-t border-blue-700 pt-4 text-center text-sm text-gray-400">
                    © {new Date().getFullYear()} Dekan. All rights reserved.
                </div>
            </div>
        </footer>
    )
}

export default Footer
