# Hardware Integration Guide

## BLE Device Specification

### Component Requirements

**BLE Tracker Tag (Reference Design)**
- **SoC**: Nordic nRF52840 or similar BLE 5.0 chip
- **Battery**: CR2032 coin cell (3V, 180-220mAh)
- **Battery Life**: 6+ months (with BLE advertising every 1s)
- **Buzzer**: 3.3V piezo buzzer (3-5V, ~85dB)
- **LED**: Single color indicator (green, blue, or red)
- **Size**: < 30mm x 30mm x 5mm (slim form factor)
- **Attachment**: 3M adhesive or small clip slot

### BLE Service Architecture

**Service UUID**: `12345678-1234-1234-1234-123456789012`

**Characteristics**:

| UUID | Name | Type | Properties | Notes |
|------|------|------|-----------|-------|
| `11111111-1111-1111-1111-111111111111` | Buzzer Control | Write | WRITE, NOTIFY | Commands: 0x01=buzz, 0x00=stop |
| `22222222-2222-2222-2222-222222222222` | Battery Level | Read | READ, NOTIFY | 0-100 (percentage) |
| `33333333-3333-3333-3333-333333333333` | Signal Strength | Read | READ, NOTIFY | RSSI value (dBm) |
| `44444444-4444-4444-4444-444444444444` | Device Info | Read | READ | Name, firmware version |
| `55555555-5555-5555-5555-555555555555` | LED Control | Write | WRITE | Commands: 0x01=on, 0x00=off |

## Firmware Reference Implementation

### Arduino Sketch Framework (nRF52)

```cpp
// Pseudo-code for nRF52 firmware

#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>

// Service & Characteristic UUIDs
const char* SERVICE_UUID = "12345678-1234-1234-1234-123456789012";
const char* BUZZER_UUID = "11111111-1111-1111-1111-111111111111";
const char* BATTERY_UUID = "22222222-2222-2222-2222-222222222222";

// Constants
const int BUZZER_PIN = D5;
const int LED_PIN = D6;
const int BATTERY_PIN = A0;
const int BUZZ_DURATION = 3000; // 3 seconds

void setup() {
  Serial.begin(115200);
  pinMode(BUZZER_PIN, OUTPUT);
  pinMode(LED_PIN, OUTPUT);
  
  initBLE();
  startAdvertising();
}

void initBLE() {
  // Initialize BLE
  // Create service and characteristics
  // Set up callbacks for write operations
}

void buzzerCallback(BLEWrite* pBLEWrite) {
  uint8_t* data = pBLEWrite->getData();
  if (data[0] == 0x01) {
    triggerBuzzer();
  } else if (data[0] == 0x00) {
    stopBuzzer();
  }
}

void triggerBuzzer() {
  digitalWrite(BUZZER_PIN, HIGH);
  digitalWrite(LED_PIN, HIGH);
  delay(BUZZ_DURATION);
  digitalWrite(BUZZER_PIN, LOW);
  digitalWrite(LED_PIN, LOW);
}

int readBatteryLevel() {
  int rawValue = analogRead(BATTERY_PIN);
  // Convert to percentage (0-100)
  return map(rawValue, 0, 1023, 0, 100);
}

void loop() {
  // Update battery level characteristic every 5 seconds
  // Handle BLE events
}
```

## Testing Hardware Integration

### 1. Verify BLE Communication

```typescript
// In App.tsx or a test screen
const testBLEConnection = async () => {
  try {
    // Initialize BLE
    const initialized = await BLEService.initialize();
    
    // Start scanning
    await BLEService.startScan((device) => {
      console.log('Found device:', device.name, device.id);
    });
    
    // Connect to device
    const connected = await BLEService.connect(deviceId);
    
    // Read battery
    const battery = await BLEService.readBatteryLevel(deviceId);
    console.log('Battery level:', battery);
    
    // Read signal
    const signal = await BLEService.getRSSI(deviceId);
    console.log('Signal strength:', signal);
    
  } catch (error) {
    console.error('BLE test failed:', error);
  }
};
```

### 2. Troubleshooting Checklist

- [ ] Device is advertising with correct service UUID
- [ ] Characteristic UUIDs match firmware
- [ ] Battery level readable and updates
- [ ] Buzzer response to write command
- [ ] Signal strength (RSSI) available
- [ ] Connection stable for 30+ seconds
- [ ] Multiple devices can pair simultaneously

### 3. Real-World Testing Scenarios

**Test 1: Basic Connectivity**
```
1. Turn on BLE device
2. Open app
3. Verify device appears in Dashboard
4. Check signal strength updates
5. Verify battery level displays
```

**Test 2: Buzzer Trigger**
```
1. Open Find Remote screen
2. Tap "Find" button on device
3. Verify buzzer sounds
4. Verify LED blinks
5. Repeat 3+ times
```

**Test 3: Range Testing**
```
1. Place device in different rooms
2. Monitor signal strength changes
3. Note signal levels at 5m, 10m, 20m, 30m
4. Verify devices connect reliably within 30m
```

**Test 4: Battery Life Simulation**
```
1. Trigger buzzer every 5 minutes
2. Monitor battery level over time
3. Verify low battery alert at 15%
4. Confirm 6+ months expected battery life
```

## Device Pairing Flow

### Initial Pairing (Future Implementation)

```
User Flow:
1. Open Settings → Add Device
2. App starts BLE scan
3. User selects device from list
4. App connects to device
5. User enters custom name
6. App saves device locally
7. Device added to Dashboard
```

### UUID Configuration for Production

Before production release, update these UUIDs in:

1. **Hardware Firmware** - nRF52 sketch
2. **BLEService.ts** - Constants section:
   ```typescript
   const SERVICE_UUID = 'your-service-uuid';
   const BUZZER_UUID = 'your-buzzer-uuid';
   // etc.
   ```
3. **app.json** - BLE permission descriptions

## Advanced Features

### Room Detection Algorithm

```typescript
// Pseudo-code for room detection
function detectRoom(signalStrength: number): string {
  if (signalStrength > -60) return 'Same Room';
  if (signalStrength > -70) return 'Adjacent Room';
  if (signalStrength > -80) return 'Nearby';
  return 'Far Away';
}
```

### Multi-Device Coordination

For geofencing with multiple devices:
- Use lowest RSSI from any device
- Triangulate position when 3+ devices present
- Weight recent measurements more heavily

### Low Power Mode

- Reduce scan frequency to 30 seconds
- Increase BLE advertising interval
- Reduce update frequency to UI

## Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Device not visible | BLE off, wrong UUID | Enable BLE, verify UUID match |
| Connection fails | Distance too far | Move closer (< 5m for initial pairing) |
| Buzzer doesn't work | Characteristic not writable | Verify write permission in firmware |
| Battery shows 0% | ADC reading error | Calibrate battery pin voltage |
| Random disconnects | Weak signal, interference | Move away from WiFi/other BLE devices |

## Resources

- [nRF52 DK User Guide](https://infocenter.nordicsemi.com)
- [Arduino-nRF52](https://github.com/sandeepmistry/arduino-nRF52)
- [BLE Specifications](https://www.bluetooth.com/specifications/specs/)
- [Understand RSSI](https://www.bluetooth.com/blog/proximity-detection-and-ibeacon-ios/)

## Next Steps

1. Source BLE hardware (nRF52840 DK recommended for prototyping)
2. Implement firmware based on reference design
3. Test with actual hardware
4. Adjust UUIDs as needed
5. Optimize battery consumption
6. Prepare for production manufacturing
