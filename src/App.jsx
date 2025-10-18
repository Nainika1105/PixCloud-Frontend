import { useState } from 'react';
import './App.css';

const Dashboard = ({ user, photos, onPhotoUpload, onLogout }) => {
  const [selectedTab, setSelectedTab] = useState('photos');

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">PhotoShare</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">{user.email}</span>
              <label 
                htmlFor="photo-upload"
                className="px-4 py-2 bg-primary hover:bg-secondary text-white rounded-lg cursor-pointer transition-colors"
              >
                Upload Photo
              </label>
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setSelectedTab('photos')}
                className={`${
                  selectedTab === 'photos'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Photos
              </button>
              <button
                onClick={() => setSelectedTab('stats')}
                className={`${
                  selectedTab === 'stats'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Stats
              </button>
            </nav>
          </div>

          <div className="p-6">
            {selectedTab === 'photos' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {photos.map(photo => (
                  <div key={photo.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                    <img src={photo.url} alt={photo.caption} className="w-full h-48 object-cover" />
                    <div className="p-4">
                      <p className="text-gray-800">{photo.caption}</p>
                    </div>
                  </div>
                ))}
                {photos.length === 0 && (
                  <div className="col-span-full text-center py-12">
                    <p className="text-gray-500 text-lg">No photos yet. Start sharing!</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-primary to-secondary p-6 rounded-xl text-white">
                  <h3 className="text-xl font-semibold mb-2">Total Photos</h3>
                  <p className="text-3xl font-bold">{photos.length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-400 to-green-600 p-6 rounded-xl text-white">
                  <h3 className="text-xl font-semibold mb-2">Latest Upload</h3>
                  <p className="text-lg">
                    {photos.length > 0 
                      ? new Date(photos[photos.length - 1].id).toLocaleDateString()
                      : 'No uploads yet'}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-400 to-purple-600 p-6 rounded-xl text-white">
                  <h3 className="text-xl font-semibold mb-2">Account Status</h3>
                  <p className="text-lg">Active</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(credentials);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Welcome to PhotoShare
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Share your moments with the world
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <input
                type="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                placeholder="Email address"
                value={credentials.email}
                onChange={(e) => setCredentials({...credentials, email: e.target.value})}
              />
            </div>
            <div>
              <input
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                placeholder="Password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [photos, setPhotos] = useState([]);

  const handleLogin = (credentials) => {
    // TODO: Implement actual authentication
    setIsLoggedIn(true);
    setUser({ email: credentials.email });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setPhotos([]);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos([...photos, {
          id: Date.now(),
          url: reader.result,
          caption: file.name
        }]);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard 
          user={user}
          photos={photos}
          onPhotoUpload={handlePhotoUpload}
          onLogout={handleLogout}
        />
      )}
      <input
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        id="photo-upload"
        className="hidden"
      />
    </div>
  );
}

export default App
