import Sidebar from './sidebar';
import './userNotFound.css';

function UserNotFound() {
    return (
        <div className="mainContainer">
            <div className="sidebarContainer">
                <Sidebar />
            </div>

            <div className="messageContainer">
                <div className="lockCard" role="status" aria-live="polite">
                    <div className="lockBadge" aria-hidden="true">
                    <svg
                        viewBox="0 0 24 24"
                        width="28"
                        height="28"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="9.5" />
                        <circle cx="9" cy="14.5" r="0.9" fill="currentColor" stroke="none" />
                        <circle cx="15" cy="14.5" r="0.9" fill="currentColor" stroke="none" />
                        <path d="M8.5 9.5a4 4 0 0 1 7 0" />
                    </svg>
                    </div>

                    <p className="message">SORRY, THIS PROFILE IS SHY</p>
                    <p className="subtext">
                        NOPE · NOT TODAY
                    </p>
                </div>
            </div>
        </div>
    );
}

export default UserNotFound;