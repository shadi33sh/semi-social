'use client'
import React, { useState, useEffect } from 'react';
import echo from '@/echo'; // Import the Echo configuration
function Page() {
  const [data, setData] = useState(false);

  useEffect(() => {
    if (echo) {
      const channel = echo.private('user.3')
      
      channel.listen('.new-post', (eventData) => {
        console.log('Event data received:', eventData);
        setData(true);
      });

      return () => {
        echo.leave('user.3')
      };
    }
  }, []);
  
  return (
    <div className="flex items-center justify-center bg-black text-white h-screen">
      {data ? <h2>Event happened</h2> : <h2>Waiting...</h2>}
    </div>
  );
}

export default Page;
