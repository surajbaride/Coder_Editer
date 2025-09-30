import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './ReactNativeDevice.css';

interface ReactNativeDeviceProps {
  code: string;
  isDark?: boolean;
}

const ReactNativeDevice: React.FC<ReactNativeDeviceProps> = ({ code, isDark = false }) => {
  const [deviceOrientation, setDeviceOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (code.trim()) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [code]);

  const toggleOrientation = () => {
    setDeviceOrientation(prev => prev === 'portrait' ? 'landscape' : 'portrait');
  };

  return (
    <motion.div 
      className="react-native-device"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="device-header">
        <div className="device-controls">
          <span className="device-icon">📱</span>
          <span className="device-title">React Native Device</span>
          <button 
            className="orientation-button"
            onClick={toggleOrientation}
            title="Toggle orientation"
          >
            {deviceOrientation === 'portrait' ? '🔄' : '🔄'}
          </button>
        </div>
      </div>

      <div className="device-container">
        <motion.div 
          className={`device-mockup ${deviceOrientation}`}
          animate={{ 
            rotate: deviceOrientation === 'landscape' ? 90 : 0,
            scale: deviceOrientation === 'landscape' ? 0.8 : 1
          }}
          transition={{ duration: 0.5 }}
        >
          <div className="device-screen">
            <div className="device-status-bar">
              <div className="status-left">
                <span className="time">9:41</span>
              </div>
              <div className="status-right">
                <span className="battery">🔋</span>
                <span className="signal">📶</span>
                <span className="wifi">📶</span>
              </div>
            </div>
            
            <div className="device-content">
              {isLoading ? (
                <motion.div 
                  className="loading-container"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="loading-spinner"></div>
                  <p>Loading React Native app...</p>
                </motion.div>
              ) : code.trim() ? (
                <motion.div 
                  className="app-preview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="app-content">
                    <h3>React Native App</h3>
                    <p>Your component would render here!</p>
                    <div className="sample-buttons">
                      <button className="sample-button">Button 1</button>
                      <button className="sample-button">Button 2</button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  className="empty-app"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="empty-icon">📱</div>
                  <p>Write React Native code to see it here!</p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="device-footer">
        <p className="device-hint">
          This is a mockup of how your React Native app would look on a device
        </p>
      </div>
    </motion.div>
  );
};

export default ReactNativeDevice;
