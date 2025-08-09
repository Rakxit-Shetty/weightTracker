import  { useState } from 'react';
import ProgressForm from '../features/progress/ProgressForm';
import Profile from '../features/profile/Profiles';
import Drawer from '../componets/Drawer';
import './Home.css'
const Home = () => {
   const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState({ name: '', weight: '' });
 const [showDrawer, setShowDrawer] = useState(false);
  return (
    <div className="mainLayout">
      <header>
        <h2>FITNESS</h2>
        <div onClick={() => setShowProfile(!showProfile)}>☰</div>
      </header>
      <Drawer isOpen={showProfile} onClose={() => setShowProfile(false)}>
        <h1>hello</h1>
      </Drawer>
      {/* {showProfile && <Profile name={user.name} weight={user.weight} />} */}
      <ProgressForm setUser={setUser} />
    </div>
  );
};

export default Home;