import React, { useState, memo, useCallback } from 'react';
import { 
  Card, 
  Select, 
  InputNumber, 
  Button, 
  Space, 
  Typography, 
  Divider,
  ColorPicker,
  Input,
  Popconfirm,
  App
} from 'antd';
import { 
  PlusOutlined, 
  DeleteOutlined
} from '@ant-design/icons';
import { useStore } from '../store/useStore';
import type { ColorRule } from '../types';
import WeatherChart from './WeatherChart';

const { Option } = Select;
const { Title, Text } = Typography;

const DataSourceSidebar: React.FC = memo(() => {
  const { message } = App.useApp();
  const {
    dataSources,
    selectedDataSource,
    setSelectedDataSource,
    updateDataSource,
    addDataSource
  } = useStore();

  const [newRule, setNewRule] = useState<Partial<ColorRule>>({
    operator: '<',
    value: 0,
    color: '#ff4444'
  });

  const handleAddRule = useCallback(() => {
    if (!newRule.value || !newRule.color) {
      message.error('Please fill in all fields');
      return;
    }

    const rule: ColorRule = {
      id: `rule-${Date.now()}`,
      operator: newRule.operator!,
      value: newRule.value,
      color: newRule.color
    };

    const currentDS = dataSources.find(ds => ds.id === selectedDataSource);
    if (currentDS) {
      updateDataSource(selectedDataSource, {
        colorRules: [...currentDS.colorRules, rule]
      });
      setNewRule({ operator: '<', value: 0, color: '#ff4444' });
      message.success('Color rule added successfully!');
    }
  }, [newRule, dataSources, selectedDataSource, updateDataSource, message]);

  const handleRemoveRule = useCallback((ruleId: string) => {
    const currentDS = dataSources.find(ds => ds.id === selectedDataSource);
    if (currentDS) {
      updateDataSource(selectedDataSource, {
        colorRules: currentDS.colorRules.filter(rule => rule.id !== ruleId)
      });
      message.success('Color rule removed successfully!');
    }
  }, [dataSources, selectedDataSource, updateDataSource, message]);

  const handleAddDataSource = useCallback(() => {
    const newDataSource = {
      id: `datasource-${Date.now()}`,
      name: `Data Source ${dataSources.length + 1}`,
      field: 'temperature_2m',
      colorRules: []
    };
    addDataSource(newDataSource);
    setSelectedDataSource(newDataSource.id);
    message.success('Data source added successfully!');
  }, [dataSources.length, addDataSource, setSelectedDataSource, message]);

  const currentDataSource = dataSources.find(ds => ds.id === selectedDataSource);

  return (
    <div style={{ width: '300px', padding: '16px', backgroundColor: '#fafafa', height: '100%', overflowY: 'auto' }}>
      <Title level={4}>Data Sources</Title>
      
      <Space direction="vertical" style={{ width: '100%' }}>
        <div>
          <Text strong>Select Data Source:</Text>
          <Select
            style={{ width: '100%', marginTop: '8px' }}
            value={selectedDataSource}
            onChange={setSelectedDataSource}
          >
            {dataSources.map((ds) => (
              <Option key={ds.id} value={ds.id}>
                {ds.name}
              </Option>
            ))}
          </Select>
        </div>

        <Button 
          type="dashed" 
          icon={<PlusOutlined />}
          onClick={handleAddDataSource}
          style={{ width: '100%' }}
        >
          Add Data Source
        </Button>

        {currentDataSource && (
          <Card size="small" title="Data Source Configuration">
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <Text strong>Name:</Text>
                <Input
                  value={currentDataSource.name}
                  onChange={(e) => updateDataSource(selectedDataSource, { name: e.target.value })}
                  style={{ marginTop: '4px' }}
                />
              </div>
              
              <div>
                <Text strong>Field:</Text>
                <Select
                  style={{ width: '100%', marginTop: '4px' }}
                  value={currentDataSource.field}
                  onChange={(value) => updateDataSource(selectedDataSource, { field: value })}
                >
                  <Option value="temperature_2m">Temperature (°C)</Option>
                  <Option value="humidity">Humidity (%)</Option>
                  <Option value="precipitation">Precipitation (mm)</Option>
                  <Option value="wind_speed">Wind Speed (km/h)</Option>
                </Select>
              </div>
            </Space>
          </Card>
        )}

        {currentDataSource && (
          <Card size="small" title="Color Rules">
            <Space direction="vertical" style={{ width: '100%' }}>
              {currentDataSource.colorRules.length === 0 ? (
                <Text type="secondary">No color rules defined</Text>
              ) : (
                currentDataSource.colorRules.map((rule) => (
                  <div key={rule.id} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px',
                    padding: '8px',
                    border: '1px solid #d9d9d9',
                    borderRadius: '4px'
                  }}>
                    <div style={{ 
                      width: '20px', 
                      height: '20px', 
                      backgroundColor: rule.color,
                      borderRadius: '4px',
                      border: '1px solid #d9d9d9'
                    }} />
                    <Text>{rule.operator} {rule.value}</Text>
                    <Popconfirm
                      title="Delete this rule?"
                      onConfirm={() => handleRemoveRule(rule.id)}
                      okText="Yes"
                      cancelText="No"
                    >
                      <Button 
                        type="text" 
                        size="small" 
                        icon={<DeleteOutlined />} 
                        danger
                      />
                    </Popconfirm>
                  </div>
                ))
              )}

              <Divider />

              <div>
                <Text strong>Add New Rule:</Text>
                <Space style={{ width: '100%', marginTop: '8px' }}>
                  <Select
                    value={newRule.operator}
                    onChange={(value) => setNewRule({ ...newRule, operator: value })}
                    style={{ width: '80px' }}
                  >
                    <Option value="=">=</Option>
                    <Option value="<">&lt;</Option>
                    <Option value=">">&gt;</Option>
                    <Option value="<=">&lt;=</Option>
                    <Option value=">=">&gt;=</Option>
                  </Select>
                  
                  <InputNumber
                    value={newRule.value}
                    onChange={(value) => setNewRule({ ...newRule, value: value || 0 })}
                    style={{ width: '80px' }}
                  />
                  
                  <ColorPicker
                    value={newRule.color}
                    onChange={(color) => setNewRule({ ...newRule, color: color.toHexString() })}
                  />
                  
                  <Button 
                    type="primary" 
                    size="small"
                    icon={<PlusOutlined />}
                    onClick={handleAddRule}
                  >
                    Add
                  </Button>
                </Space>
              </div>
            </Space>
          </Card>
        )}

        {currentDataSource && currentDataSource.colorRules.length > 0 && (
          <Card size="small" title="Example Rules">
            <Space direction="vertical" style={{ width: '100%' }}>
              {currentDataSource.colorRules
                .sort((a, b) => a.value - b.value)
                .map((rule, index) => (
                  <div key={rule.id} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px' 
                  }}>
                    <div style={{ 
                      width: '16px', 
                      height: '16px', 
                      backgroundColor: rule.color,
                      borderRadius: '2px'
                    }} />
                    <Text style={{ fontSize: '12px' }}>
                      {index === 0 ? 'None' : `${currentDataSource.colorRules[index - 1].operator} ${currentDataSource.colorRules[index - 1].value}`} 
                      → {rule.operator} {rule.value} → {rule.color}
                    </Text>
                  </div>
                ))}
            </Space>
          </Card>
        )}

        {/* Weather Chart */}
        {currentDataSource && (
          <Card size="small" title="Weather Trend">
            <WeatherChart 
              data={[]} // This would be populated with actual weather data
              title="Temperature Trend (Last 24 Hours)"
            />
          </Card>
        )}
      </Space>
    </div>
  );
});

export default DataSourceSidebar; 