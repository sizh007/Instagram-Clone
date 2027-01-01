import Sidebar from './sidebar';

import './notFound.css'

function NotFound() {
    return (
        <div className="mainContainer">
            <div className="sideBar">
                <Sidebar />
            </div>
            <div className="notFoundContainer">
                <p className="errorCode">404 ERROR</p>
                <p className="errorMessage">Page Not Found</p>
            </div>
        </div>
    );
}

export default NotFound