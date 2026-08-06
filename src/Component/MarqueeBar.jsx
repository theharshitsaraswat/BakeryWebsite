import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './MarqueeBar.css';

const MarqueeBar = () => {
  const [marqueeData, setMarqueeData] = useState({
    isActive: false,
    text: ""
  });

  useEffect(() => {
    const fetchMarqueeSettings = async () => {
      try {
        const res = await axios.get('https://bakery-api-jxwt.onrender.com/api/about');
        if (res.data.success && res.data.data) {
          setMarqueeData({
            isActive: res.data.data.isMarqueeActive,
            text: res.data.data.marqueeText
          });
        }
      } catch (error) {
        console.error("Error fetching marquee data:", error);
      }
    };

    fetchMarqueeSettings();
  }, []);

  // Agar admin ne toggle OFF kiya hai, toh component kuch return nahi karega (hide ho jayega)
  if (!marqueeData.isActive || !marqueeData.text) return null;

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        <span>{marqueeData.text}</span>
      </div>
    </div>
  );
};

export default MarqueeBar;