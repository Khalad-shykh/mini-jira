const Header = () => {
    return (
        <header className="header">
            <div className="logo">
                Mini Jira
            </div>

            <div className="header-right">
                <input
                    type="text"
                    placeholder="Search..."
                    className="search-input"
                />

                <div className="user-avatar">
                    KS
                </div>
            </div>
        </header>
    );
};

export default Header;