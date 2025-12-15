import React from 'react'

const Footer = () => {
  return (
    <footer className="py-10 bg-gray-950 border-t border-gray-800 mt-10">
        <div className="container mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} BBStore. All rights reserved. | Built with ❤️ and Code.
            </p>
        </div>
    </footer>
  )
}

export default Footer
