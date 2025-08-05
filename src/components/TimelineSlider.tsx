import React, { useCallback, useMemo, memo } from 'react';
import { Range } from 'react-range';
import { Button, Space, Typography } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';
import { useStore } from '../store/useStore';

const { Text } = Typography;

const TimelineSlider: React.FC = memo(() => {
  const {
    timelineRange,
    isRangeMode,
    setTimelineRange,
    toggleRangeMode
  } = useStore();

  // Convert dates to timestamps for the slider
  const timelineValues = useMemo(() => {
    const start = timelineRange.start.getTime();
    const selected = timelineRange.selectedHour?.getTime() || start;
    
    if (isRangeMode) {
      return [start, selected];
    } else {
      return [selected];
    }
  }, [timelineRange, isRangeMode]);

  const handleChange = useCallback((values: number[]) => {
    if (isRangeMode) {
      const [start, end] = values;
      setTimelineRange({
        start: new Date(start),
        end: new Date(end),
        selectedHour: new Date(end)
      });
    } else {
      const [selected] = values;
      setTimelineRange({
        ...timelineRange,
        selectedHour: new Date(selected)
      });
    }
  }, [isRangeMode, timelineRange, setTimelineRange]);

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ padding: '16px', backgroundColor: '#f5f5f5', borderBottom: '1px solid #d9d9d9' }}>
      <Space direction="vertical" style={{ width: '100%' }}>
        <Space align="center">
          <ClockCircleOutlined />
          <Text strong>Timeline Slider</Text>
          <Button 
            size="small" 
            type={isRangeMode ? 'primary' : 'default'}
            onClick={toggleRangeMode}
          >
            {isRangeMode ? 'Range Mode' : 'Single Mode'}
          </Button>
        </Space>
        
        <div style={{ padding: '0 16px' }}>
          <Range
            step={60 * 60 * 1000} // 1 hour in milliseconds
            min={timelineRange.start.getTime()}
            max={timelineRange.end.getTime()}
            values={timelineValues}
            onChange={handleChange}
            renderTrack={useCallback(({ props, children }) => (
              <div
                {...props}
                style={{
                  ...props.style,
                  height: '6px',
                  width: '100%',
                  backgroundColor: '#ddd',
                  borderRadius: '3px'
                }}
              >
                {children}
              </div>
            ), [])}
            renderThumb={useCallback(({ props }) => (
              <div
                {...props}
                style={{
                  ...props.style,
                  height: '20px',
                  width: '20px',
                  backgroundColor: '#1890ff',
                  borderRadius: '50%',
                  border: '2px solid #fff',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
              />
            ), [])}
          />
        </div>
        
        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
          <Text type="secondary">
            Start: {formatDate(timelineRange.start.getTime())}
          </Text>
          {isRangeMode ? (
            <Text type="secondary">
              End: {formatDate(timelineRange.selectedHour?.getTime() || timelineRange.end.getTime())}
            </Text>
          ) : (
            <Text type="secondary">
              Selected: {formatTime(timelineRange.selectedHour?.getTime() || timelineRange.start.getTime())}
            </Text>
          )}
        </Space>
      </Space>
    </div>
  );
});

export default TimelineSlider; 