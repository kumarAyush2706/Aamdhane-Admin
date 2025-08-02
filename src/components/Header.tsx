interface HeaderProps {
  pageTitle?: string;
  onSearch?: (query: string) => void;
  onNotificationClick?: () => void;
  onProfileClick?: () => void;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  onNotificationClick,
  onProfileClick,
  onLogout,
}) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-end">
        {/* Right Section - Actions and User Profile */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button
            onClick={onNotificationClick}
            className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg
              width="30"
              height="31"
              viewBox="0 0 30 31"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.837 26.75C13.0564 27.13 13.372 27.4456 13.7521 27.665C14.1321 27.8844 14.5632 27.9999 15.002 27.9999C15.4408 27.9999 15.8719 27.8844 16.252 27.665C16.632 27.4456 16.9476 27.13 17.167 26.75M4.07952 19.6575C3.91622 19.8365 3.80846 20.0591 3.76934 20.2981C3.73021 20.5372 3.76142 20.7826 3.85915 21.0042C3.95688 21.2259 4.11694 21.4144 4.31984 21.5468C4.52274 21.6792 4.75974 21.7498 5.00202 21.75H25.002C25.2443 21.7501 25.4813 21.6798 25.6843 21.5476C25.8874 21.4155 26.0476 21.2272 26.1456 21.0056C26.2436 20.7841 26.2751 20.5389 26.2363 20.2997C26.1975 20.0606 26.09 19.8379 25.927 19.6587C24.2645 17.945 22.502 16.1238 22.502 10.5C22.502 8.51088 21.7118 6.60322 20.3053 5.1967C18.8988 3.79018 16.9911 3 15.002 3C13.0129 3 11.1052 3.79018 9.69872 5.1967C8.29219 6.60322 7.50202 8.51088 7.50202 10.5C7.50202 16.1238 5.73827 17.945 4.07952 19.6575Z"
                stroke="#002B3E"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>

          {/* Help/Support */}
          <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>

          {/* Divider */}
          <div className="w-px h-8 bg-gray-300"></div>

          {/* User Profile */}
          <button
            onClick={onProfileClick}
            className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="User avatar"
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-900">John Doe</p>
              <p className="text-xs text-gray-500">Recruiter</p>
            </div>
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="hidden md:block text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
