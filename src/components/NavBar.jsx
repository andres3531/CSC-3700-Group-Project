import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'

function NavBar() {
    const navigate = useNavigate()
    useLocation()

    const isLoggedIn = !!localStorage.getItem('accessToken')

    function handleLogout() {
        localStorage.removeItem('accessToken')
        navigate('/login', { replace: true })
    }

    return (
        <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
            <div className='container-fluid'>
                <Link className='navbar-brand' to='/'>Aurora CS Course Scheduler</Link>

                <button className='navbar-toggler' type='button'
                        data-bs-toggle='collapse'
                        data-bs-target='#navbarNav'>
                    <span className='navbar-toggler-icon'></span>
                </button>

                <div className='collapse navbar-collapse' id='navbarNav'>
                    <ul className='navbar-nav ms-auto'>
                        <li className='nav-item'>
                            <NavLink className='nav-link' to='/' end>
                                Home
                            </NavLink>
                        </li>

                        <li className='nav-item'>
                            <NavLink className='nav-link' to='/about'>
                                About
                            </NavLink>
                        </li>

                        {isLoggedIn ? (
                            <li className='nav-item'>
                                <button
                                    className='btn btn-outline-light ms-2'
                                    onClick={handleLogout}>
                                    Logout
                                </button>
                            </li>
                        ) : (
                            <>
                                <li className='nav-item'>
                                    <NavLink className='nav-link' to='/login'>
                                        Login
                                    </NavLink>
                                </li>

                                <li className='nav-item'>
                                    <NavLink className='nav-link' to='/register'>
                                        Register
                                    </NavLink>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default NavBar
