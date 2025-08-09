import  { useState } from 'react';
import { addDailyTrack } from '../../service/progressService';

const ProgressForm = () => {
  const [date, setDate] = useState('');
  const [weight, setWeight] = useState('');
  const [member, setMember] = useState('');

  const handleSubmit = async () => {
    if (!date || !weight || !member) return alert('Fill all fields');
    await addDailyTrack({ date, weight, member });
    alert('Saved');
  };

  return (
    <div>
     <div> <input placeholder="Date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
       <div><input placeholder="Weight" value={weight} onChange={(e) => setWeight(e.target.value)} /></div>
      <div> <input placeholder="Name" value={member} onChange={(e) => setMember(e.target.value)} /></div>
      <button onClick={handleSubmit}>SAVE</button>
    </div>
  );
};

export default ProgressForm;