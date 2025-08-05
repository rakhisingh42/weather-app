import React, { useEffect, useState, memo, useCallback } from 'react';
import { MapContainer, TileLayer, Polygon, useMap, useMapEvents } from 'react-leaflet';
import { LatLng } from 'leaflet';
import { Button, Space, Modal, Select, App } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useStore } from '../store/useStore';
import 'leaflet/dist/leaflet.css';

const { Option } = Select;

// Fix for Leaflet marker icons in React
import L from 'leaflet';
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapControllerProps {
  onMapClick: (latlng: LatLng) => void;
}

const MapController: React.FC<MapControllerProps> = memo(({ onMapClick }) => {
  const map = useMap();
  const { drawingMode } = useStore();

  // Set fixed zoom level (approximately 2 sq km)
  useEffect(() => {
    map.setZoom(14);
    map.setView([40.7128, -74.0060]); // New York coordinates
  }, [map]);

  useMapEvents({
    click: useCallback((e: any) => {
      if (drawingMode) {
        onMapClick(e.latlng);
      }
    }, [drawingMode, onMapClick]),
  });

  return null;
});

const Map: React.FC = memo(() => {
  const { message } = App.useApp();
  const {
    polygons,
    drawingMode,
    currentPolygon,
    dataSources,
    selectedDataSource,
    setDrawingMode,
    addPointToCurrentPolygon,
    addPolygon,
    clearCurrentPolygon,
    removePolygon
  } = useStore();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [tempPolygon, setTempPolygon] = useState<[number, number][]>([]);

  const handleMapClick = useCallback((latlng: LatLng) => {
    if (drawingMode) {
      const point: [number, number] = [latlng.lat, latlng.lng];
      console.log('Adding point to polygon:', point, 'Current polygon length:', currentPolygon.length);
      addPointToCurrentPolygon(point);
    }
  }, [drawingMode, addPointToCurrentPolygon, currentPolygon.length]);

  const handleFinishDrawing = () => {
    if (currentPolygon.length >= 3) {
      setTempPolygon([...currentPolygon]);
      setIsModalVisible(true);
    } else {
      message.error('Polygon must have at least 3 points');
    }
  };

  const handleCancelDrawing = () => {
    setDrawingMode(false);
    clearCurrentPolygon();
  };

  const handleConfirmPolygon = (dataSourceId: string) => {
    const newPolygon = {
      id: `polygon-${Date.now()}`,
      coordinates: tempPolygon,
      dataSource: dataSourceId,
      color: '#1890ff'
    };
    
    addPolygon(newPolygon);
    setIsModalVisible(false);
    setTempPolygon([]);
    message.success('Polygon created successfully!');
  };

  const handleDeletePolygon = (id: string) => {
    removePolygon(id);
    message.success('Polygon deleted successfully!');
  };

  return (
    <div style={{ height: '100%', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '10px', left: '10px', zIndex: 1000 }}>
        <Space direction="vertical">
          <Button
            type={drawingMode ? 'primary' : 'default'}
            icon={<EditOutlined />}
            onClick={() => setDrawingMode(!drawingMode)}
          >
            {drawingMode ? 'Drawing...' : 'Draw Polygon'}
          </Button>
          
          {drawingMode && (
            <Space>
              <Button 
                type="primary" 
                size="small"
                onClick={handleFinishDrawing}
                disabled={currentPolygon.length < 3}
              >
                Finish ({currentPolygon.length}/3)
              </Button>
              <Button 
                size="small"
                onClick={handleCancelDrawing}
              >
                Cancel
              </Button>
            </Space>
          )}
        </Space>
      </div>

      <MapContainer
        center={[40.7128, -74.0060]}
        zoom={14}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        doubleClickZoom={false}
        scrollWheelZoom={false}
        dragging={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        <MapController onMapClick={handleMapClick} />
        
        {/* Render existing polygons */}
        {polygons.map((polygon) => (
          <Polygon
            key={polygon.id}
            positions={polygon.coordinates}
            pathOptions={{
              color: polygon.color,
              fillColor: polygon.color,
              fillOpacity: 0.3,
              weight: 2
            }}
            eventHandlers={{
              click: () => {
                // Optional: Add click handler for polygon selection
              }
            }}
          />
        ))}
        
        {/* Render current drawing polygon */}
        {currentPolygon.length > 0 && (
          <Polygon
            positions={currentPolygon}
            pathOptions={{
              color: '#1890ff',
              fillColor: '#1890ff',
              fillOpacity: 0.2,
              weight: 2,
              dashArray: '5, 5'
            }}
          />
        )}
      </MapContainer>

      {/* Polygon list */}
      <div style={{ 
        position: 'absolute', 
        top: '10px', 
        right: '10px', 
        zIndex: 1000,
        backgroundColor: 'white',
        padding: '10px',
        borderRadius: '4px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        maxHeight: '300px',
        overflowY: 'auto'
      }}>
        <h4 style={{ margin: '0 0 10px 0' }}>Polygons</h4>
        {polygons.length === 0 ? (
          <p style={{ margin: 0, color: '#999' }}>No polygons drawn</p>
        ) : (
          polygons.map((polygon) => (
            <div key={polygon.id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '5px',
              padding: '5px',
              border: '1px solid #d9d9d9',
              borderRadius: '4px'
            }}>
              <span style={{ fontSize: '12px' }}>
                {polygon.name || `Polygon ${polygon.id.slice(-4)}`}
              </span>
              <Button
                type="text"
                size="small"
                icon={<DeleteOutlined />}
                onClick={() => handleDeletePolygon(polygon.id)}
                danger
              />
            </div>
          ))
        )}
      </div>

      {/* Data source selection modal */}
      <Modal
        title="Select Data Source"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <p>Choose a data source for this polygon:</p>
        <Select
          style={{ width: '100%' }}
          value={selectedDataSource}
          onChange={handleConfirmPolygon}
          placeholder="Select data source"
        >
          {dataSources.map((ds) => (
            <Option key={ds.id} value={ds.id}>
              {ds.name}
            </Option>
          ))}
        </Select>
      </Modal>
    </div>
  );
});

export default Map; 