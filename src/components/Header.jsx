import { NavLink } from "react-router-dom"; // navlinks are cool, they track active state automatically which is good for styling!

/*Separated header componant that can be shared between pages */
function Header(){

    return (
        <header className="site-header">
            <div className="container">

                <h1 className="header-text">
                    Job Application Tracker
                </h1>

                <nav>
                    <NavLink to="/" >
                        Applications
                    </NavLink>

                    <NavLink to="/applications/new">
                        Add
                    </NavLink>
                </nav>

            </div>
        </header>
    );
}
export default Header;