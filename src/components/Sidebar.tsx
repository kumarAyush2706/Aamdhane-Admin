
interface SidebarProps {
  activeItem?: string;
  onItemClick?: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem = 'Active Vacancies', onItemClick }) => {
  const menuItems = [
    {
      id: 'Active Vacancies',
      label: 'Active Vacancies',
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5 21V3C5 2.46957 5.21071 1.96086 5.58579 1.58579C5.96086 1.21071 6.46957 1 7 1H15C15.5304 1 16.0391 1.21071 16.4142 1.58579C16.7893 1.96086 17 2.46957 17 3V21M5 21H17M5 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V13C1 12.4696 1.21071 11.9609 1.58579 11.5858C1.96086 11.2107 2.46957 11 3 11H5M17 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V10C21 9.46957 20.7893 8.96086 20.4142 8.58579C20.0391 8.21071 19.5304 8 19 8H17M9 5H13M9 9H13M9 13H13M9 17H13" stroke="#002B3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      ),
      hasNotification: false,
      count: 12
    },
    {
      id: 'My Batches',
      label: 'My Batches',
      icon: (
        <svg width="28" height="26" viewBox="0 0 28 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19 24.25V21.75C19 20.4239 18.4732 19.1521 17.5355 18.2145C16.5979 17.2768 15.3261 16.75 14 16.75H6.5C5.17392 16.75 3.90215 17.2768 2.96447 18.2145C2.02678 19.1521 1.5 20.4239 1.5 21.75V24.25M26.5 24.25V21.75C26.4992 20.6422 26.1304 19.566 25.4517 18.6904C24.773 17.8148 23.8227 17.1895 22.75 16.9125M19 1.9125C20.0755 2.18788 21.0288 2.81338 21.7095 3.69039C22.3903 4.5674 22.7598 5.64604 22.7598 6.75625C22.7598 7.86646 22.3903 8.9451 21.7095 9.82211C21.0288 10.6991 20.0755 11.3246 19 11.6M15.25 6.75C15.25 9.51142 13.0114 11.75 10.25 11.75C7.48858 11.75 5.25 9.51142 5.25 6.75C5.25 3.98858 7.48858 1.75 10.25 1.75C13.0114 1.75 15.25 3.98858 15.25 6.75Z" stroke="#002B3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      ),
      hasNotification: true,
      count: 5
    },
    {
      id: 'My Candidates',
      label: 'My Candidates',
      icon: (
        <svg width="28" height="21" viewBox="0 0 28 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.5 8.5V2.25C11.5 1.91848 11.6317 1.60054 11.8661 1.36612C12.1005 1.1317 12.4185 1 12.75 1H15.25C15.5815 1 15.8995 1.1317 16.1339 1.36612C16.3683 1.60054 16.5 1.91848 16.5 2.25V8.5M16.5 3.5C18.4891 3.5 20.3968 4.29018 21.8033 5.6967C23.2098 7.10322 24 9.01088 24 11V14.75M4 14.75V11C4 9.01088 4.79018 7.10322 6.1967 5.6967C7.60322 4.29018 9.51088 3.5 11.5 3.5M2.75 14.75H25.25C25.9404 14.75 26.5 15.3096 26.5 16V18.5C26.5 19.1904 25.9404 19.75 25.25 19.75H2.75C2.05964 19.75 1.5 19.1904 1.5 18.5V16C1.5 15.3096 2.05964 14.75 2.75 14.75Z" stroke="#002B3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      ),
      hasNotification: false,
      count: 28
    },
    {
      id: 'Support',
      label: 'Support',
      icon: (
        <svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 10.9H4.33333C4.9227 10.9 5.48793 11.1318 5.90468 11.5444C6.32143 11.9569 6.55556 12.5165 6.55556 13.1V16.4C6.55556 16.9835 6.32143 17.5431 5.90468 17.9556C5.48793 18.3682 4.9227 18.6 4.33333 18.6H3.22222C2.63285 18.6 2.06762 18.3682 1.65087 17.9556C1.23413 17.5431 1 16.9835 1 16.4V10.9ZM1 10.9C1 9.59991 1.25866 8.31256 1.7612 7.11143C2.26375 5.91031 3.00035 4.81894 3.92893 3.89964C4.85752 2.98034 5.95991 2.25111 7.17317 1.75359C8.38642 1.25607 9.68678 1 11 1C12.3132 1 13.6136 1.25607 14.8268 1.75359C16.0401 2.25111 17.1425 2.98034 18.0711 3.89964C18.9997 4.81894 19.7363 5.91031 20.2388 7.11143C20.7413 8.31256 21 9.59991 21 10.9M21 10.9V16.4M21 10.9H17.6667C17.0773 10.9 16.5121 11.1318 16.0953 11.5444C15.6786 11.9569 15.4444 12.5165 15.4444 13.1V16.4C15.4444 16.9835 15.6786 17.5431 16.0953 17.9556C16.5121 18.3682 17.0773 18.6 17.6667 18.6H18.7778C19.3671 18.6 19.9324 18.3682 20.3491 17.9556C20.7659 17.5431 21 16.9835 21 16.4M21 16.4V18.6C21 19.767 20.5317 20.8861 19.6983 21.7113C18.8648 22.5364 17.7343 23 16.5556 23H11" stroke="#002B3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      ),
      hasNotification: false,
      count: 0
    },
    {
      id: 'Settings',
      label: 'Settings',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      hasNotification: false,
      count: 0
    }
  ];

  const handleItemClick = (itemId: string) => {
    if (onItemClick) {
      onItemClick(itemId);
    }
  };

  return (
    <div className="w-72 h-screen bg-gradient-to-b from-white to-gray-50 border-r border-gray-200 flex flex-col shadow-lg">
      {/* Logo Section */}
      <div className="p-8  border-gray-100 bg-white">
        <div className="flex items-center justify-center">
          <img 
            src="/src/assets/logo.png" 
            alt="AamDhanE Logo" 
            className="h-8 w-auto drop-shadow-sm"
          />
        </div>
        
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-6 space-y-3">
        
        
        {menuItems.map((item) => {
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`w-full flex items-center px-4 py-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                isActive
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 shadow-sm border border-blue-100'
                  : 'text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-md'
              }`}
            >
              {/* Active indicator bar */}
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-r-full"></div>
              )}
              
              {/* Hover effect overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                isActive ? 'opacity-100' : ''
              }`}></div>
              
              {/* Icon */}
              <div className={`relative mr-4 transition-all duration-300 ${
                isActive 
                  ? 'text-blue-600 transform scale-110' 
                  : 'text-gray-400 group-hover:text-gray-600 group-hover:scale-105'
              }`}>
                {item.icon}
              </div>
              
              {/* Label */}
              <span className={`relative font-medium transition-all duration-300 ${
                isActive ? 'font-semibold text-blue-700' : 'font-medium'
              }`}>
                {item.label}
              </span>
              
              {/* Count Badge */}
              {item.count > 0 && (
                <div className={`ml-auto relative px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                  isActive 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                }`}>
                  {item.count}
                </div>
              )}
              
              {/* Notification dot */}
              {item.hasNotification && (
                <div className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-6 border-t border-gray-100 bg-white">
       
        
        <div className="text-xs text-gray-500 text-center pt-3 border-t border-gray-100">
          <p>© 2024 AamDhanE</p>
          <p className="mt-1">v2.1.0</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
